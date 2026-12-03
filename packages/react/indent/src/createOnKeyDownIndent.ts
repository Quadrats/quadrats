import { KeyboardEvent } from 'react';
import { Indent } from '@quadrats/common/indent';
import { Handler, Editor } from '@quadrats/react';

export function createOnKeyDownIndent(indent: Indent): Handler<'onKeyDown'> {
  return (event: KeyboardEvent, editor: Editor, next) => {
    const { selection } = editor;

    if (selection && event.key === 'Tab') {
      event.preventDefault();

      (event.shiftKey ? indent.decreaseIndent : indent.increaseIndent)(editor);

      return;
    }

    next();
  };
}
