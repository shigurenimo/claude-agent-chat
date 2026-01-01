import { exitApp } from "./exit-app";

/**
 * Setup signal handlers for graceful exit
 */
export function setupSignalHandlers(): void {
  process.on("SIGINT", exitApp);
  process.on("SIGTERM", exitApp);
}
