import type { ClaudeModel, Command } from "./types";

// Models
export const MODELS: readonly ClaudeModel[] = [
  "claude-opus-4-5-20251101",
  "claude-sonnet-4-5-20250929",
  "claude-haiku-4-5-20251001",
];

export const MODEL_DISPLAY_NAMES: Record<ClaudeModel, string> = {
  "claude-opus-4-5-20251101": "Opus 4.5",
  "claude-sonnet-4-5-20250929": "Sonnet 4.5",
  "claude-haiku-4-5-20251001": "Haiku 4.5",
};

export const DEFAULT_MODEL: ClaudeModel = "claude-opus-4-5-20251101";

// Commands
export const COMMANDS: readonly Command[] = [
  { name: "model", description: "Switch model" },
  { name: "new", description: "New chat" },
  { name: "quit", description: "Exit" },
];

// System prompt
export const SYSTEM_PROMPT = `あなたは親切で知識豊富なアシスタントです。
ユーザーとの日常会話を楽しみ、質問に答えたり、アイデアを共有したりします。
コードの編集やファイル操作はできません。純粋な会話のみを行います。`;

// Spinner frames
export const SPINNER_FRAMES: readonly string[] = [
  "⠋",
  "⠙",
  "⠹",
  "⠸",
  "⠼",
  "⠴",
  "⠦",
  "⠧",
  "⠇",
  "⠏",
];

// ANSI colors and escape sequences
export const ANSI = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  green: "\x1b[32m",
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  gray: "\x1b[90m",
  magenta: "\x1b[35m",
  up: "\x1b[A",
  clearLine: "\x1b[2K\r",
  saveCursor: "\x1b7",
  restoreCursor: "\x1b8",
  hideCursor: "\x1b[?25l",
  showCursor: "\x1b[?25h",
} as const;
