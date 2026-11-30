import { createOnKeyDownIndent } from './createOnKeyDownIndent';
import { CreateOnKeyDownIndentOptions, ReactIndent } from './typings';

export type CreateReactIndentOptions = CreateOnKeyDownIndentOptions;

export function createReactIndent(options: CreateReactIndentOptions = {}): ReactIndent {
  const onKeyDown = createOnKeyDownIndent(options);

  return {
    createHandlers: () => ({
      onKeyDown,
    }),
  };
}
