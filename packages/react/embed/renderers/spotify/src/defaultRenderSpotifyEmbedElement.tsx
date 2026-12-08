import React, { ReactElement } from 'react';
import { Transforms } from '@quadrats/core';
import { useLocale } from '@quadrats/react';
import { Icon } from '@quadrats/react/components';
import { Spotify as SpotifyIcon } from '@quadrats/icons';
import { SpotifyEmbedElement, SpotifyEmbedStrategy } from '@quadrats/common/embed/strategies/spotify';
import PodcastSpotify, { SpotifyProps } from './components/Spotify';
import { BaseEmbedElement, BaseEmbedElementWithoutToolbar } from '@quadrats/react/embed/renderers/base';

function SpotifyEmbedElementBlock(props: SpotifyProps): ReactElement {
  const { element } = props;
  const locale = useLocale();

  return (
    <BaseEmbedElement
      element={element}
      placeholder={locale.editor.spotify.inputPlaceholder}
      hint={locale.editor.spotify.hint}
      confirmText={locale.editor.spotify.confirmText}
      onConfirm={(editor, path, value) => {
        const data = SpotifyEmbedStrategy.serialize(value);

        /**
         * Keep the current embed when the input cannot be parsed,
         * otherwise the element becomes invalid and is removed by normalization.
         */
        if (!data) {
          return;
        }

        Transforms.setNodes(
          editor,
          { ...props.element,
            embedType: data.embedType,
            contextId: data.contextId,
          } as SpotifyEmbedElement,
          { at: path },
        );
      }}
    >
      {toolbarElement => <PodcastSpotify {...props} toolbarElement={toolbarElement} />}
    </BaseEmbedElement>
  );
}

function SpotifyEmbedPlaceholderBlock(): ReactElement {
  const locale = useLocale();

  return (
    <div className="qdr-embed-spotify__placeholder">
      <div style={{ width: 120 }} className="qdr-embed__placeholder__body qdr-embed__placeholder__body--square" />
      <div className="qdr-embed-spotify__placeholder__title-wrapper">
        <p className="qdr-embed__placeholder__title">{locale.editor.spotify.blockPlaceholder}</p>
        <div className="qdr-embed__placeholder__line" />
        <div className="qdr-embed__placeholder__line" style={{ marginRight: 'var(--qdr-spacing-21)' }} />
      </div>
      <div className="qdr-embed-spotify__placeholder__icon-wrapper">
        <Icon className="qdr-embed__placeholder__icon" icon={SpotifyIcon} width={36} height={36} />
        <div className="qdr-embed__placeholder__dot" style={{ width: 30, height: 30 }} />
      </div>
    </div>
  );
}

export const defaultRenderSpotifyEmbedElement = (props: SpotifyProps): ReactElement => (
  <SpotifyEmbedElementBlock {...props} />
);

export const defaultRenderSpotifyEmbedPlaceholderElement = (): ReactElement => <SpotifyEmbedPlaceholderBlock />;

export const defaultRenderSpotifyEmbedJsxSerializer = (props: SpotifyProps): ReactElement => {
  const { element } = props;

  return (
    <BaseEmbedElementWithoutToolbar element={element}>
      <PodcastSpotify {...props} />
    </BaseEmbedElementWithoutToolbar>
  );
};
