# PolyForge — Tri-Model AI IDE

A unified AI developer platform: Claude + Gemini + GPT-4o streaming, Monaco code editor, real-time voice input, Google Stitch design preview, and cross-session history.

## Stack
- React 19 + Vite + TypeScript + Tailwind CSS
- Monaco Editor (`@monaco-editor/react`)
- Streaming AI: Anthropic SDK, Google Generative AI, OpenAI
- Voice: Web Speech API (browser-native, zero latency)
- DB: Neon (PostgreSQL) via Drizzle ORM
- Deploy: Cloudflare Pages

## Setup

```bash
npm install
npm run dev
```

Go to **API Keys** tab and enter your keys for any provider you want to use.

## Environment Variables

```env
VITE_DATABASE_URL=postgresql://...   # Neon DB (optional — falls back to localStorage)
```

## Ethics
- Every AI response shows a model badge — you always know which AI is responding
- Voice is processed by your browser's Web Speech API only — never stored by PolyForge
- API keys are stored in localStorage only — never sent to any PolyForge server
- Multi-account use is for personal/team productivity only

## Deploy to Cloudflare Pages
```bash
npm run build
# Upload dist/ to Cloudflare Pages
```
