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
}

export type ShortcodeSegment = ShortcodeTextSegment | ShortcodeTagSegment;
