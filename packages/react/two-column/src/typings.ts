import { JSX } from 'react';
import { Editor } from '@quadrats/core';
import {
  TwoColumn,
  TwoColumnElement,
  TwoColumnTypeKey,
  TwoColumnItemTypeKey,
  TwoColumnTitleTypeKey,
  TwoColumnContentTypeKey,
} from '@quadrats/common/two-column';
import { WithCreateHandlers, WithCreateRenderElement, RenderElementProps } from '@quadrats/react';

export type RenderTwoColumnElementProps = RenderElementProps<TwoColumnElement>;

export type TwoColumnRenderElements = Record<
TwoColumnTypeKey,
(props: {
  attributes?: RenderElementProps['attributes'];
  children: RenderElementProps['children'];
  element: RenderTwoColumnElementProps['element'];
}) => JSX.Element | null | undefined
> &
Record<TwoColumnItemTypeKey | TwoColumnTitleTypeKey | TwoColumnContentTypeKey, (props: {
  attributes?: RenderElementProps['attributes'];
  children: RenderElementProps['children'];
  element: RenderElementProps['element'];
}) => JSX.Element | null | undefined>;

export type ReactTwoColumnCreateRenderElementOptions = {
  [K in keyof TwoColumnRenderElements]?: TwoColumnRenderElements[K];
};

export interface ReactTwoColumn
  extends TwoColumn<Editor>,
  WithCreateHandlers,
  WithCreateRenderElement<[ReactTwoColumnCreateRenderElementOptions?]> {}
