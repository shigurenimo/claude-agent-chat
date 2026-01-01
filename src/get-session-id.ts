import { appState } from "./models";

/**
 * Get session ID
 */
export function getSessionId(): string | undefined {
  return appState.sessionId;
}
