import type { ClaudeModel } from "./types";
import { appState } from "./models";

/**
 * Get current model
 */
export function getCurrentModel(): ClaudeModel {
  return appState.currentModel;
}
