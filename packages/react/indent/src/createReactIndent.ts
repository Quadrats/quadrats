import { createIndent, CreateIndentOptions } from '@quadrats/common/indent';
import { createOnKeyDownIndent } from './createOnKeyDownIndent';
import { ReactIndent } from './typings';

export type CreateReactIndentOptions = CreateIndentOptions;

export function createReactIndent(options: CreateReactIndentOptions = {}): ReactIndent {
  const core = createIndent(options);

  return {
    ...core,
    createHandlers: () => ({
      onKeyDown: createOnKeyDownIndent(core),
    }),
  };
}
