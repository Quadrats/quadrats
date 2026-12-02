import React from 'react';
import { ShortcodeRenderer } from './typings';

export const defaultRenderShortcodeButton: ShortcodeRenderer = ({ value, attributes }) => (
  <button type="button" id={attributes.id}>
    {value || 'button'}
  </button>
);

export const defaultRenderShortcodeCard: ShortcodeRenderer = ({ value, attributes }) => (
  <div
    id={attributes.id}
    style={{
      padding: '16px 20px',
      border: '1px solid #e0e0e0',
      borderRadius: 8,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    }}
  >
    <div style={{ fontWeight: 600, marginBottom: 8 }}>Card</div>
    <div>{value || 'card'}</div>
  </div>
);

/**
 * The default shortcode renderers, keyed by the shortcode name typed in editor.
 * e.g. Typing `[button]` in a top-level paragraph renders `defaultRenderShortcodeButton`,
 * and `[button=foo]` renders the button labeled `foo`.
 */
export const defaultShortcodeRenderers: Record<string, ShortcodeRenderer> = {
  button: defaultRenderShortcodeButton,
};

/**
 * The default renderers for paragraphs whose whole content is one shortcode,
 * e.g. Typing `[card=foo]` as a whole top-level paragraph replaces the paragraph
 * with `defaultRenderShortcodeCard`.
 */
export const defaultShortcodeBlockRenderers: Record<string, ShortcodeRenderer> = {
  card: defaultRenderShortcodeCard,
};
