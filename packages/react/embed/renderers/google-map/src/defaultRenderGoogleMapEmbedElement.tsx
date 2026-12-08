import React, { ReactElement } from 'react';
import { Transforms } from '@quadrats/core';
import { useLocale } from '@quadrats/react';
import { Icon } from '@quadrats/react/components';
import { GoogleMap } from '@quadrats/icons';
import { GoogleMapEmbedElement, GoogleMapEmbedStrategy } from '@quadrats/common/embed/strategies/google-map';
import { VideoIframe, VideoIframeProps } from '@quadrats/react/embed';
import { BaseEmbedElement, BaseEmbedElementWithoutToolbar } from '@quadrats/react/embed/renderers/base';

function GoogleMapEmbedElementBlock(props: VideoIframeProps<GoogleMapEmbedElement>): ReactElement {
  const { element } = props;
  const locale = useLocale();

  return (
    <BaseEmbedElement
      element={element}
      placeholder={locale.editor.googleMap.inputPlaceholder}
      hint={locale.editor.googleMap.hint}
      confirmText={locale.editor.googleMap.confirmText}
      onConfirm={(editor, path, value) => {
        const data = GoogleMapEmbedStrategy.serialize(value);

        /**
         * Keep the current embed when the input cannot be parsed,
         * otherwise the element becomes invalid and is removed by normalization.
         */
        if (!data) {
          return;
        }

        Transforms.setNodes(
          editor,
          { ...props.element, mapSrc: data.mapSrc } as GoogleMapEmbedElement,
          { at: path },
        );
      }}
    >
      {toolbarElement => <VideoIframe {...props} toolbarElement={toolbarElement} />}
    </BaseEmbedElement>
  );
}

function GoogleMapEmbedPlaceholderBlock(): ReactElement {
  const locale = useLocale();

  return (
    <div className="qdr-embed-google-map__placeholder">
      <Icon className="qdr-embed__placeholder__icon" icon={GoogleMap} width={48} height={48} />
      <p className="qdr-embed__placeholder__title">{locale.editor.googleMap.blockPlaceholder}</p>
    </div>
  );
}

export const defaultRenderGoogleMapEmbedElement = (props: VideoIframeProps<GoogleMapEmbedElement>): ReactElement => (
  <GoogleMapEmbedElementBlock {...props} />
);

export const defaultRenderGoogleMapEmbedPlaceholderElement = (): ReactElement => <GoogleMapEmbedPlaceholderBlock />;

export const defaultRenderGoogleMapEmbedJsxSerializer = (
  props: VideoIframeProps<GoogleMapEmbedElement>,
): ReactElement => {
  const { element } = props;

  return (
    <BaseEmbedElementWithoutToolbar element={element}>
      <VideoIframe {...props} />
    </BaseEmbedElementWithoutToolbar>
  );
};
