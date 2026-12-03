import { debugData } from '../../../utils/debugData';

export interface DebugAction {
  label: string;
  run: () => void;
}

export interface DebugGroup {
  title: string;
  actions: DebugAction[];
}

export const debugGroups: DebugGroup[] = [];

export { debugData };
