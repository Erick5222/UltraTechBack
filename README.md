# UltraTech Backend

API gateway para el frontend Angular. Las credenciales sensibles viven **solo aquí**, nunca en el frontend.

## Gemini API key

1. Genera la key en [Google AI Studio](https://aistudio.google.com/apikey).
2. Pégala en `UltraTechBack/.env`:

```env
GEMINI_API_KEY=tu_api_key_aqui
GEMINI_MODEL=gemini-flash-latest
GEMINI_API_VERSION=v1beta
```

3. Reinicia el servidor: `npm run dev`

El frontend llama `POST /api/chat` y el backend usa esa key para hablar con Gemini.

## Render (producción)

Agrega las mismas variables en el panel **Environment** de Render:

- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `GEMINI_API_VERSION`

No subas `.env` ni archivos `.env.*` a Git. Usa `.env.example` solo como plantilla con placeholders.

Variables recomendadas en Render:

- `NODE_ENV=production`
- `ALLOWED_ORIGINS=https://ultratechweb.netlify.app`
- `GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_API_VERSION`
- `INQUIRY_WEBHOOK_URL`, `INQUIRY_WEBHOOK_TOKEN`
- `DASHBOARD_WEBHOOK_URL`, `DASHBOARD_WEBHOOK_TOKEN`
