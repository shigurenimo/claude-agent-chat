import type { Query } from "@anthropic-ai/claude-agent-sdk";
import { appState } from "./models";

/**
 * Get query instance
 */
export function getQueryInstance(): Query | null {
  return appState.queryInstance;
}
