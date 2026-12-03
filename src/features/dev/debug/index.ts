import { debugData } from '../../../utils/debugData';

export interface DebugAction {
  label: string;
  run: () => void;
}

export interface DebugGroup {
  title: string;
  actions: DebugAction[];
}

/**
 * Alle test-knapper i developer-menuen (den orange knap nede i højre hjørne).
 * Tilføj en ny gruppe/knap her, når du laver en ny UI.
 *
 * Eksempel:
 *
 * {
 *   title: 'Notifications',
 *   actions: [
 *     {
 *       label: 'Send notification',
 *       run: () =>
 *         debugData([
 *           { action: 'notify', data: { title: 'Test', description: 'Hej', type: 'success' } },
 *         ]),
 *     },
 *   ],
 * },
 *
 * `action` skal matche navnet i din useNuiEvent('notify', ...) i komponenten.
 */
export const debugGroups: DebugGroup[] = [];

// Gør debugData nem at importere herfra, når du tilføjer tests
export { debugData };
