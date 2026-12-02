import React from 'react';
import { ToolbarIcon, ToolbarIconProps } from '@quadrats/react/toolbar';
import { ReactTwoColumn } from '@quadrats/react/two-column';
import { useTwoColumnTool } from './useTwoColumnTool';

export interface TwoColumnToolbarIconProps extends Omit<ToolbarIconProps, 'active' | 'onClick'> {
  controller: ReactTwoColumn;
}

function TwoColumnToolbarIcon(props: TwoColumnToolbarIconProps) {
  const { controller, ...rest } = props;
  const { onClick } = useTwoColumnTool(controller);

  return <ToolbarIcon {...rest} onClick={onClick} />;
}

export default TwoColumnToolbarIcon;
