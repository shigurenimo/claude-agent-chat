import { ANSI } from "./constants";
import { print } from "./utils";

/**
 * Stop a spinner animation
 */
export function stopSpinner(timer: NodeJS.Timeout): void {
  clearInterval(timer);
  print(`\r${ANSI.clearLine}`);
}
