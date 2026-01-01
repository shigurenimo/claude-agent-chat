import { filterCommands } from "./filter-commands";

/**
 * Get completion suggestion for input
 */
export function getCompletion(input: string): string | null {
  if (!input.startsWith("/")) {
    return null;
  }
  if (input.length < 2) {
    return null;
  }
  const matches = filterCommands(input);
  if (matches.length === 0) {
    return null;
  }
  const firstMatch = matches[0];
  if (!firstMatch) {
    return null;
  }
  const cmd = firstMatch.name;
  if (!cmd.startsWith(input.slice(1))) {
    return null;
  }
  return cmd.slice(input.length - 1);
}
