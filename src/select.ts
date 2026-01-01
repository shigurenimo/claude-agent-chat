import type { SelectItem } from "./types";
import { ANSI } from "./constants";
import { print, println } from "./utils";

type SelectProps<T> = {
  readonly items: readonly SelectItem<T>[];
  readonly title: string;
};

/**
 * Arrow-key selector menu
 */
export function select<T>(props: SelectProps<T>): Promise<T | null> {
  const items = props.items;
  const title = props.title;

  if (items.length === 0) {
    return Promise.resolve(null);
  }

  let selectedIndex = 0;
  const lineCount = items.length + 1;

  const drawMenu = (): void => {
    println(`${ANSI.cyan}${title}${ANSI.reset} ${ANSI.dim}(↑↓ Enter Esc)${ANSI.reset}`);
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item) continue;
      const prefix = i === selectedIndex ? `${ANSI.green}→` : ` ${ANSI.gray}`;
      println(`${prefix} ${item.label}${ANSI.reset}`);
    }
  };

  const clearAndRedraw = (): void => {
    for (let i = 0; i < lineCount; i++) {
      print(ANSI.up + `\r${ANSI.clearLine}`);
    }
    drawMenu();
  };

  const clearAll = (): void => {
    for (let i = 0; i < lineCount; i++) {
      print(ANSI.up + `\r${ANSI.clearLine}`);
    }
  };

  drawMenu();

  return new Promise((resolve) => {
    if (!process.stdin.isTTY) {
      resolve(null);
      return;
    }

    process.stdin.setRawMode(true);
    process.stdin.resume();

    const cleanup = (): void => {
      process.stdin.removeListener("data", handleKey);
      process.stdin.setRawMode(false);
    };

    const handleKey = (data: Buffer): void => {
      const key = data.toString();

      if (key === "\x1b[A" && selectedIndex > 0) {
        selectedIndex = selectedIndex - 1;
        clearAndRedraw();
        return;
      }

      if (key === "\x1b[B" && selectedIndex < items.length - 1) {
        selectedIndex = selectedIndex + 1;
        clearAndRedraw();
        return;
      }

      if (key === "\r" || key === "\n") {
        cleanup();
        clearAll();
        const selected = items[selectedIndex];
        if (selected) {
          resolve(selected.value);
        } else {
          resolve(null);
        }
        return;
      }

      if (key === "\x1b" || key === "\x03") {
        cleanup();
        clearAll();
        resolve(null);
        return;
      }
    };

    process.stdin.on("data", handleKey);
  });
}
