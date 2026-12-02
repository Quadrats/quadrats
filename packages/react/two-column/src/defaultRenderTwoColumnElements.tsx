import React from 'react';
import TwoColumn from './components/TwoColumn';
import TwoColumnItem from './components/TwoColumnItem';
import TwoColumnTitle from './components/TwoColumnTitle';
import TwoColumnContent from './components/TwoColumnContent';
import { TwoColumnRenderElements } from './typings';

export const defaultRenderTwoColumnElements: TwoColumnRenderElements = {
  two_column: props => <TwoColumn {...props} />,
  two_column_item: props => <TwoColumnItem {...props} />,
  two_column_title: props => <TwoColumnTitle {...props} />,
  two_column_content: props => <TwoColumnContent {...props} />,
};
