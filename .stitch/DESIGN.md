# Design System: PolyForge

## 1. Visual Theme & Atmosphere
A developer tool with a cockpit-dense, confident dark aesthetic. Clinical precision meets warmth — think a well-lit underground server room with a single blue indicator light. Density: 7/10. Variance: 6/10. Motion: 4/10. The interface never screams; it speaks clearly through weight and contrast. No decorative flourishes — every element earns its space.

## 2. Color Palette & Roles
- **Canvas Black** (#09090B) — Primary page background, Zinc-950 depth
- **Surface Dark** (#111113) — Panel and card fill, slightly lifted from canvas
- **Panel Border** (rgba(63,63,70,0.5)) — 1px structural lines, whisper-thin
- **Charcoal Text** (#FAFAFA) — Primary text, near-white not pure white
- **Muted Steel** (#71717A) — Secondary text, placeholders, metadata, captions
- **Deep Zinc** (#3F3F46) — Inactive tabs, dividers, muted chrome
- **Electric Blue** (#3B82F6) — Single accent. CTAs, focus rings, active states, streaming indicator. Saturation < 80%.
- **Orange Ember** (#F97316) — Claude model badge only. Never used for UI actions.
- **Gemini Blue** (#60A5FA) — Gemini model badge only.
- **Emerald Signal** (#34D399) — GPT-4o / OpenAI badge only.
- **BANNED:** Pure black (#000000), purple/neon gradients, oversaturated accents, warm gray mixed with cool gray

## 3. Typography Rules
- **UI Font:** Geist — clean grotesque, not Inter. All interface text.
- **Code Font:** Geist Mono — terminals, editor, API keys, model names, file paths
- **Display weight:** 600–700 for headings, 400–500 for body
- **Scale:** 12px (xs metadata) → 13px (code) → 14px (body) → 18px (section heads) → never jumbo hero sizes in a tool UI
- **Line height:** 1.5 for body text, 1.3 for UI labels
- **BANNED:** Inter, Times New Roman, Georgia, system-ui as primary, emoji in UI

## 4. Component Stylings
- **Buttons (Primary):** Blue-500 fill, white text, rounded-lg (8px), no outer glow. Active state: translateY(1px). Hover: Blue-600.
- **Buttons (Ghost):** Transparent, Zinc-400 text. Hover: Zinc-100 text + Zinc-800 bg. No border.
- **Input fields:** Zinc-800 bg, Zinc-700 border, rounded-lg. Focus: Blue-500 border. Placeholder Zinc-500. Font Geist.
- **Tabs (top nav):** Zinc-900 bg strip. Active: Zinc-800 bg + Zinc-100 text. Inactive: Zinc-500 text. No underline indicator on header nav — save that for file tabs.
- **File tabs (editor):** Zinc-900 bg. Active: Zinc-950 bg + 2px Blue-500 bottom border. Inactive: Zinc-500. Separated by Zinc-800 right border.
- **Chat bubbles (user):** Blue-500 bg, white text, rounded-2xl with rounded-tr-sm (WhatsApp-style tell).
- **Chat bubbles (assistant):** Zinc-800 bg, Zinc-100 text, rounded-2xl with rounded-tl-sm.
- **Model badges:** Small pill badges — color-coded per provider. Sits above assistant bubble. 12px font, subtle bg tint (15% opacity), 1px tinted border.
- **Panels:** Zinc-900 bg, Zinc-800 border, rounded-xl. No drop shadows.
- **Scrollbars:** 6px width, Zinc-700 thumb, no track color, rounded ends.
- **Skeleton loaders:** Zinc-800 base with shimmer — never circular spinners.

## 5. Layout Principles
- Full-height app shell — header (48px) + main flex-1. No page scroll on desktop.
- Header: fixed Zinc-900 with backdrop-blur. Logo left, nav center-right. Single line.
- Chat panels: flex-col with messages flex-1 overflow-y-auto. Input always stuck at bottom.
- Code editor: file tabs top, Monaco flex-1. Zero padding around Monaco.
- Max content width: none (full-bleed tool). Panels use internal padding (16–24px).
- Spacing unit: 4px (Tailwind default). Common: gap-2 (8px), gap-4 (16px), px-4 py-3 for panel headers.
- CSS Grid for comparison mode (3-column chat). Flexbox for everything else.
- Mobile: single column, tabs scroll horizontally, bottom-sticky inputs.

## 6. Motion & Interaction
- Streaming text: no fade-in — text appears character by character naturally via streaming chunks
- Typing indicator: 3-dot bounce (150ms stagger) while waiting for first chunk
- Tab transitions: instant — no slide animations in a tool UI
- Button active: translateY(1px) only — no scale transforms
- Focus transitions: border-color transition 150ms ease
- Voice button: animate-pulse (red) when recording — obvious state change
- BANNED: page transitions, entrance animations on messages, scroll-triggered reveals, custom cursors

## 7. Anti-Patterns (Banned)
- No emojis in UI (only in empty states as text symbols: ⬡ ◫)
- No Inter font
- No pure black (#000000) — use Zinc-950 (#09090B)
- No neon or outer glow shadows
- No oversaturated accent colors
- No gradient text on any element
- No 3-equal-column card layouts for features
- No generic AI copywriting ("Seamless", "Elevate", "Unleash", "Next-Gen", "Supercharge")
- No fake round numbers or false precision percentages
- No horizontal overflow on mobile
- No `h-screen` — use `min-h-[100dvh]` or `h-full` on #root
- No absolute-positioned elements that stack over each other
- No circular loading spinners — use skeleton shimmer
- No placeholder names ("John Doe", "Acme Corp", "Your Company")
- No broken image links — use inline SVG or text symbols for icons

## 8. Design System Notes for Stitch Generation
When generating screens via Stitch MCP, include this block:

```
Dark developer tool interface. Cockpit-dense, clinical precision.

DESIGN SYSTEM (REQUIRED):
- Platform: Web, Desktop-first
- Palette: Canvas Black (#09090B) background, Surface Dark (#111113) panels,
  Electric Blue (#3B82F6) single accent, Charcoal Text (#FAFAFA) primary text,
  Muted Steel (#71717A) secondary text
- Font: Geist (UI), Geist Mono (code). Never Inter.
- Roundness: rounded-lg (8px) for inputs/buttons, rounded-xl (12px) for panels,
  rounded-2xl (16px) for chat bubbles
- Borders: 1px rgba(63,63,70,0.5) — whisper-thin structural lines
- No shadows on panels — use border for elevation
- No neon glows, no gradients, no pure black
```
