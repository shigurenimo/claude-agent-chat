import type { Command } from "./types";
import { COMMANDS } from "./constants";

/**
 * Filter commands based on input
 */
export function filterCommands(input: string): readonly Command[] {
  if (!input.startsWith("/")) {
    return [];
  }
  const query = input.slice(1).toLowerCase();
  const result: Command[] = [];
  for (const cmd of COMMANDS) {
    if (cmd.name.toLowerCase().startsWith(query)) {
      result.push(cmd);
    }
  }
  return result;
}
