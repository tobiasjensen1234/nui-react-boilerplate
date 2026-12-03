import { debugData } from '../../../utils/debugData';
import { exampleDebug } from '../../example/debug';

export interface DebugAction {
  label: string;
  run: () => void;
}

export interface DebugGroup {
  title: string;
  actions: DebugAction[];
}

export const debugGroups: DebugGroup[] = [exampleDebug];

export { debugData };
