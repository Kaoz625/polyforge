> **REPLIT AGENT — START BUILDING IMMEDIATELY**
> Read this entire file, then start on Task 1 right now. Do not ask questions. Do not wait for input. Build everything in the task list, commit each completed task with prefix `replit: `, and push to main. When all tasks are done, run the project and verify it works.


# PolyForge — Replit Agent Build Spec

## Project Overview
PolyForge is a tri-model AI IDE that combines Claude, Gemini, and GPT-4o in one interface with real-time voice input, Monaco code editor, Google Stitch design preview, and cross-session history. The scaffold is already in place — your job is to complete and polish the implementation.

## Stack Rules (non-negotiable)
- React 19 + Vite + TypeScript + Tailwind CSS
- Monaco Editor via `@monaco-editor/react`
- Streaming AI: direct fetch (no server needed) — Anthropic, Google Gemini, OpenAI
- Voice: Web Speech API (browser-native only, no backend)
- DB: Neon PostgreSQL via Drizzle ORM (use `VITE_DATABASE_URL` env var)
- Deploy: Cloudflare Pages (NEVER Vercel)
- Font: Geist + Geist Mono (already loaded in index.html)
- NO: Inter font, neon gradients, pure black (#000), 3-equal-column layouts

## Ethics Requirements (REQUIRED in every build)
1. Every AI response MUST show a model badge (Claude / Gemini / GPT-4o) — never hide which AI is talking
2. Voice input MUST show a disclosure banner on first use explaining audio stays local
3. API keys MUST stay in localStorage only — never log or send to any backend
4. Multi-account use is personal/team only — no rate-limit circumvention features

---

## Task List

### Task 1 — Install dependencies
```bash
npm install
```
Ensure all packages in package.json install cleanly. Fix any peer dependency conflicts.

### Task 2 — Fix TypeScript errors
Run `npm run build` and fix any TypeScript errors. Common issues:
- `field_sizing` CSS property in ChatPanel.tsx — cast as `React.CSSProperties` or use `onInput` to auto-resize
- Missing `SpeechRecognition` / `webkitSpeechRecognition` types — add `/// <reference types="dom-speech-recognition" />` or declare manually in `src/vite-env.d.ts`
- Unused imports flagged by strict TypeScript

### Task 3 — Auto-resize textarea in ChatPanel
Replace the `field_sizing` CSS hack in ChatPanel.tsx with a proper auto-resize approach:
- Use `useRef` + `onInput` to set `textarea.style.height = 'auto'; textarea.style.height = textarea.scrollHeight + 'px'`
- Cap at `max-height: 160px` with `overflow-y: auto`

### Task 4 — Add Web Speech API types
In `src/vite-env.d.ts`, add:
```typescript
/// <reference types="vite/client" />

interface Window {
  SpeechRecognition: typeof SpeechRecognition
  webkitSpeechRecognition: typeof SpeechRecognition
}
```

### Task 5 — Neon DB integration
In `src/lib/db.ts`:
- Import `drizzle` from `drizzle-orm/neon-http` (not `neon-serverless` — Vite-compatible)
- The `db` instance should be `null` when `VITE_DATABASE_URL` is not set — the code already falls back to localStorage
- Add `src/lib/schema.ts` Drizzle schema with `sessions` and `messages` tables (already written — verify it's correct)
- Add a `getOrCreateSession` helper that upserts a session row

### Task 6 — Wire session history to ChatPanel
In `ChatPanel.tsx`:
- On component mount, load the last session from localStorage (key: `polyforge:last-session-id`)
- After each assistant message, call `saveMessage(sessionId, role, content, model)` from `src/lib/db.ts`
- Add a "History" sidebar button that shows past sessions (localStorage-only is fine for MVP)

### Task 7 — Add copy button to assistant messages
In ChatPanel.tsx, add a copy-to-clipboard button on each assistant message:
- Small icon button in the top-right corner of the message bubble
- Uses `navigator.clipboard.writeText(msg.content)`
- Shows "✓" for 1.5s after copying

### Task 8 — Add model comparison mode
In ChatPanel.tsx, add a "Compare" toggle in the toolbar:
- When active, sends the same prompt to all 3 providers simultaneously
- Shows responses side-by-side in a 3-column grid (or stacked on mobile)
- Each column has its model badge header
- Only sends to providers that have an API key set

### Task 9 — Improve CodeEditor with language selector
In CodeEditor.tsx:
- Add a language dropdown next to the file tabs (Monaco supports 80+ languages)
- Auto-detect from file extension on tab click (already in `detectLanguage()`)
- Add "Format" button that calls `editor.getAction('editor.action.formatDocument')?.run()`
- Store file contents in localStorage so they persist across page reloads

### Task 10 — Stitch preview enhancements
In StitchPreview.tsx:
- Add a device frame toggle: Desktop (full width) / Mobile (375px centered with phone frame shadow)
- Add a "Open in new tab" button
- Remember the last loaded URL in localStorage

### Task 11 — Responsive layout
Ensure the app works on mobile (< 768px):
- Tab nav wraps or scrolls horizontally
- ChatPanel input stays above keyboard (use `position: sticky; bottom: 0`)
- Voice button visible and usable on mobile

### Task 12 — Final polish
- Add keyboard shortcut hints: `⌘K` to focus chat input, `⌘⇧V` to toggle voice
- Add `<title>` update when switching tabs (e.g., "PolyForge — Editor")
- Ensure Tailwind purge covers all files
- Run `npm run build` — zero errors, zero warnings

---

## Environment Variables Needed
Add these as Replit Secrets:
```
VITE_DATABASE_URL=postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require
```
(Get a free Neon DB at neon.tech — create a project, copy the connection string)

## Deployment
After build succeeds:
```bash
npm run build
```
Upload `dist/` to Cloudflare Pages. Set `VITE_DATABASE_URL` as a Pages environment variable.

## Verification Checklist
- [ ] `npm run dev` starts without errors
- [ ] `npm run build` completes with zero TypeScript errors
- [ ] Chat panel streams responses from at least one provider
- [ ] Model badge visible on every AI response
- [ ] Voice mic button shows disclosure banner on first click
- [ ] API Keys tab saves and loads from localStorage
- [ ] CodeEditor opens with Monaco and syntax highlighting
- [ ] StitchPreview loads an iframe when URL is entered