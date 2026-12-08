import { Editor, Transforms } from '@quadrats/core';
import { useSlateStatic, useLocale, useModal } from '@quadrats/react';
import { ReactHtmlDeserializer } from '@quadrats/react/html-deserializer';

export function useHtmlImportTool(controller: ReactHtmlDeserializer): { onClick: VoidFunction } {
  const editor = useSlateStatic();
  const locale = useLocale();
  const { setEmbedModalConfig } = useModal();

  return {
    onClick: (): void => {
      setEmbedModalConfig({
        type: 'textarea',
        placeholder: locale.editor.htmlImport.inputPlaceholder,
        confirmText: locale.editor.htmlImport.confirmText,
        hint: locale.editor.htmlImport.hint,
        onConfirm: (value): void => {
          const fragment = controller.deserializeHtml(value);

          if (!fragment.length) {
            return;
          }

          if (!editor.selection) {
            Transforms.select(editor, Editor.end(editor, []));
          }

          Transforms.insertFragment(editor, fragment);
        },
      });
    },
  };
}
