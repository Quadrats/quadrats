import { useSlateStatic } from '@quadrats/react';
import { ReactTwoColumn } from '@quadrats/react/two-column';

export function useTwoColumnTool(controller: ReactTwoColumn) {
  const editor = useSlateStatic();

  return {
    onClick: () => controller.insertTwoColumn(editor),
  };
}
