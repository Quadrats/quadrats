import { WithCreateHandlers } from '@quadrats/react';

export interface CreateOnKeyDownIndentOptions {
  /**
   * The amount of spaces inserted by tab and removed by shift+tab.
   * @default 2
   */
  size?: number;
}

export type ReactIndent = WithCreateHandlers;
