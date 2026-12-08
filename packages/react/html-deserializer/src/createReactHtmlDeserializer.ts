import { Editor, Transforms } from '@quadrats/core';
import { createHtmlDeserializer, CreateHtmlDeserializerOptions } from '@quadrats/common/html-deserializer';
import { ReactHtmlDeserializer } from './typings';

export type CreateReactHtmlDeserializerOptions = CreateHtmlDeserializerOptions;

export function createReactHtmlDeserializer(options: CreateReactHtmlDeserializerOptions = {}): ReactHtmlDeserializer {
  const core = createHtmlDeserializer(options);

  return {
    ...core,
    with<T extends Editor>(editor: T): T {
      const { insertData } = editor;

      editor.insertData = (data): void => {
        const html = data.getData('text/html');

        /**
         * Fragments copied inside the editor are inserted by the original behavior with
         * full fidelity, and only html from outside sources is deserialized.
         */
        if (html && !data.getData('application/x-slate-fragment')) {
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
