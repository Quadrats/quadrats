import { QuadratsElement, QuadratsText } from '@quadrats/core';

/**
 * Nodes are typed by quadrats core types rather than slate `Descendant`,
 * which is only narrowed to quadrats nodes where `@quadrats/react` augments slate types.
 */
export type HtmlDeserializedNode = QuadratsElement | QuadratsText;

/**
 * Create quadrats nodes from a html element and its deserialized children.
 *
 * Return an element to wrap the children, an array to replace them,
 * or undefined to unwrap the html element and keep the children only.
 */
export type HtmlDeserializerElementCreator = (
  element: HTMLElement,
  children: HtmlDeserializedNode[],
) => QuadratsElement | HtmlDeserializedNode[] | undefined;

export interface HtmlDeserializer {
  /**
   * Deserialize a html string into quadrats nodes which can be inserted as fragment.
   */
  deserializeHtml(html: string): HtmlDeserializedNode[];
}
