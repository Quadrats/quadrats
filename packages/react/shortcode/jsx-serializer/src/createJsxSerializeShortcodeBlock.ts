import { JSX } from 'react';
import { PARAGRAPH_TYPE } from '@quadrats/core';
import { isText } from '@quadrats/core/serializers';
import { parseBlockShortcode } from '@quadrats/common/shortcode';
import { JsxSerializeElementProps } from '@quadrats/react/jsx-serializer';
import { CreateJsxSerializeShortcodeBlockOptions } from './typings';
import { defaultShortcodeBlockRenderers } from './defaultShortcodeRenderers';

/**
 * Replace the whole paragraph with the shortcode component
 * while the content of a top-level paragraph is exactly one shortcode.
 *
 * Should be composed before the paragraph serializer.
 */
export function createJsxSerializeShortcodeBlock(options: CreateJsxSerializeShortcodeBlockOptions = {}) {
  const { renderers = defaultShortcodeBlockRenderers } = options;

  return ({ element }: JsxSerializeElementProps): JSX.Element | undefined => {
    if (element.type !== PARAGRAPH_TYPE || element.parent || element.children.length !== 1) {
      return undefined;
    }

    const [child] = element.children;

    if (!isText(child)) {
      return undefined;
    }

    const segment = parseBlockShortcode(child.text);
    const render = segment && renderers[segment.name];

    if (!render) {
      return undefined;
    }

    return render({ name: segment.name, value: segment.value, attributes: segment.attributes });
  };
}
