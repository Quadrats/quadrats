import { Editor, getAboveBlock, Range, Transforms } from '@quadrats/core';
import { Indent } from './typings';

export interface CreateIndentOptions {
  /**
   * The amount of spaces inserted by `increaseIndent` and removed by `decreaseIndent`.
   * @default 2
   */
  size?: number;
}

export function createIndent(options: CreateIndentOptions = {}): Indent {
  const size = options.size ?? 2;

  const increaseIndent: Indent['increaseIndent'] = (editor) => {
    editor.insertText(' '.repeat(size));
  };

  const decreaseIndent: Indent['decreaseIndent'] = (editor) => {
    const { selection } = editor;

    if (!selection || !Range.isCollapsed(selection)) {
      return;
    }

    const [, blockPath] = getAboveBlock(editor, { at: selection.anchor });
    const textBefore = Editor.string(editor, {
      anchor: Editor.start(editor, blockPath),
      focus: selection.anchor,
    });

    const spaces = (textBefore.match(/ *$/) as RegExpMatchArray)[0].length;
    const distance = Math.min(spaces, size);

    if (distance > 0) {
      Transforms.delete(editor, { distance, unit: 'character', reverse: true });
    }
  };

  return {
    size,
    increaseIndent,
    decreaseIndent,
  };
}
