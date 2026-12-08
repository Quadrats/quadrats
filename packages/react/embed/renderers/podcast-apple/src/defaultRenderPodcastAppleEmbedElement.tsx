import React, { ReactElement } from 'react';
import { Transforms } from '@quadrats/core';
import { useLocale } from '@quadrats/react';
import { Icon } from '@quadrats/react/components';
import { PodcastApple as PodcastAppleIcon } from '@quadrats/icons';
import { PodcastAppleEmbedElement, PodcastAppleEmbedStrategy } from '@quadrats/common/embed/strategies/podcast-apple';
import PodcastApple, { PodcastAppleProps } from './components/PodcastApple';
import { BaseEmbedElement, BaseEmbedElementWithoutToolbar } from '@quadrats/react/embed/renderers/base';

function PodcastAppleEmbedElementBlock(props: PodcastAppleProps): ReactElement {
  const { element } = props;
  const locale = useLocale();

  return (
    <BaseEmbedElement
      element={element}
      placeholder={locale.editor.podcastApple.inputPlaceholder}
      hint={locale.editor.podcastApple.hint}
      confirmText={locale.editor.podcastApple.confirmText}
      onConfirm={(editor, path, value) => {
        const data = PodcastAppleEmbedStrategy.serialize(value);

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
            language: data.language,
            contextId: data.contextId,
          } as PodcastAppleEmbedElement,
          { at: path },
        );
      }}
    >
      {toolbarElement => <PodcastApple {...props} toolbarElement={toolbarElement} />}
    </BaseEmbedElement>
  );
}

function PodcastAppleEmbedPlaceholderBlock(): ReactElement {
  const locale = useLocale();

  return (
    <div className="qdr-embed-podcast-apple__placeholder">
      <Icon className="qdr-embed__placeholder__icon" icon={PodcastAppleIcon} width={24} height={24} />
      <div className="qdr-embed-podcast-apple__placeholder__wrapper">
        <div style={{ width: 120 }} className="qdr-embed__placeholder__body qdr-embed__placeholder__body--square" />
        <div className="qdr-embed-podcast-apple__placeholder__content-wrapper">
          <div className="qdr-embed-podcast-apple__placeholder__title-wrapper">
            <p className="qdr-embed__placeholder__title">{locale.editor.podcastApple.blockPlaceholder}</p>
            <div className="qdr-embed__placeholder__line" style={{ marginRight: 'var(--qdr-spacing-18)' }} />
            <div className="qdr-embed__placeholder__line" style={{ marginRight: 'var(--qdr-spacing-24)' }} />
          </div>
          <div className="qdr-embed-podcast-apple__placeholder__blocks-wrapper">
            <div className="qdr-embed__placeholder__block" />
            <div className="qdr-embed__placeholder__block" />
          </div>
        </div>
      </div>
    </div>
  );
}

export const defaultRenderPodcastAppleEmbedElement = (props: PodcastAppleProps): ReactElement => (
  <PodcastAppleEmbedElementBlock {...props} />
);

export const defaultRenderPodcastAppleEmbedPlaceholderElement = (): ReactElement => (
  <PodcastAppleEmbedPlaceholderBlock />
);

export const defaultRenderPodcastAppleEmbedJsxSerializer = (props: PodcastAppleProps): ReactElement => {
  const { element } = props;

  return (
    <BaseEmbedElementWithoutToolbar element={element}>
      <PodcastApple {...props} />
    </BaseEmbedElementWithoutToolbar>
  );
};
