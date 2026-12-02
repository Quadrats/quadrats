import { Transforms } from '@quadrats/core';
import { createHtmlDeserializer, CreateHtmlDeserializerOptions } from '@quadrats/common/html-deserializer';
import { ReactHtmlDeserializer } from './typings';

export type CreateReactHtmlDeserializerOptions = CreateHtmlDeserializerOptions;

export function createReactHtmlDeserializer(options: CreateReactHtmlDeserializerOptions = {}): ReactHtmlDeserializer {
  const core = createHtmlDeserializer(options);

  return {
    ...core,
    with(editor) {
      const { insertData } = editor;

      editor.insertData = (data) => {
        const html = data.getData('text/html');

        if (html) {
          const fragment = core.deserializeHtml(html);

          if (fragment.length) {
            Transforms.insertFragment(editor, fragment);

            return;
          }
        }

        insertData(data);
      };

      return editor;
    },
  };
}
