# Synthetix AI Chat

Interfaz de chat con Inteligencia Artificial construida con **Next.js**, **React**, **TypeScript** y la API de **Groq** (modelo Llama 3.3).

Permite conversar con un asistente de IA, visualizar métricas de consumo de tokens y persistir la sesión en el navegador.

---

## Requisitos

- Node.js 18+
- npm
- Cuenta en [Groq](https://console.groq.com) (clave incluida en este proyecto académico)

---

## Instalación

```bash
git clone <url-del-repositorio>
cd Interfaz-de-Chat-con-API-de-IA-Real
npm install
```


---

## Uso

Arranca el servidor de desarrollo:

```bash
npm run dev
```

Abre la URL que muestre la terminal (por defecto `http://localhost:3000`; si el puerto está ocupado, Next.js usará 3001, 3002, etc.).

### Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | Linter ESLint |

---

## Probar la API

Con el servidor en marcha:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"messages\":[{\"role\":\"user\",\"content\":\"Hola, responde en una frase\"}]}"
```

Ajusta el puerto si tu instancia no corre en 3000.

---

