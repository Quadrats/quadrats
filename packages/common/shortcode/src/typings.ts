export interface ShortcodeTextSegment {
  type: 'text';
  text: string;
}

export interface ShortcodeTagSegment {
  type: 'shortcode';
  /**
   * The shortcode name, e.g. `button` for `[button]`.
   */
  name: string;
  /**
   * The shortcode value, e.g. `foo` for `[button=foo]`, and undefined for `[button]`.
   */
  value?: string;
  /**
   * The extra props given by user, e.g. `{ id: 'good' }` for `[button=foo, id=good]`.
   */
  attributes: Record<string, string>;
}

export type ShortcodeSegment = ShortcodeTextSegment | ShortcodeTagSegment;
