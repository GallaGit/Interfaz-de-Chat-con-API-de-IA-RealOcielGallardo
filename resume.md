# Synthetix AI Chat — Interfaz con Groq API

Prototipo de chat con Inteligencia Artificial usando **Next.js**, **React**, **TypeScript** y la API de **Groq** (modelo Llama 3.3).

La aplicacion permite enviar mensajes, recibir respuestas generadas por IA y visualizar metricas de consumo de tokens en tiempo real. El historial de la conversacion se guarda en el navegador (`localStorage`).

## Inicio rapido

```bash
npm install
npm run dev
```

Abre la URL que muestre la terminal (por defecto [http://localhost:3000](http://localhost:3000); si ese puerto esta ocupado, Next.js usara 3001, 3002, etc.).

## Configurar la API Key de Groq

Este es un **proyecto academico** con una clave compartida para que los profesores puedan clonar y probar el repositorio sin pasos adicionales.

### Para profesores / evaluadores

1. Clona el repositorio.
2. Copia `.env.example` a `.env.local` en la raiz del proyecto:

```bash
cp .env.example .env.local
```

En Windows (PowerShell): `Copy-Item .env.example .env.local`

3. Instala dependencias y arranca el servidor:

```bash
npm install
npm run dev
```

4. Abre la URL que muestre la terminal (por defecto [http://localhost:3000](http://localhost:3000); si ese puerto esta ocupado, Next.js usara 3001, 3002, etc.).

Copia `.env.example` a `.env.local` y reemplaza el valor de ejemplo por tu clave de Groq. La variable debe llamarse `NEXT_PUBLIC_GROQ_API_KEY`:

```env
NEXT_PUBLIC_GROQ_API_KEY=tu_clave_de_groq_aqui
```

> **Nota:** `.env.local` esta en `.gitignore` y no se sube al repositorio. Usa `.env.example` como plantilla al configurar tu entorno local.

## Funcionalidades

### Chat con IA
- Escribe mensajes y recibe respuestas de **Llama 3.3** via Groq.
- Burbujas diferenciadas para usuario y asistente.
- Indicador de carga mientras se genera la respuesta.

### Metricas de consumo
Cada respuesta incluye datos de `usage` de Groq:

- Tokens del prompt (ultima respuesta)
- Tokens de la respuesta / completion (ultima respuesta)
- Tokens totales de la ultima peticion
- Acumulado de prompt, completion y total de la sesion
- Modelo utilizado
- Tiempo de respuesta (ms)
- Tokens por segundo

### Persistencia
El historial y las metricas acumuladas se guardan en `localStorage` y sobreviven a:

- Recargar la pagina
- Cerrar la pestana
- Volver a abrir la aplicacion

Usa **Borrar conversacion** para limpiar el historial y el `localStorage`.

## Arquitectura

```
Usuario (navegador)
    -> ChatInterface (React)
    -> POST /api/chat (Next.js servidor)
    -> Groq API (llama-3.3-70b-versatile)
```

La llamada a Groq se realiza en el servidor (`/api/chat`) con `fetch` nativo y cabeceras `Authorization: Bearer ...` y `Content-Type: application/json`. El frontend solo habla con tu propia ruta `/api/chat`.

El script `npm run dev` ejecuta `scripts/dev.mjs`, que arranca Next.js con un ajuste de certificados SSL para entornos locales con proxy o antivirus (solo desarrollo).

## Estructura del proyecto

```
scripts/
└── dev.mjs                  # Arranque de desarrollo (ajuste SSL local)
src/
├── app/
│   ├── api/chat/route.ts    # Puente con Groq (fetch nativo)
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── chat/
│   │   ├── ChatInterface.tsx
│   │   ├── MessageList.tsx
│   │   ├── MessageBubble.tsx
│   │   └── ChatInput.tsx
│   └── metrics/
│       └── TokenMetrics.tsx
├── hooks/
│   └── useChatSession.ts
└── types/
    └── chat.ts
```

## Probar la API desde terminal

Con el servidor corriendo (ajusta el puerto si no es 3000):

```bash
curl -X POST http://localhost:3000/api/chat -H "Content-Type: application/json" -d "{\"messages\":[{\"role\":\"user\",\"content\":\"Hola, responde en una frase\"}]}"
```

## Tecnologias

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Groq REST API (fetch nativo)
- Llama 3.3 70B (Groq)

## Errores comunes

| Error | Solucion |
|-------|----------|
| `NEXT_PUBLIC_GROQ_API_KEY no esta configurada` | Copia `.env.example` a `.env.local` y reinicia `npm run dev` |
| `401 Unauthorized` | Revisa que la API Key sea correcta |
| `model not found` | El proyecto usa `llama-3.3-70b-versatile` |
| `fetch failed` / error SSL | Proxy o antivirus interceptando HTTPS. Usa `npm run dev` (incluye `scripts/dev.mjs` con ajuste SSL solo para desarrollo local) |

## Seguridad

La autenticacion con Groq usa un Bearer Token:

```http
Authorization: Bearer NEXT_PUBLIC_GROQ_API_KEY
```

Esto se gestiona automaticamente en el servidor via `fetch` a la API de Groq en `/api/chat`. En este proyecto academico la clave es compartida a proposito; en un entorno de produccion real deberia mantenerse privada y nunca exponerse en el repositorio.
