"use client";

import { ChatInput } from "@/components/chat/ChatInput";
import { MessageList } from "@/components/chat/MessageList";
import { TokenMetrics } from "@/components/metrics/TokenMetrics";
import { useChatSession } from "@/hooks/useChatSession";

export function ChatInterface() {
  const {
    messages,
    sessionUsage,
    lastMetrics,
    isLoading,
    error,
    isHydrated,
    sendMessage,
    clearConversation,
  } = useChatSession();

  if (!isHydrated) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-sm text-muted">
        Cargando conversacion...
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-5xl flex-col overflow-hidden rounded-xl border border-white/10 bg-surface/30 shadow-floating">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
        <p className="text-sm text-muted">Asistente conectado a Groq</p>
        <button
          type="button"
          onClick={clearConversation}
          disabled={messages.length === 0 && sessionUsage.total_tokens === 0}
          className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-accent/40 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          Borrar conversacion
        </button>
      </div>

      <TokenMetrics sessionUsage={sessionUsage} lastMetrics={lastMetrics} />

      {error ? (
        <div className="mx-4 mt-4 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200 sm:mx-6">
          {error}
        </div>
      ) : null}

      <MessageList messages={messages} isLoading={isLoading} />
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
}
