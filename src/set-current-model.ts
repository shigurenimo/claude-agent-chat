import type { ClaudeModel } from "./types";
import { appState } from "./models";

/**
 * Set current model
 */
export function setCurrentModel(model: ClaudeModel): void {
  appState.currentModel = model;
}
