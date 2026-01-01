import type { Query } from "@anthropic-ai/claude-agent-sdk";
import { appState } from "./models";

/**
 * Set query instance
 */
export function setQueryInstance(instance: Query | null): void {
  appState.queryInstance = instance;
}
