import { Descendant, QuadratsElement } from '@quadrats/core';

/**
 * Create quadrats nodes from a html element and its deserialized children.
 *
 * Return an element to wrap the children, an array to replace them,
 * or undefined to unwrap the html element and keep the children only.
 */
export type HtmlDeserializerElementCreator = (
  element: HTMLElement,
  children: Descendant[],
) => QuadratsElement | Descendant[] | undefined;

export interface HtmlDeserializer {
  /**
   * Deserialize a html string into quadrats nodes which can be inserted as fragment.
   */
  deserializeHtml(html: string): Descendant[];
}
