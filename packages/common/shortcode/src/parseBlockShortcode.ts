import { parseShortcodes } from './parseShortcodes';
import { ShortcodeTagSegment } from './typings';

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
