/* eslint-disable @typescript-eslint/naming-convention */
import {
  TwoColumnElement,
  TwoColumnTypeKey,
  TwoColumnItemTypeKey,
  TwoColumnTitleTypeKey,
  TwoColumnContentTypeKey,
  TWO_COLUMN_TYPES,
} from '@quadrats/common/two-column';
import { WithElementParent } from '@quadrats/core/serializers';
import {
  CreateJsxSerializeElementOptions,
  createJsxSerializeElements,
  JsxSerializeElementProps,
} from '@quadrats/react/jsx-serializer';
import { defaultRenderTwoColumnElements } from './defaultRenderTwoColumnElements';
import { JsxSerializeTwoColumnElementProps } from './typings';

export type CreateJsxSerializeTwoColumnOptions = Partial<
Record<TwoColumnTypeKey, Partial<CreateJsxSerializeElementOptions<JsxSerializeTwoColumnElementProps>>> &
Record<
TwoColumnItemTypeKey | TwoColumnTitleTypeKey | TwoColumnContentTypeKey,
Partial<CreateJsxSerializeElementOptions<JsxSerializeElementProps>>
>
>;

export function createJsxSerializeTwoColumn(options: CreateJsxSerializeTwoColumnOptions = {}) {
  const {
    two_column = {},
    two_column_item = {},
    two_column_title = {},
    two_column_content = {},
  } = options;

  const twoColumnType = two_column.type || TWO_COLUMN_TYPES.two_column;
  const itemType = two_column_item.type || TWO_COLUMN_TYPES.two_column_item;
  const titleType = two_column_title.type || TWO_COLUMN_TYPES.two_column_title;
  const contentType = two_column_content.type || TWO_COLUMN_TYPES.two_column_content;

  const renderTwoColumn = two_column.render || defaultRenderTwoColumnElements.two_column;
  const renderTwoColumnItem = two_column_item.render || defaultRenderTwoColumnElements.two_column_item;
  const renderTwoColumnTitle = two_column_title.render || defaultRenderTwoColumnElements.two_column_title;
  const renderTwoColumnContent = two_column_content.render || defaultRenderTwoColumnElements.two_column_content;

  return createJsxSerializeElements([
    {
      type: twoColumnType,
      render: (props) => {
        const { children } = props;
        const element = props.element as TwoColumnElement & WithElementParent;

        return renderTwoColumn({ children, element });
      },
    },
    {
      type: itemType,
      render: ({ children, element }) => renderTwoColumnItem({ children, element }),
    },
    {
      type: titleType,
      render: ({ children, element }) => renderTwoColumnTitle({ children, element }),
    },
    {
      type: contentType,
      render: ({ children, element }) => renderTwoColumnContent({ children, element }),
    },
  ]);
}
