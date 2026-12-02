import React from 'react';
import { TwoColumnJsxSerializeElements } from './typings';

export const defaultRenderTwoColumnElements: TwoColumnJsxSerializeElements = {
  two_column: ({ children }) => <div className="qdr-two-column">{children}</div>,
  two_column_item: ({ children }) => <div className="qdr-two-column__item">{children}</div>,
  two_column_title: ({ children }) => <p className="qdr-two-column__title">{children}</p>,
  two_column_content: ({ children }) => <p className="qdr-two-column__content">{children}</p>,
};
