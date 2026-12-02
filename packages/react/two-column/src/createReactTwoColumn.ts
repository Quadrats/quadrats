import { createTwoColumn, CreateTwoColumnOptions, TwoColumnElement } from '@quadrats/common/two-column';
import { createRenderElements, RenderElementProps } from '@quadrats/react';
import { Editor, PARAGRAPH_TYPE, Path, QuadratsElement, Transforms } from '@quadrats/core';
import { defaultRenderTwoColumnElements } from './defaultRenderTwoColumnElements';
import { ReactTwoColumn } from './typings';

export type CreateReactTwoColumnOptions = CreateTwoColumnOptions;

export function createReactTwoColumn(options: CreateReactTwoColumnOptions = {}): ReactTwoColumn {
  const core = createTwoColumn(options);
  const { types } = core;

  return {
    ...core,
    createHandlers: () => ({
      onKeyDown(event, editor, next) {
        if (event.nativeEvent.isComposing) {
          return;
        }

        if (core.isSelectionInTwoColumnTitle(editor)) {
          const titleEntry = editor.above({
            match: node => (node as QuadratsElement).type === types.two_column_title,
          });

          if (!titleEntry) return;

          const [, titlePath] = titleEntry;
          const twoColumnEntry = editor.above({
            at: titlePath,
            match: node => (node as QuadratsElement).type === types.two_column,
          });

          if (event.key === 'Backspace') {
            const text = Editor.string(editor, titlePath);

            if (!text && twoColumnEntry) {
              const [, twoColumnPath] = twoColumnEntry;

              event.preventDefault();

              /**
               * Remove the whole two column block only while the first column title is cleared,
               * and keep the structure for the other columns.
               */
              if (Path.isDescendant(titlePath, twoColumnPath.concat(0))) {
                Transforms.removeNodes(editor, { at: twoColumnPath });
              }

              return;
            }

            if (editor.selection && editor.selection.anchor.offset === 0) {
              event.preventDefault();

              return;
            }
          }

          if (editor.selection && event.key === 'Enter') {
            event.preventDefault();
            Transforms.select(editor, Editor.end(editor, Path.next(titlePath)));

            return;
          }

          return;
        }

        if (core.isSelectionInTwoColumnContent(editor)) {
          const contentEntry = editor.above({
            match: node => (node as QuadratsElement).type === types.two_column_content,
          });

          if (!contentEntry) return;

          const [, contentPath] = contentEntry;

          if (event.key === 'Backspace') {
            if (
              editor.selection
              && editor.selection.anchor.offset === 0
              && Editor.isStart(editor, editor.selection.anchor, contentPath)
            ) {
              event.preventDefault();
              Transforms.select(editor, Editor.end(editor, Path.previous(contentPath)));
            }

            return;
          }

          if (editor.selection && event.key === 'Enter') {
            const text = Editor.string(editor, contentPath);
            const twoColumnEntry = editor.above({
              at: contentPath,
              match: node => (node as QuadratsElement).type === types.two_column,
            });

            if (!text && twoColumnEntry) {
              const [, twoColumnPath] = twoColumnEntry;

              event.preventDefault();
              Transforms.insertNodes(
                editor,
                { type: PARAGRAPH_TYPE, children: [{ text: '' }] },
                {
                  at: Path.next(twoColumnPath),
                  select: true,
                },
              );

              return;
            }
          }

          return;
        }

        next();
      },
    }),
    createRenderElement: (options = {}) => {
      const renderTwoColumn = options.two_column || defaultRenderTwoColumnElements.two_column;
      const renderTwoColumnItem = options.two_column_item || defaultRenderTwoColumnElements.two_column_item;
      const renderTwoColumnTitle = options.two_column_title || defaultRenderTwoColumnElements.two_column_title;
      const renderTwoColumnContent = options.two_column_content || defaultRenderTwoColumnElements.two_column_content;

      return createRenderElements([
        {
          type: types.two_column,
          render: (props) => {
            const { attributes, children, element } = props as RenderElementProps<TwoColumnElement>;

            return renderTwoColumn({ attributes, element, children });
          },
        },
        {
          type: types.two_column_item,
          render: (props) => {
            const { attributes, children, element } = props as RenderElementProps;

            return renderTwoColumnItem({ attributes, element, children });
          },
        },
        {
          type: types.two_column_title,
          render: (props) => {
            const { attributes, children, element } = props as RenderElementProps;

            return renderTwoColumnTitle({ attributes, element, children });
          },
        },
        {
          type: types.two_column_content,
          render: (props) => {
            const { attributes, children, element } = props as RenderElementProps;

            return renderTwoColumnContent({ attributes, element, children });
          },
        },
      ]);
    },
  };
}
