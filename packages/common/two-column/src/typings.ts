import {
  Editor,
  QuadratsElement,
  Text,
  Withable,
  WithElementType,
} from '@quadrats/core';

export type TwoColumnTypeKey = 'two_column';
export type TwoColumnItemTypeKey = 'two_column_item';
export type TwoColumnTitleTypeKey = 'two_column_title';
export type TwoColumnContentTypeKey = 'two_column_content';

export type TwoColumnTypes = Record<
TwoColumnTypeKey | TwoColumnItemTypeKey | TwoColumnTitleTypeKey | TwoColumnContentTypeKey,
string
>;

export interface TwoColumnItemElement extends QuadratsElement, WithElementType {
  children: {
    type: string;
    children: [Text];
  }[];
}

export interface TwoColumnElement extends QuadratsElement, WithElementType {
  children: TwoColumnItemElement[];
}

export interface TwoColumn<T extends Editor = Editor> extends Withable {
  types: TwoColumnTypes;
  createTwoColumnElement(): TwoColumnElement;
  isSelectionInTwoColumnTitle(editor: T): boolean;
  isSelectionInTwoColumnContent(editor: T): boolean;
  insertTwoColumn(editor: T): void;
}
