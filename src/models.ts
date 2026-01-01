import type { Query } from "@anthropic-ai/claude-agent-sdk";
import type { ClaudeModel } from "./types";
import { DEFAULT_MODEL } from "./constants";

/**
 * Application state model
 */
export const appState = {
  currentModel: DEFAULT_MODEL as ClaudeModel,
  sessionId: undefined as string | undefined,
  queryInstance: null as Query | null,
};
