import React from 'react';
import { RenderElementProps } from '@quadrats/react';

function TwoColumnItem({
  attributes,
  children,
}: {
  attributes?: RenderElementProps['attributes'];
  children: RenderElementProps['children'];
  element: RenderElementProps['element'];
}) {
  return (
    <div {...attributes} className="qdr-two-column__item">
      {children}
    </div>
  );
}

export default TwoColumnItem;
