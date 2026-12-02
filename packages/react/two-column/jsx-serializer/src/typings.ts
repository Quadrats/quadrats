import { JSX } from 'react';
import {
  TwoColumnElement,
  TwoColumnTypeKey,
  TwoColumnItemTypeKey,
  TwoColumnTitleTypeKey,
  TwoColumnContentTypeKey,
} from '@quadrats/common/two-column';
import { JsxSerializeElementProps } from '@quadrats/react/jsx-serializer';

export type JsxSerializeTwoColumnElementProps = JsxSerializeElementProps<TwoColumnElement>;

export type TwoColumnJsxSerializeElements = Record<
TwoColumnTypeKey,
(props: JsxSerializeTwoColumnElementProps) => JSX.Element | null | undefined
> &
Record<
TwoColumnItemTypeKey | TwoColumnTitleTypeKey | TwoColumnContentTypeKey,
(props: JsxSerializeElementProps) => JSX.Element | null | undefined
>;
