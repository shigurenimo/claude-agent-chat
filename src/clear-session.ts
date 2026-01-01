import { appState } from "./models";

/**
 * Clear session (start new chat)
 */
export function clearSession(): void {
  appState.sessionId = undefined;
}
