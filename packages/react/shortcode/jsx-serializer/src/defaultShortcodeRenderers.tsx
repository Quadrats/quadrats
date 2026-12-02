import React from 'react';
import { ShortcodeRenderer } from './typings';

export const defaultRenderShortcodeButton: ShortcodeRenderer = ({ value }) => (
  <button type="button">{value || 'ya'}</button>
);

/**
 * The default shortcode renderers, keyed by the shortcode name typed in editor.
 * e.g. Typing `[button]` in a top-level paragraph renders `defaultRenderShortcodeButton`,
 * and `[button=foo]` renders the button labeled `foo`.
 */
export const defaultShortcodeRenderers: Record<string, ShortcodeRenderer> = {
  button: defaultRenderShortcodeButton,
};
