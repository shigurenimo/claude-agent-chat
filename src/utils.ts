/**
 * Write text to stdout without newline
 */
export function print(text: string): void {
  process.stdout.write(text);
}

/**
 * Write text to stdout with newline
 */
export function println(text = ""): void {
  console.log(text);
}

/**
 * Strip ANSI escape codes from text
 */
export function stripAnsi(text: string): string {
  return text.replace(/\x1b\[[0-9;]*m/g, "");
}

