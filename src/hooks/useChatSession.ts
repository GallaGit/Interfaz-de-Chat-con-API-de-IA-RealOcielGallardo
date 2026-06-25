"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CHAT_STORAGE_KEY,
  EMPTY_USAGE,
  METRICS_STORAGE_KEY,
  USAGE_STORAGE_KEY,
  type ChatApiResponse,
  type ChatMessage,
  type LastResponseMetrics,
  type TokenUsage,
} from "@/types/chat";

function createMessage(role: ChatMessage["role"], content: string): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    createdAt: new Date().toISOString(),
  };
}

function addUsage(current: TokenUsage, next: TokenUsage): TokenUsage {
  return {
    prompt_tokens: current.prompt_tokens + next.prompt_tokens,
    completion_tokens: current.completion_tokens + next.completion_tokens,
    total_tokens: current.total_tokens + next.total_tokens,
  };
}

export function useChatSession() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sessionUsage, setSessionUsage] = useState<TokenUsage>(EMPTY_USAGE);
  const [lastMetrics, setLastMetrics] = useState<LastResponseMetrics | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedMessages = localStorage.getItem(CHAT_STORAGE_KEY);
      const storedUsage = localStorage.getItem(USAGE_STORAGE_KEY);
      const storedMetrics = localStorage.getItem(METRICS_STORAGE_KEY);

      if (storedMessages) {
        setMessages(JSON.parse(storedMessages) as ChatMessage[]);
      }

      if (storedUsage) {
        setSessionUsage(JSON.parse(storedUsage) as TokenUsage);
      }

      if (storedMetrics) {
        setLastMetrics(JSON.parse(storedMetrics) as LastResponseMetrics);
      }
    } catch (storageError) {
      console.error("Error loading chat session:", storageError);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    localStorage.setItem(USAGE_STORAGE_KEY, JSON.stringify(sessionUsage));

    if (lastMetrics) {
      localStorage.setItem(METRICS_STORAGE_KEY, JSON.stringify(lastMetrics));
    } else {
      localStorage.removeItem(METRICS_STORAGE_KEY);
    }
  }, [isHydrated, lastMetrics, messages, sessionUsage]);

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

      const userMessage = createMessage("user", trimmed);
      const nextMessages = [...messages, userMessage];

      setMessages(nextMessages);
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextMessages.map(({ role, content: text }) => ({
              role,
              content: text,
            })),
          }),
        });

        const data = (await response.json()) as ChatApiResponse & {
          error?: string;
        };

        if (!response.ok) {
          throw new Error(data.error ?? "No se pudo obtener una respuesta.");
        }

        const assistantMessage = createMessage("assistant", data.message);

        setMessages((current) => [...current, assistantMessage]);
        setSessionUsage((current) => addUsage(current, data.usage));
        setLastMetrics({
          model: data.model,
          responseTimeMs: data.responseTimeMs,
          tokensPerSecond: data.tokensPerSecond,
          usage: data.usage,
        });
      } catch (requestError) {
        const message =
          requestError instanceof Error
            ? requestError.message
            : "Ocurrio un error inesperado.";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages],
  );

  const clearConversation = useCallback(() => {
    setMessages([]);
    setSessionUsage(EMPTY_USAGE);
    setLastMetrics(null);
    setError(null);
    localStorage.removeItem(CHAT_STORAGE_KEY);
    localStorage.removeItem(USAGE_STORAGE_KEY);
    localStorage.removeItem(METRICS_STORAGE_KEY);
  }, []);

  return {
    messages,
    sessionUsage,
    lastMetrics,
    isLoading,
    error,
    isHydrated,
    sendMessage,
    clearConversation,
  };
}
