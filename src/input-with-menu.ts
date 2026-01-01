import { ANSI, COMMANDS } from "./constants";
import { print, println } from "./utils";
import { exitApp } from "./exit-app";
import { select } from "./select";
import { getCompletion } from "./get-completion";

/**
 * Input with ESC menu and inline completion
 */
export function inputWithMenu(): Promise<string> {
  return new Promise((resolve) => {
    let input = "";

    if (!process.stdin.isTTY) {
      println(`${ANSI.yellow}Error: Not running in a terminal${ANSI.reset}`);
      process.exit(1);
    }

    print(`${ANSI.cyan}>${ANSI.reset} `);

    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding("utf8");

    const redrawLine = (): void => {
      print(`\r${ANSI.clearLine}${ANSI.cyan}>${ANSI.reset} ${input}`);
      const completion = getCompletion(input);
      if (completion) {
        print(`${ANSI.dim}${completion}${ANSI.reset}`);
        print(`\x1b[${completion.length}D`);
      }
    };

    const inputCleanup = (): void => {
      process.stdin.removeListener("data", handleData);
      process.stdin.setRawMode(false);
    };

    const handleData = async (data: string): Promise<void> => {
      if (data === "\r" || data === "\n") {
        inputCleanup();
        print(`\r${ANSI.clearLine}${ANSI.cyan}>${ANSI.reset} ${input}\n`);
        resolve(input);
        return;
      }

      if (data === "\x03") {
        inputCleanup();
        exitApp();
        return;
      }

      if (data === "\t") {
        const completion = getCompletion(input);
        if (completion) {
          input = input + completion;
          redrawLine();
        }
        return;
      }

      if (data === "\x1b") {
        inputCleanup();
        print(`\r${ANSI.clearLine}`);

        const items = [];
        for (const cmd of COMMANDS) {
          items.push({
            label: `/${cmd.name}`,
            value: "/" + cmd.name,
          });
        }

        const selected = await select({ items, title: "Commands" });
        if (selected) {
          resolve(selected);
        } else {
          resolve("");
        }
        return;
      }

      if (data === "\x7f" || data === "\b") {
        if (input.length > 0) {
          const chars = Array.from(input);
          chars.pop();
          input = chars.join("");
          redrawLine();
        }
        return;
      }

      if (data.startsWith("\x1b")) {
        return;
      }

      if (data.length > 0 && data.charCodeAt(0) >= 32) {
        input = input + data;
        redrawLine();
        return;
      }
    };

    process.stdin.on("data", handleData);
  });
}
