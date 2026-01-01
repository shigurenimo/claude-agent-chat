// Claude model types
export type ClaudeModel =
  | "claude-opus-4-5-20251101"
  | "claude-sonnet-4-5-20250929"
  | "claude-haiku-4-5-20251001";

// Command type
export type Command = {
  readonly name: string;
  readonly description?: string;
};

// Select item type
export type SelectItem<T> = {
  readonly label: string;
  readonly value: T;
};

// Stream event types
export type StreamEvent = {
  readonly type: string;
  readonly delta?: {
    readonly type: string;
    readonly text?: string;
  };
};

export type SystemMessage = {
  readonly type: "system";
  readonly subtype: string;
  readonly session_id?: string;
};

export type StreamEventMessage = {
  readonly type: "stream_event";
  readonly event?: StreamEvent;
};

export type QueryMessage = SystemMessage | StreamEventMessage | { readonly type: string };
