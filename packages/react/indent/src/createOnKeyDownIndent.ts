import { KeyboardEvent } from 'react';
import { Editor as SlateEditor, Range, Transforms, getAboveBlock } from '@quadrats/core';
import { Handler, Editor } from '@quadrats/react';
import { CreateOnKeyDownIndentOptions } from './typings';

export function createOnKeyDownIndent(options: CreateOnKeyDownIndentOptions = {}): Handler<'onKeyDown'> {
  const { size = 2 } = options;

  return (event: KeyboardEvent, editor: Editor, next) => {
    const { selection } = editor;

    if (selection && event.key === 'Tab') {
      event.preventDefault();

      if (!event.shiftKey) {
        editor.insertText(' '.repeat(size));
      } else if (Range.isCollapsed(selection)) {
        const [, blockPath] = getAboveBlock(editor, { at: selection.anchor });
        const textBefore = SlateEditor.string(editor, {
          anchor: SlateEditor.start(editor, blockPath),
          focus: selection.anchor,
        });

        const spaces = (textBefore.match(/ *$/) as RegExpMatchArray)[0].length;
        const distance = Math.min(spaces, size);

        if (distance > 0) {
          Transforms.delete(editor, { distance, unit: 'character', reverse: true });
        }
      }

      return;
    }

    next();
  };
}
