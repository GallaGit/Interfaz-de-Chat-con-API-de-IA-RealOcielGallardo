export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
}

export interface TokenUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

export interface SessionUsage extends TokenUsage {
  responseTimeMs: number;
  tokensPerSecond: number;
}

export interface ChatApiResponse {
  message: string;
  usage: TokenUsage;
  model: string;
  responseTimeMs: number;
  tokensPerSecond: number;
}

export interface LastResponseMetrics {
  model: string;
  responseTimeMs: number;
  tokensPerSecond: number;
  usage: TokenUsage;
}

export const CHAT_STORAGE_KEY = "synthetix-chat";
export const USAGE_STORAGE_KEY = "synthetix-usage";
export const METRICS_STORAGE_KEY = "synthetix-last-metrics";

export const EMPTY_USAGE: TokenUsage = {
  prompt_tokens: 0,
  completion_tokens: 0,
  total_tokens: 0,
};
