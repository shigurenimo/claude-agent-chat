import { inputWithMenu } from "./input-with-menu";
import { chat } from "./chat";
import { handleCommand } from "./handle-command";

/**
 * Main prompt loop
 */
export async function prompt(): Promise<void> {
  const input = await inputWithMenu();
  const trimmed = input.trim();

  if (!trimmed) {
    prompt();
    return;
  }

  if (trimmed.startsWith("/")) {
    const handled = await handleCommand(trimmed);
    if (!handled) {
      await chat(trimmed);
    }
    prompt();
    return;
  }

  await chat(trimmed);
  prompt();
}
