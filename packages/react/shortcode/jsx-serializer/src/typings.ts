import { JSX } from 'react';

export interface JsxSerializeShortcodeProps {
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

export type ShortcodeRenderer = (props: JsxSerializeShortcodeProps) => JSX.Element;

export interface CreateJsxSerializeShortcodeOptions {
  /**
   * Map of shortcode name to its renderer. Shortcodes without a renderer are kept as plain text.
   * @default defaultShortcodeRenderers
   */
  renderers?: Record<string, ShortcodeRenderer>;
}

export interface CreateJsxSerializeShortcodeBlockOptions {
  /**
   * Map of shortcode name to its renderer which replaces the whole paragraph
   * while the content of a top-level paragraph is exactly one shortcode.
   * @default defaultShortcodeBlockRenderers
   */
  renderers?: Record<string, ShortcodeRenderer>;
}
