import { query } from "@anthropic-ai/claude-agent-sdk";
import type { QueryMessage, SystemMessage, StreamEventMessage } from "./types";
import { ANSI, SYSTEM_PROMPT } from "./constants";
import { print, println, stripAnsi } from "./utils";
import { startSpinner } from "./start-spinner";
import { stopSpinner } from "./stop-spinner";
import { getCurrentModel } from "./get-current-model";
import { getSessionId } from "./get-session-id";
import { setSessionId } from "./set-session-id";
import { setQueryInstance } from "./set-query-instance";

/**
 * Check if message is a system init message
 */
function isSystemInitMessage(message: QueryMessage): message is SystemMessage {
  if (message.type !== "system") {
    return false;
  }
  const systemMessage = message as SystemMessage;
  return systemMessage.subtype === "init";
}

/**
 * Check if message is a stream event with text delta
 */
function isTextDeltaMessage(message: QueryMessage): message is StreamEventMessage {
  if (message.type !== "stream_event") {
    return false;
  }
  const streamMessage = message as StreamEventMessage;
  if (!streamMessage.event) {
    return false;
  }
  if (streamMessage.event.type !== "content_block_delta") {
    return false;
  }
  if (!streamMessage.event.delta) {
    return false;
  }
  return streamMessage.event.delta.type === "text_delta";
}

/**
 * Chat with Claude Agent SDK
 */
export async function chat(userInput: string): Promise<void> {
  const spinner = startSpinner();
  let firstContent = true;

  try {
    const queryInstance = query({
      prompt: userInput,
      options: {
        resume: getSessionId(),
        model: getCurrentModel(),
        systemPrompt: SYSTEM_PROMPT,
        allowedTools: ["WebSearch"],
        maxTurns: 50,
        includePartialMessages: true,
      },
    });

    setQueryInstance(queryInstance);

    for await (const message of queryInstance) {
      const typedMessage = message as QueryMessage;

      if (isSystemInitMessage(typedMessage)) {
        const newSessionId = typedMessage.session_id;
        if (newSessionId) {
          setSessionId(newSessionId);
        }
      }

      if (isTextDeltaMessage(typedMessage)) {
        if (firstContent) {
          stopSpinner(spinner);
          firstContent = false;
        }
        const text = typedMessage.event?.delta?.text;
        if (text) {
          print(stripAnsi(text));
        }
      }
    }
    println("\n");
  } catch (error) {
    stopSpinner(spinner);
    const errorMessage = error instanceof Error ? error.message : String(error);
    println(`\n${ANSI.yellow}Error: ${errorMessage}${ANSI.reset}\n`);
  } finally {
    setQueryInstance(null);
  }
}
