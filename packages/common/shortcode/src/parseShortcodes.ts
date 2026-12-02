import { ShortcodeSegment } from './typings';

const SHORTCODE_PATTERN = /\[([a-zA-Z][\w-]*)(?:=([^\]]*))?\]/g;

/**
 * Parse a text into plain text and shortcode segments.
 *
 * Shortcodes which are not registered are kept as plain text,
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
    const [token, name, value] = match;

    if (isRegistered(name)) {
      if (match.index > lastIndex) {
        segments.push({ type: 'text', text: text.slice(lastIndex, match.index) });
      }

      segments.push({ type: 'shortcode', name, value });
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
