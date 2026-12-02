import { Editor, isNodesTypeIn, Transforms, Element, Text, Node, QuadratsElement } from '@quadrats/core';
import { TwoColumn, TwoColumnTypes } from './typings';
import { TWO_COLUMN_TYPES } from './constants';

export interface CreateTwoColumnOptions {
  types?: Partial<TwoColumnTypes>;
}

export function createTwoColumn(options: CreateTwoColumnOptions = {}): TwoColumn<Editor> {
  const { types: typesOptions } = options;

  const types: TwoColumnTypes = { ...TWO_COLUMN_TYPES, ...typesOptions };

  const createTwoColumnElement: TwoColumn<Editor>['createTwoColumnElement'] = () => ({
    type: types.two_column,
    children: [
      {
        type: types.two_column_item,
        children: [
          { type: types.two_column_title, children: [{ text: '' }] },
          { type: types.two_column_content, children: [{ text: '' }] },
        ],
      },
      {
        type: types.two_column_item,
        children: [
          { type: types.two_column_title, children: [{ text: '' }] },
          { type: types.two_column_content, children: [{ text: '' }] },
        ],
      },
    ],
  });

  const isSelectionInTwoColumnTitle: TwoColumn<Editor>['isSelectionInTwoColumnTitle'] = (editor) =>
    isNodesTypeIn(editor, [types.two_column_title]);

  const isSelectionInTwoColumnContent: TwoColumn<Editor>['isSelectionInTwoColumnContent'] = (editor) =>
    isNodesTypeIn(editor, [types.two_column_content]);

  const insertTwoColumn: TwoColumn<Editor>['insertTwoColumn'] = (editor) => {
    Transforms.insertNodes(editor, createTwoColumnElement());
  };

  return {
    types,
    createTwoColumnElement,
    isSelectionInTwoColumnTitle,
    isSelectionInTwoColumnContent,
    insertTwoColumn,
    with(editor) {
      const { normalizeNode } = editor;

      editor.normalizeNode = (entry) => {
        const [node, path] = entry;

        if (Element.isElement(node)) {
          const type = (node as QuadratsElement).type;

          if (type === types.two_column) {
            for (const [child, childPath] of Node.children(editor, path)) {
              if (Element.isElement(child) && (child as QuadratsElement).type === types.two_column) {
                Transforms.removeNodes(editor, { at: childPath });

                return;
              }
            }

            if (!isNodesTypeIn(editor, [types.two_column_content], { at: path })) {
              Transforms.removeNodes(editor, { at: path });

              return;
            }
          } else if (type === types.two_column_title || type === types.two_column_content) {
            if (node.children.length !== 1 || !Text.isText(node.children[0])) {
              const mergedText = node.children.map(child => Node.string(child)).join('');
              const mergedElement: QuadratsElement = {
                type,
                children: [{ text: mergedText }],
              };

              Transforms.removeNodes(editor, { at: path });
              Transforms.insertNodes(editor, mergedElement, { at: path });
              Transforms.select(editor, Editor.end(editor, path));

              return;
            }
          }
        }

        normalizeNode(entry);
      };

      return editor;
    },
  };
}
