import { getQueryInstance } from "./get-query-instance";

/**
 * Exit the application with cleanup
 */
export function exitApp(): void {
  const queryInstance = getQueryInstance();
  if (queryInstance && "abort" in queryInstance) {
    try {
      const abortFn = queryInstance.abort as () => void;
      abortFn();
    } catch {
      // Ignore abort errors
    }
  }

  try {
    if (process.stdin.isTTY) {
      process.stdin.setRawMode(false);
    }
  } catch {
    // Ignore stdin errors
  }

  process.stdout.write("\x1b[?1000l");
  process.stdout.write("\x1b[?25h");
  process.stdout.write("\x1b[0m");

  console.log(`\n\x1b[2mGoodbye!\x1b[0m`);
  process.exit(0);
}
