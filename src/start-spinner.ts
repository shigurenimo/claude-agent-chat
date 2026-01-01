import { ANSI, SPINNER_FRAMES } from "./constants";
import { print } from "./utils";

/**
 * Start a spinner animation
 */
export function startSpinner(): NodeJS.Timeout {
  let frame = 0;
  print(`\n${ANSI.dim}${SPINNER_FRAMES[0]} thinking...${ANSI.reset}`);
  return setInterval(() => {
    frame = (frame + 1) % SPINNER_FRAMES.length;
    const currentFrame = SPINNER_FRAMES[frame];
    if (currentFrame) {
      print(`\r${ANSI.dim}${currentFrame} thinking...${ANSI.reset}`);
    }
  }, 80);
}
