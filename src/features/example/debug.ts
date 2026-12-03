import { debugData } from '../../utils/debugData';
import type { DebugGroup } from '../dev/debug';
import type { ProgressbarProps } from './types';

export const exampleDebug: DebugGroup = {
  title: 'Eksempel',
  actions: [
    {
      label: 'Start progressbar',
      run: () =>
        debugData<ProgressbarProps>([
          {
            action: 'progress',
            data: {
              label: 'Farmer Weed...',
              duration: 5000,
              cancelKey: 'E',
              cancelLabel: 'Stop farm',
            },
          },
        ], 0),
    },
  ],
};
