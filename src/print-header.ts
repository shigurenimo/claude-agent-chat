import { ANSI } from "./constants";
import { println } from "./utils";

/**
 * Print header
 */
export function printHeader(): void {
  println();
  println(`${ANSI.green}${ANSI.bold}Claude Chat${ANSI.reset}  ${ANSI.dim}ESC: menu  Tab: complete${ANSI.reset}`);
  println();
}
