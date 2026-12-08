import { PARAGRAPH_TYPE, QuadratsElement, QuadratsText } from '@quadrats/core';
import { BLOCKQUOTE_TYPE, BlockquoteElement } from '@quadrats/common/blockquote';
import { BOLD_TYPE } from '@quadrats/common/bold';
import { HEADING_TYPE, HeadingElement, HeadingLevel } from '@quadrats/common/heading';
import { HIGHLIGHT_TYPE } from '@quadrats/common/highlight';
import { ITALIC_TYPE } from '@quadrats/common/italic';
import { LINK_TYPE, LinkElement } from '@quadrats/common/link';
import { LIST_TYPES, ListElement } from '@quadrats/common/list';
import { STRIKETHROUGH_TYPE } from '@quadrats/common/strikethrough';
import { TABLE_TYPES } from '@quadrats/common/table';
import { UNDERLINE_TYPE } from '@quadrats/common/underline';
import { HtmlDeserializedNode, HtmlDeserializer, HtmlDeserializerElementCreator } from './typings';

const SKIPPED_TAGS = ['script', 'style', 'meta', 'link', 'title', 'head', 'colgroup', 'col'];

/**
 * Html collapses ASCII whitespaces only, so non-breaking spaces (U+00A0) are kept.
 */
const COLLAPSIBLE_WHITESPACES = /[ \t\n\r\f]+/g;

const PRESERVED_WHITE_SPACE_VALUES = ['pre', 'pre-wrap', 'break-spaces'];

function isWhiteSpacePreserved(element: HTMLElement, tag: string): boolean {
  return tag === 'pre' || PRESERVED_WHITE_SPACE_VALUES.includes(element.style.whiteSpace);
}

const isText = (node: HtmlDeserializedNode): node is QuadratsText => 'text' in node;

function createParagraphElement(children: HtmlDeserializedNode[] = [{ text: '' }]): QuadratsElement {
  return { type: PARAGRAPH_TYPE, children };
}

/**
 * Look up own properties only, so tag names such as `constructor` never resolve
 * to members inherited from `Object.prototype`.
 */
function getOwn<T>(record: Readonly<Record<string, T>>, key: string): T | undefined {
  return Object.prototype.hasOwnProperty.call(record, key) ? record[key] : undefined;
}

type Marks = Record<string, true>;

const BOLD_FONT_WEIGHT_MIN = 600;

function parseFontWeight(fontWeight: string): number | undefined {
  if (fontWeight === 'bold' || fontWeight === 'bolder') {
    return 700;
  }

  if (fontWeight === 'normal' || fontWeight === 'lighter') {
    return 400;
  }

  const weight = Number.parseInt(fontWeight, 10);

  return Number.isNaN(weight) ? undefined : weight;
}

/**
 * Apply the mark of the tag, then let the inline font weight override bold,
 * e.g. Google Docs wraps the whole content in `<b style="font-weight:normal">`
 * and marks bold texts by `<span style="font-weight:700">`.
 */
function resolveMarks(element: HTMLElement, marks: Marks, markType: string | undefined): Marks {
  const withTagMark = markType ? { ...marks, [markType]: true as const } : marks;
  const weight = parseFontWeight(element.style.fontWeight);

  if (weight === undefined) {
    return withTagMark;
  }

  if (weight >= BOLD_FONT_WEIGHT_MIN) {
    return { ...withTagMark, [BOLD_TYPE]: true };
  }

  return Object.fromEntries(Object.entries(withTagMark).filter(([type]) => type !== BOLD_TYPE)) as Marks;
}

/**
 * Inline nodes are texts and inline elements such as link.
 */
const isInline = (node: HtmlDeserializedNode): boolean => isText(node) || (node as QuadratsElement).type === LINK_TYPE;

/**
 * Extract the inline descendants for elements which contain inline contents only,
 * e.g. headings and blockquotes, and block boundaries are joined by `\n`.
 */
function flattenToInlines(nodes: HtmlDeserializedNode[]): HtmlDeserializedNode[] {
  return nodes.reduce<HtmlDeserializedNode[]>((inlines, node) => {
    if (isInline(node)) {
      return [...inlines, node];
    }

    const separator: HtmlDeserializedNode[] = inlines.length ? [{ text: '\n' }] : [];

    return [...inlines, ...separator, ...flattenToInlines((node as QuadratsElement).children)];
  }, []);
}

/**
 * Wrap each continuous inline run in a paragraph and keep block nodes in place.
 */
interface InlineGrouping {
  readonly grouped: readonly HtmlDeserializedNode[];
  readonly inlineRun: readonly HtmlDeserializedNode[];
}

function flushInlineRun({ grouped, inlineRun }: InlineGrouping): readonly HtmlDeserializedNode[] {
  return inlineRun.length ? [...grouped, createParagraphElement([...inlineRun])] : grouped;
}

const LINE_BREAK = '\n';

const isBlankText = (node: HtmlDeserializedNode): boolean => isText(node) && !node.text.trim();

/**
 * A paragraph which contains line breaks only, e.g. from a `<br>` between blocks.
 */
const isLineBreakOnlyParagraph = (node: HtmlDeserializedNode): boolean =>
  !isText(node)
  && (node as QuadratsElement).type === PARAGRAPH_TYPE
  && ((node as QuadratsElement).children as HtmlDeserializedNode[]).every(
    child => isText(child) && !child.text.replace(/\n/g, ''),
  );

function groupInlinesIntoParagraphs(nodes: HtmlDeserializedNode[]): HtmlDeserializedNode[] {
  const grouping = nodes.reduce<InlineGrouping>(
    (current, node) =>
      (isInline(node)
        ? { grouped: current.grouped, inlineRun: [...current.inlineRun, node] }
        : { grouped: [...flushInlineRun(current), node], inlineRun: [] }),
    { grouped: [], inlineRun: [] },
  );

  return [...flushInlineRun(grouping)];
}

function createHeadingCreator(level: HeadingLevel): HtmlDeserializerElementCreator {
  return (_, children) =>
    (children.length
      ? ({ type: HEADING_TYPE, level, children: flattenToInlines(children) } satisfies HeadingElement)
      : undefined);
}

function createListCreator(type: string): HtmlDeserializerElementCreator {
  return (_, children) => {
    const items = children.filter(child => !isInline(child));

    return items.length ? ({ type, children: items } satisfies ListElement) : undefined;
  };
}

function isElementTypeIn(node: HtmlDeserializedNode, types: string[]): node is QuadratsElement {
  return !isText(node) && types.includes((node as QuadratsElement).type);
}

/**
 * Keep the children which are the given element types only,
 * e.g. only rows are allowed in a table header or body.
 */
function createTableContainerCreator(type: string, childTypes: string[]): HtmlDeserializerElementCreator {
  return (_, children) => {
    const filtered = children.filter(child => isElementTypeIn(child, childTypes));

    return filtered.length ? { type, children: filtered } : undefined;
  };
}

/**
 * The caption of a table becomes the plain text of its table title.
 */
function getTableCaptionText(table: HTMLElement): string {
  const caption = Array.from(table.children).find(child => child.tagName.toLowerCase() === 'caption');

  return (caption?.textContent ?? '').replace(COLLAPSIBLE_WHITESPACES, ' ').trim();
}

const createTableCellElement: HtmlDeserializerElementCreator = (_, children) => ({
  type: TABLE_TYPES.table_cell,
  children: children.length ? groupInlinesIntoParagraphs(children) : [createParagraphElement()],
});

const defaultElementCreators: Record<string, HtmlDeserializerElementCreator> = {
  p: (_, children) => (children.length ? groupInlinesIntoParagraphs(children) : undefined),
  h1: createHeadingCreator(1),
  h2: createHeadingCreator(2),
  h3: createHeadingCreator(3),
  h4: createHeadingCreator(4),
  h5: createHeadingCreator(5),
  h6: createHeadingCreator(6),
  ul: createListCreator(LIST_TYPES.ul),
  ol: createListCreator(LIST_TYPES.ol),
  li: (_, children) => ({
    type: LIST_TYPES.li,
    children: children.length ? groupInlinesIntoParagraphs(children) : [createParagraphElement()],
  } satisfies ListElement),
  blockquote: (_, children) =>
    (children.length
      ? ({ type: BLOCKQUOTE_TYPE, children: flattenToInlines(children) } satisfies BlockquoteElement)
      : undefined),
  table: (element, children) => {
    const sections = children.filter(child =>
      isElementTypeIn(child, [TABLE_TYPES.table_header, TABLE_TYPES.table_body]));

    if (!sections.length) {
      return undefined;
    }

    return {
      type: TABLE_TYPES.table,
      children: [
        { type: TABLE_TYPES.table_title, children: [{ text: getTableCaptionText(element) }] },
        { type: TABLE_TYPES.table_main, children: sections },
      ],
    };
  },
  thead: createTableContainerCreator(TABLE_TYPES.table_header, [TABLE_TYPES.table_row]),
  tbody: createTableContainerCreator(TABLE_TYPES.table_body, [TABLE_TYPES.table_row]),
  tfoot: createTableContainerCreator(TABLE_TYPES.table_body, [TABLE_TYPES.table_row]),
  tr: createTableContainerCreator(TABLE_TYPES.table_row, [TABLE_TYPES.table_cell]),
  th: createTableCellElement,
  td: createTableCellElement,
  caption: (_, children) => (children.length ? groupInlinesIntoParagraphs(children) : undefined),
  figcaption: (_, children) => (children.length ? groupInlinesIntoParagraphs(children) : undefined),
  a: (element, children) => {
    const url = element.getAttribute('href');

    /**
     * Only safe protocols are accepted to prevent scripts like `javascript:`
     * from being injected via pasted links.
     */
    if (!url || !/^(https?:|mailto:)/i.test(url.trim()) || !children.length) {
      return undefined;
    }

    return { type: LINK_TYPE, url, children: children.filter(isText) } satisfies LinkElement;
  },
};

const defaultMarkTags: Record<string, string> = {
  b: BOLD_TYPE,
  strong: BOLD_TYPE,
  em: ITALIC_TYPE,
  i: ITALIC_TYPE,
  u: UNDERLINE_TYPE,
  del: STRIKETHROUGH_TYPE,
  s: STRIKETHROUGH_TYPE,
  strike: STRIKETHROUGH_TYPE,
  mark: HIGHLIGHT_TYPE,
};

export interface CreateHtmlDeserializerOptions {
  /**
   * Map of lowercase html tag name to the element creator, merged over the defaults.
   */
  elements?: Record<string, HtmlDeserializerElementCreator>;
  /**
   * Map of lowercase html tag name to the mark type applied on texts inside it,
   * merged over the defaults, e.g. `{ strong: 'bold' }`.
   */
  marks?: Record<string, string>;
}

export function createHtmlDeserializer(options: CreateHtmlDeserializerOptions = {}): HtmlDeserializer {
  const elementCreators = { ...defaultElementCreators, ...options.elements };
  const markTags = { ...defaultMarkTags, ...options.marks };

  function deserializeNode(node: Node, marks: Marks, preserveWhiteSpace: boolean): HtmlDeserializedNode[] {
    if (node.nodeType === window.Node.TEXT_NODE) {
      const text = node.textContent ?? '';

      if (!text) {
        return [];
      }

      if (preserveWhiteSpace) {
        return [{ text, ...marks }];
      }

      /**
       * Skip the formatting whitespaces between tags, which may contain `&nbsp;` from sources like Word.
       */
      if (!text.trim() && text.includes('\n')) {
        return [];
      }

      return [{ text: text.replace(COLLAPSIBLE_WHITESPACES, ' '), ...marks }];
    }

    if (node.nodeType !== window.Node.ELEMENT_NODE) {
      return [];
    }

    const element = node as HTMLElement;
    const tag = element.tagName.toLowerCase();

    if (SKIPPED_TAGS.includes(tag)) {
      return [];
    }

    if (tag === 'br') {
      return [{ text: '\n', ...marks }];
    }

    const nextMarks = resolveMarks(element, marks, getOwn(markTags, tag));
    const nextPreserveWhiteSpace = preserveWhiteSpace || isWhiteSpacePreserved(element, tag);
    const children = Array.from(element.childNodes).flatMap(child =>
      deserializeNode(child, nextMarks, nextPreserveWhiteSpace));

    const createElement = getOwn(elementCreators, tag);

    if (createElement) {
      const created = createElement(element, children);

      if (created) {
        return Array.isArray(created) ? created : [created];
      }
    }

    /**
     * Unwrap the unknown tags and keep their children only.
     */
    return children;
  }

  return {
    deserializeHtml: (html): HtmlDeserializedNode[] => {
      const { body } = new DOMParser().parseFromString(html, 'text/html');
      const nodes = Array.from(body.childNodes).flatMap(node => deserializeNode(node, {}, false));

      /**
       * A fragment of inline nodes only is kept to be inserted into the current block.
       */
      if (nodes.every(isInline)) {
        return nodes;
      }

      /**
       * Inline nodes mixed with blocks at the top level are wrapped in paragraphs,
       * otherwise inserting the fragment moves them after the blocks.
       * Blank texts between blocks are dropped, and line breaks only become an empty paragraph.
       */
      const meaningfulNodes = nodes.filter(node => !isBlankText(node) || (node as QuadratsText).text === LINE_BREAK);

      return groupInlinesIntoParagraphs(meaningfulNodes).map(node =>
        (isLineBreakOnlyParagraph(node) ? createParagraphElement() : node));
    },
  };
}
