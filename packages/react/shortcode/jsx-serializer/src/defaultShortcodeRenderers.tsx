import React from 'react';
import { ShortcodeRenderer } from './typings';

export const defaultRenderShortcodeButton: ShortcodeRenderer = () => <button type="button">ya</button>;

/**
 * The default shortcode renderers, keyed by the shortcode name typed in editor.
 * e.g. Typing `[button]` in a top-level paragraph renders `defaultRenderShortcodeButton`.
 */
export const defaultShortcodeRenderers: Record<string, ShortcodeRenderer> = {
  button: defaultRenderShortcodeButton,
};
