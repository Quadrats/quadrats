import React, { CSSProperties, Fragment, JSX } from 'react';
import { PARAGRAPH_TYPE, QuadratsElement, Text } from '@quadrats/core';
import { WithElementParent } from '@quadrats/core/serializers';
import { parseShortcodes } from '@quadrats/common/shortcode';
import { JsxSerializeLeafProps } from '@quadrats/react/jsx-serializer';
import { CreateJsxSerializeShortcodeOptions } from './typings';
import { defaultShortcodeRenderers } from './defaultShortcodeRenderers';

const segmentStyle: CSSProperties = {
  whiteSpace: 'pre-wrap',
};

export function createJsxSerializeShortcode(options: CreateJsxSerializeShortcodeOptions = {}) {
  const { renderers = defaultShortcodeRenderers } = options;

  return ({ children, leaf }: JsxSerializeLeafProps): JSX.Element => {
    const { text } = leaf;
    const { parent } = leaf as Text & WithElementParent;

    /**
     * Shortcodes only take effect on texts directly inside a top-level paragraph,
     * and are kept as plain text inside any other element.
     */
    if (!text || (parent as QuadratsElement)?.type !== PARAGRAPH_TYPE || (parent as WithElementParent).parent) {
      return children;
    }

    const segments = parseShortcodes(text, name => !!renderers[name]);

    if (!segments) {
      return children;
    }

    return (
      <>
        {segments.map((segment, index) =>
          (segment.type === 'text' ? (
            <span key={index} style={segmentStyle}>
              {segment.text}
            </span>
          ) : (
            <Fragment key={index}>
              {renderers[segment.name]({ name: segment.name, value: segment.value, attributes: segment.attributes })}
            </Fragment>
          )))}
      </>
    );
  };
}
