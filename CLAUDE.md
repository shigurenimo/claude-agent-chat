# Claude Chat TUI

- Always respond in Japanese.
- Don't downgrade package versions.

## References

- @./package.json
- `@anthropic-ai/claude-agent-sdk` : https://platform.claude.com/docs/agent-sdk/overview

## Architecture

シンプルなチャットアプリ：
- ターミナルで動作
- ESCでコマンドメニュー
- Tab で入力補完

## Commands

- `/model` - モデル切り替え
- `/new` - 新規チャット
- `/quit` - 終了

## Claude Agent SDK

```typescript
import { query } from "@anthropic-ai/claude-agent-sdk";

const q = query({
  prompt: userInput,
  options: {
    resume: sessionId,
    model: "claude-opus-4-5-20251101",
    allowedTools: ["WebSearch"],
    maxTurns: 50,
    includePartialMessages: true,  // ストリーミング
  },
});

for await (const message of q) {
  // セッションID取得
  if (message.type === "system" && message.subtype === "init") {
    sessionId = (message as any).session_id;
  }

  // ストリーミング出力
  if (message.type === "stream_event") {
    const event = (message as any).event;
    if (event?.type === "content_block_delta" && event.delta?.type === "text_delta") {
      print(event.delta.text);
    }
  }
}
```

## ターミナル入力

```typescript
process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.setEncoding("utf8");  // 日本語対応
```

## 終了時のクリーンアップ

```typescript
function exitApp() {
  if (queryInstance) queryInstance.abort();
  if (process.stdin.isTTY) process.stdin.setRawMode(false);
  process.stdout.write("\x1b[?1000l"); // マウストラッキング無効
  process.stdout.write("\x1b[?25h");   // カーソル表示
  process.stdout.write("\x1b[0m");     // 色リセット
  process.exit(0);
}
```

## セッション

- 会話内容は Claude SDK が `~/.claude/` に保存
- `resume: sessionId` で継続可能
