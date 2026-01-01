import type { ClaudeModel } from "./types";
import { ANSI, MODELS, MODEL_DISPLAY_NAMES } from "./constants";
import { println } from "./utils";
import { exitApp } from "./exit-app";
import { select } from "./select";
import { getCurrentModel } from "./get-current-model";
import { setCurrentModel } from "./set-current-model";
import { clearSession } from "./clear-session";

/**
 * Handle slash commands
 */
export async function handleCommand(input: string): Promise<boolean> {
  const cmd = input.toLowerCase().split(" ")[0];

  if (cmd === "/quit" || cmd === "/exit" || cmd === "/q") {
    exitApp();
    return true;
  }

  if (cmd === "/model") {
    const currentModel = getCurrentModel();
    const items: { label: string; value: ClaudeModel }[] = [];
    for (const m of MODELS) {
      const isCurrent = m === currentModel;
      const suffix = isCurrent ? " (current)" : "";
      items.push({
        label: `${MODEL_DISPLAY_NAMES[m]}${suffix}`,
        value: m,
      });
    }
    const selected = await select({ items, title: "Model" });
    if (selected && selected !== currentModel) {
      setCurrentModel(selected);
      println(`${ANSI.cyan}Model: ${MODEL_DISPLAY_NAMES[selected]}${ANSI.reset}\n`);
    }
    return true;
  }

  if (cmd === "/new") {
    clearSession();
    println(`\n${ANSI.cyan}New chat started.${ANSI.reset}\n`);
    return true;
  }

  return false;
}
