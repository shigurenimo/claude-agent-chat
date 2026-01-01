import { appState } from "./models";

/**
 * Set session ID
 */
export function setSessionId(id: string | undefined): void {
  appState.sessionId = id;
}
