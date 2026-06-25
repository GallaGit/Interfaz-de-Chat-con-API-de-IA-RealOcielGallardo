import type { ChatMessage } from "@/types/chat";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
          isUser
            ? "border border-accent/30 bg-accent/10 text-foreground"
            : "glass-panel border border-white/10 text-foreground"
        }`}
      >
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-muted">
          {isUser ? "Tu" : "Asistente"}
        </p>
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}
