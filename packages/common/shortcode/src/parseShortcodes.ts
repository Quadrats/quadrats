import { ShortcodeSegment, ShortcodeTagSegment } from './typings';

const SHORTCODE_PATTERN = /\[([a-zA-Z][\w-]*)([^\]]*)\]/g;
const ATTRIBUTE_PATTERN = /^\s*([a-zA-Z][\w-]*)\s*=\s*([^,]*?)\s*$/;

/**
 * Parse the body behind the shortcode name, e.g. `=foo, id=good` of `[button=foo, id=good]`,
 * which is the optional `=value` followed by the comma separated `key=value` attributes.
 *
 * Return undefined if the body is malformed.
 */
function parseShortcodeBody(body: string): Pick<ShortcodeTagSegment, 'value' | 'attributes'> | undefined {
  const attributes: Record<string, string> = {};

  if (!body) {
    return { attributes };
  }

  let value: string | undefined;
  let pairs: string[];

  if (body.startsWith('=')) {
    const [first, ...rest] = body.slice(1).split(',');

    value = first.trim();
    pairs = rest;
  } else if (body.startsWith(',')) {
    pairs = body.slice(1).split(',');
  } else {
    return undefined;
  }

  for (const pair of pairs) {
    const matched = ATTRIBUTE_PATTERN.exec(pair);

    if (!matched) {
      return undefined;
    }

    const [, key, attributeValue] = matched;

    attributes[key] = attributeValue;
  }

  return { value, attributes };
}

/**
 * Parse a text into plain text and shortcode segments.
 *
 * Shortcodes which are not registered or malformed are kept as plain text,
 * and return undefined if no any registered shortcodes matching.
 */
export function parseShortcodes(
  text: string,
  isRegistered: (name: string) => boolean,
): ShortcodeSegment[] | undefined {
  const segments: ShortcodeSegment[] = [];
  let lastIndex = 0;

  SHORTCODE_PATTERN.lastIndex = 0;

  for (let match = SHORTCODE_PATTERN.exec(text); match; match = SHORTCODE_PATTERN.exec(text)) {
    const [token, name, body] = match;
    const parsedBody = parseShortcodeBody(body);

    if (parsedBody && isRegistered(name)) {
      if (match.index > lastIndex) {
        segments.push({ type: 'text', text: text.slice(lastIndex, match.index) });
      }

      segments.push({ type: 'shortcode', name, ...parsedBody });
      lastIndex = match.index + token.length;
    }
  }

  if (lastIndex === 0) {
    return undefined;
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', text: text.slice(lastIndex) });
  }

  return segments;
}

/**
 * Parse a text whose whole content is exactly one shortcode besides surrounding spaces,
 * e.g. a paragraph of a single line `[card=foo]`.
 *
 * Return undefined if there are any other contents around the shortcode.
 */
export function parseBlockShortcode(text: string): ShortcodeTagSegment | undefined {
  const segments = parseShortcodes(text.trim(), () => true);
  const [segment] = segments ?? [];

  if (segments?.length === 1 && segment.type === 'shortcode') {
    return segment;
  }

  return undefined;
}
