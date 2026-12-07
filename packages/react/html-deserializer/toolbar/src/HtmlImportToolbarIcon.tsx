import React from 'react';
import { ToolbarIcon, ToolbarIconProps } from '@quadrats/react/toolbar';
import { ReactHtmlDeserializer } from '@quadrats/react/html-deserializer';
import { useHtmlImportTool } from './useHtmlImportTool';

export interface HtmlImportToolbarIconProps extends Omit<ToolbarIconProps, 'active' | 'onClick'> {
  controller: ReactHtmlDeserializer;
}

function HtmlImportToolbarIcon(props: HtmlImportToolbarIconProps) {
  const { controller, ...rest } = props;
  const { onClick } = useHtmlImportTool(controller);

  return <ToolbarIcon {...rest} onClick={onClick} />;
}

export default HtmlImportToolbarIcon;
