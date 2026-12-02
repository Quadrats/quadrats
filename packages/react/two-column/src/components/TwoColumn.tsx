import React from 'react';
import { RenderElementProps } from '@quadrats/react';
import { RenderTwoColumnElementProps } from '../typings';

function TwoColumn({
  attributes,
  children,
}: {
  attributes?: RenderElementProps['attributes'];
  children: RenderElementProps['children'];
  element: RenderTwoColumnElementProps['element'];
}) {
  return (
    <div {...attributes} className="qdr-two-column">
      {children}
    </div>
  );
}

export default TwoColumn;
