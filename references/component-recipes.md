# Component Recipes — Archetype → Screens, Components, Motion

Pick ONE archetype matching the brief. Each recipe is a full shopping list: max 5 screens, 2–4 sourced components, 1–2 motion moments, seed data, free APIs. Cap the build at what's listed.

---

## 1 · AI Tool / Copilot (chat-first app)

**Screens:** (1) Landing hero with live demo input · (2) The App — single-screen workspace, pre-filled demo prompt, streaming result with citations/cards · (3) one Result detail/saved view · (4) About/how-it-works (skip if time-poor)

**Components (copy-paste or registry):**
- AI chat input: search `npx @21st-dev/cli search "ai chat input prompt"` — e.g. 21st.dev AI-chat category (539 items: `https://21st.dev/community/components/s/ai-chat`) → install chosen one: `npx shadcn@latest add "https://21st.dev/r/<user>/<slug>"`
- Streaming text: Vercel AI Elements (`npx ai-elements@latest` — free, built on shadcn) or hand-rolled `ReadableStream` + shadcn `ScrollArea`
- Aurora/shader background for hero: 21st search "aurora background" (e.g. `manuarora700/aurora-background` — verify slug via search first)
- Stat/answer cards: shadcn `Card` + `Badge`

**Motion:** GSAP SplitText hero headline entrance; typing/stream animation is the second moment — nothing else.

**Seeds:** 3 ready prompts that demo well ("Try an example" chips), one precomputed high-quality result cached in `lib/seed-data.ts`.

**Free AI wiring:** `assets/ai-fallback.ts` — Gemini → Groq → OpenRouter → static seed answer. Streaming from Gemini/Groq via OpenAI-compatible endpoints.

---

## 2 · Dashboard / Analytics

**Screens:** (1) Overview with 4 KPI cards + 1 main chart + recent activity table · (2) Detail view (one record) · (3) optional secondary tab. No settings, no empty states.

**Components:** shadcn `Table`, `Tabs`, `Progress`; **Recharts** or **Tremor** (Tremor free tier / Tremor Raw copy-paste); sparkline mini-cards (21st search "stat card"); sidebar from 21st search "sidebar".

**Motion:** count-up numbers on mount (GSAP or CSS), chart draw-in. No scroll triggers.

**Seeds:** 20–50 realistic rows (names, dates, amounts), KPI deltas that tell a story ("+18% vs last week"). Real JSON from a free API if it fits (CoinGecko prices, World Bank indicators).

---

## 3 · Landing page / Waitlist (product site)

**Screens:** single long page: hero → social proof (logos) → features (3, not 6) → how it works → one honest testimonial → CTA + waitlist form → footer.

**Components:** hero per `design-tokens.css`; one shader/background from 21st ("shader" 736 items / "background" 595); logo cloud (21st `logo-cloud-2` style); shadcn `Input` + `Button` for waitlist; footer from 21st search "footer".

**Motion:** GSAP hero entrance; one ScrollTrigger pinned/parallax section. Optional: ONE threeui FREE scene as hero backdrop, with static fallback image (`threeui.com` → filter FREE items only, or screenshot as inspiration prompt).

**Seeds:** logo strip from **Simple Icons** (free SVG brand icons), real metric callouts ("2,300 downloads — invented? mark it" — better: use only verifiable or clearly illustrative numbers), 1 named persona testimonial (mark as illustrative).

**Free form backend:** store waitlist in Supabase free tier, or Formspree free tier / Cloudflare Pages Functions.

---

## 4 · Marketplace / Directory

**Screens:** (1) Browse grid with filters (pre-filled, pre-filtered to a great set) · (2) Item detail · (3) optional shortlist/saved.

**Components:** shadcn `Card`, `Badge`, `Select`; filter toolbar pattern from 21st search "filter"; image grid with hover reveal.

**Motion:** staggered card entrance on first paint only (0.4s max); hover lift via CSS.

**Seeds:** 12 items with photos (Unsplash/Pexels), real-looking titles, prices, ratings. "Fill with example data" button included.

---

## 5 · Booking / Scheduler

**Screens:** (1) Service/offer → (2) slot picker → (3) confirmation. All pre-filled; demo persona already at step 2 by default.

**Components:** shadcn `Calendar`, `RadioGroup`, `Dialog`; time-slot chips (21st search "booking").

**Motion:** confirmation success micro-animation (GSAP scale+fade, 0.6s). That's it.

**Seeds:** next 7 days of slots, one pre-booked example, timezone label.

---

## 6 · Portfolio / Project showcase

**Screens:** single page: name + role hero → selected work (3 projects, big visuals) → one case study block → contact. For a developer: a "toolbox" strip with Simple Icons brand logos.

**Components:** 21st hero + gallery (search "gallery" 376 items / "scroll animation"); GSAP Flip for a grid→detail transition if ambitious.

**Motion:** hero entrance + project hover reveals. Use real screenshots of your own projects (Playwright script can capture them).

---

## 7 · Data/ML visualizer (notebook-adjacent)

**Screens:** (1) Input/upload or preloaded dataset → (2) live results panel (chart + table + confidence) → (3) "how it works" diagram strip.

**Components:** shadcn `Table`, Recharts bars/lines; upload dropzone (21st search "upload"); Excalidraw export (free) for the how-it-works diagram image.

**Seeds:** one bundled sample CSV → guaranteed demo; upload is optional path.

**Free compute:** if GPU needed, run offline on Kaggle T4 (batch), store outputs as JSON in repo; the demo itself runs on cached results. See free-resource-catalog §Compute.

---

## Cross-archetype sourcing cheatsheet

| Need | Search this way |
|---|---|
| 21st.dev component | `npx @21st-dev/cli search "<query>"` (free) → `npx shadcn@latest add "https://21st.dev/r/<user>/<slug>"` |
| Magic UI | `https://magicui.design/docs/components/<name>` — copy or npx shadcn registry |
| Aceternity | `https://ui.aceternity.com/components/<name>` — `npx shadcn@latest add https://ui.aceternity.com/registry/<name>.json` (verified: `magnetic-button` → deps `motion`) · **free `/components` only — `/blocks/*` are PAID all-access** |
| React Bits (animated text, backgrounds) | `https://reactbits.dev` — copy-paste/npm `@appletosolutions/reactbits` |
| HextaUI | `https://hextaui.com/components` — shadcn CLI registry |
| GSAP pattern | search "gsap scrolltrigger splittext example" + `gsap.com/docs`, codepen collection mreqar |
| 3D hero | `https://threeui.com` FREE items only, or shader from 21st search "shader" |
| Animation inspiration (look-book) | `https://animmasterlib.dev` — 300 animated components w/ live previews. **PAID, no free tier — screenshot an effect, rebuild it with GSAP/Aceternity; never buy** |
| A whole design language | `npx getdesign@latest add <brand>` or `curl -O https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/<brand>/DESIGN.md` → drop DESIGN.md in project root (awesome-design-md, MIT, 134 brands) |

**Rule:** every sourced component must be listed in the final README's *Credits* section (name + author + license where stated).
