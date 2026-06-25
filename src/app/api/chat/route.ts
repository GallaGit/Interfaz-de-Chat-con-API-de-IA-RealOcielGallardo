import { NextResponse } from "next/server";

const MODEL = "llama-3.3-70b-versatile";
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export async function POST(request: Request) {
  const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "NEXT_PUBLIC_GROQ_API_KEY no esta configurada. Crea un archivo .env.local con tu clave de Groq.",
      },
      { status: 500 },
    );
  }

  try {
    const body = await request.json();
    const messages = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Se requiere un historial de mensajes valido." },
        { status: 400 },
      );
    }

    const startedAt = Date.now();

    const groqResponse = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: messages.map((message: { role: string; content: string }) => ({
          role: message.role,
          content: message.content,
        })),
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    const completion = await groqResponse.json();

    if (!groqResponse.ok) {
      const errorMessage =
        completion?.error?.message ??
        "Groq devolvio un error al procesar la solicitud.";
      return NextResponse.json({ error: errorMessage }, { status: groqResponse.status });
    }

    const responseTimeMs = Date.now() - startedAt;
    const usage = completion.usage ?? {
      prompt_tokens: 0,
      completion_tokens: 0,
      total_tokens: 0,
    };

    const completionTokens = usage.completion_tokens ?? 0;
    const tokensPerSecond =
      responseTimeMs > 0
        ? Number((completionTokens / (responseTimeMs / 1000)).toFixed(2))
        : 0;

    const message =
      completion.choices?.[0]?.message?.content ??
      "No pude generar una respuesta en este momento.";

    return NextResponse.json({
      message,
      usage: {
        prompt_tokens: usage.prompt_tokens ?? 0,
        completion_tokens: usage.completion_tokens ?? 0,
        total_tokens: usage.total_tokens ?? 0,
      },
      model: completion.model ?? MODEL,
      responseTimeMs,
      tokensPerSecond,
    });
  } catch (error) {
    console.error("Chat API error:", error);

    const cause = error instanceof Error ? error.cause : undefined;
    const causeCode =
      cause instanceof Error && "code" in cause
        ? String((cause as NodeJS.ErrnoException).code)
        : "";

    const message =
      causeCode === "UNABLE_TO_VERIFY_LEAF_SIGNATURE"
        ? "Error de certificado SSL al conectar con Groq. Suele ocurrir con proxy o antivirus. Reinicia con npm run dev."
        : error instanceof Error
          ? error.message
          : "Ocurrio un error al procesar tu solicitud.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
