import type { ChatMessage } from "@/types/chat";
import { MessageBubble } from "./MessageBubble";

interface MessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <div className="glass-panel rounded-lg border border-white/10 px-6 py-5">
          <p className="text-sm font-medium text-accent">Synthetix AI</p>
          <h2 className="mt-2 text-lg font-semibold text-foreground">
            Inicia una conversacion
          </h2>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Escribe un mensaje para hablar con Llama 3.3 a traves de Groq. Las
            metricas de tokens apareceran en el panel superior.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-6 sm:px-6">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {isLoading ? (
        <div className="flex justify-start">
          <div className="glass-panel rounded-lg border border-white/10 px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="inline-flex gap-1">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent [animation-delay:300ms]" />
              </span>
              Generando respuesta...
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
