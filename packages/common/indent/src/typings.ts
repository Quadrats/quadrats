import { Editor } from '@quadrats/core';

export interface Indent<T extends Editor = Editor> {
  /**
   * The amount of spaces inserted by `increaseIndent` and removed by `decreaseIndent`.
   */
  size: number;
  /**
   * Insert the indentation spaces at the selection.
   */
  increaseIndent(editor: T): void;
  /**
   * Remove up to `size` spaces before the collapsed selection if any.
   */
  decreaseIndent(editor: T): void;
}
