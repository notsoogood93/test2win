# Free Resource Catalog — the ₪0 prototype stack (checked Dec 2026)

Everything here has a genuinely free path. Free tiers change — re-check in each console the week of your event. Never enter a card where the free tier doesn't need one.

---

## 1 · Components & UI code

| Resource | What you get for free | How to use |
|---|---|---|
| **shadcn/ui** (ui.shadcn.com) | The base library — copied into your repo, fully yours | `npx shadcn@latest init` then `npx shadcn@latest add button card dialog table tabs ...` |
| **21st.dev** | 12K community components, 1.1K themes. Public registry installs are **free, no auth** | `npx shadcn@latest add "https://21st.dev/r/<user>/<slug>"` · search: `npx @21st-dev/cli search "<query>"` (metadata free; avoid CLI `get`/MCP code pulls — metered) |
| **Magic UI** (magicui.design) | 150+ animated components for shadcn (bento grids, marquees, animated lists) | Follow magicui.design/docs — shadcn CLI registry add or copy-paste |
| **Aceternity UI** (ui.aceternity.com) | 100+ free animated React components (hero parallax, macbook scroll, liquid glass, magnetic button, 3D card, ghost text…) — free tier only, no account needed | Verified: `npx shadcn@latest add https://ui.aceternity.com/registry/<name>.json` (e.g. `magnetic-button` → 200 OK, deps: `motion`) or copy-paste from `ui.aceternity.com/components/<name>`. **⚠️ `ui.aceternity.com/blocks/*` (hero sections, bento grids, backgrounds, shaders, logo clouds…) are "Included with all-access" = PAID — skip blocks, use free components only** |
| **React Bits** (reactbits.dev) | Animated text, backgrounds, cursor effects | Copy-paste or per-site install snippet |
| **HextaUI** (hextaui.com) | Trendy shadcn-style blocks | shadcn CLI registry per site docs |
| **OriginUI** (originui.com) | Clean shadcn-style form/input/table variants | Copy-paste |
| **Lucide** (lucide.dev) | The icon set (also icons inside shadcn) | `npm i lucide-react` |
| **Heroicons / Phosphor / Tabler Icons / Iconify** | More free icon sets; Iconify = one API for 200K+ icons | `npm i @phosphor-icons/react` · iconify.design |
| **Simple Icons** (simpleicons.org) | Brand logos (for "logo clouds", toolboxes) as SVG | `npm i simple-icons` or copy SVG |
| **DaisyUI / Flowbite / Park UI** | Alternative free Tailwind component kits | only if the team already knows them |

**Rule:** base from shadcn/ui, then 2–4 showpieces from ONE other registry. Note every copy in README Credits.

## 2 · Motion & animation

| Resource | Free? | Use |
|---|---|---|
| **GSAP** (gsap.com) | ✅ 100% free since Webflow backing — ALL plugins (ScrollTrigger, SplitText, Flip, Draggable, ScrollSmoother…) | `npm i gsap @gsap/react` · demos: codepen.io/collection/mreqar |
| **Animmaster Lib** (animmasterlib.dev) | ❌ **PAID ONLY — no free tier, not a free path.** ₹0 rule says: don't buy; use as **inspiration gallery only** | 300 animated components (scroll, hover, mouse, WebGL shaders, page transitions…) with live video previews — 60% HTML/CSS/JS, 30% React, 10% Next.js. PRO $4.99 / Premium $8 one-time (Google Drive drop, commercial use OK). Browse the previews for ideas, then rebuild the effect with GSAP/Aceternity, or use **Skiper UI** (`npx shadcn add @skiper-ui/skiper40` — free tier) / **Vengeance UI** (vengenceui.com — free components) for a similar look at ₹0 |
| **Motion** (motion.dev, ex-Framer Motion) | ✅ MIT | React micro-interactions; pair or replace GSAP |
| **AutoAnimate** (auto-animate.formkit.com) | ✅ MIT | Zero-config list/state transitions — `npm i @formkit/auto-animate` |
| **LottieFiles** | Free tier: thousands of free Lottie JSONs | lottiefiles.com → `lottie-react` player |
| **Rive** | Free tier for runtime .riv files | rive.app community files |
| **Anime.js** | ✅ Free | Lightweight alternatives to GSAP for simple tweens |

**Budget:** hero entrance + one scroll/hover moment. That's the whole show.

## 3 · 3D, shaders & backgrounds

| Resource | Free path | Notes |
|---|---|---|
| **threeui.com** | **FREE-labelled items only** (landing pages, heroes, Three.js scenes, shaders, buttons, backgrounds) | Or screenshot a PRO item as an *inspiration prompt* for your agent — never copy it |
| **Spline** (spline.design) | Free tier: create + export web scenes | Community scenes free with attribution |
| **Poly Pizza** (poly.pizza) | Free low-poly 3D models | CC0/CC-BY checked per model |
| **Kenney** (kenney.nl) | CC0 game/3D assets | Free for anything |
| **Sketchfab** | CC-licensed models (filter by license) | Attach license note |
| **three.js + @react-three/fiber + drei** | ✅ Open source | `npm i three @react-three/fiber @react-three/drei` — only if 3D is the point |
| **Shaders in 21st.dev** | 736 shader components, free registry installs | e.g. search "shader" · "aurora background" |
| **Haikei** (app.haikei.app) | Free SVG background/wave/blob generators | Export SVG, drop in `public/` |

**Rule:** one WebGL moment max, always with a static fallback image (`DEMO_MODE`-safe).

## 4 · Images, illustrations, fonts

| Resource | Free path | Use |
|---|---|---|
| **Unsplash / Pexels / Pixabay** | Free licenses (check per-photo) | Real photos — download into `public/`, don't hotlink |
| **Pollinations.ai** | ✅ Free, keyless image-generation API (`https://image.pollinations.ai/prompt/<prompt>`) | Generate hero art at build time, save the PNG into the repo — never call it live in the demo |
| **Hugging Face Inference / Spaces** | Free monthly credits + free CPU Spaces | Occasional generation, or host a mini model demo |
| **Kaggle T4 x2** | 30 GPU-h/week free | Batch FLUX/SDXL generations, embeddings, fine-tunes (see §8) |
| **unDraw** (undraw.co) | Free SVG illustrations, recolor to your accent | About/how-it-works sections |
| **Storyset** (storyset.com) | Free illustrations w/ attribution | same |
| **Google Fonts / Fontshare / Fontsource** | ✅ Free | 1 sans + 1 optional display accent. Fontshare has great free display faces |
| **Haikei / Coolors / Realtime Colors** | Free design utilities | Palette + background SVGs |
| **ui.aceternity, magicui demos in browser** | — | Look at live components before choosing |

## 5 · AI model tiers for the prototype's brain (Dec 2026 limits)

| Provider | Free tier | Notes |
|---|---|---|
| **Google Gemini API** (AI Studio) | Free tier on Gemini 4 Hydrogen / 3.8 Flash / Flash-Lite etc.; no card | Limits per project in AI Studio. Free tier data may be used to improve products |
| **Groq** | ~30 req/min, 1,000 req/day, 200K tokens/day on gpt-oss-120b / 20b / qwen3.8-27b; **Whisper** STT 2,000 req/day | OpenAI-compatible — fastest option for live demo moments |
| **OpenRouter `:free` models** | 20 req/min; 50 req/day (→ **1,000/day after one-time $10 purchase**) | Failed attempts count toward the cap — retry carefully |
| **Mistral** | Free tier (limits in console) | Good fallback |
| **Cloudflare Workers AI** | 10,000 Neurons/day | Runs at the edge |
| **Z.ai GLM Flash** (bigmodel.cn / z.ai) | Free flash models | Cheap backup |
| **NVIDIA NIM API** | Free prototyped access via NVIDIA Developer Program | Occasional use |
| **Ollama local** | Unlimited (your RAM) | gpt-oss-20b / Qwen3-Coder — offline demo fallback |

**Wiring:** `assets/ai-fallback.ts` implements Gemini → Groq → OpenRouter → cached answer. Keys in `.env.local`. `DEMO_MODE=true` returns cached high-quality results so rate limits can't kill the stage demo.

## 6 · Backend, database, hosting (free tiers)

| Resource | Free tier | Use |
|---|---|---|
| **Supabase** | 2 free projects, Postgres + Auth + Storage + Realtime + pgvector | DB/auth/storage in one dashboard |
| **Firebase Spark** | Firestore/Auth/Hosting free quotas | If team knows Firebase |
| **PocketBase** | Single open-source binary, SQLite | Instant local backend, no signup |
| **Neon** | Free serverless Postgres | If you only need Postgres |
| **Turso** | Free libSQL (SQLite) | Edge DB |
| **Upstash** | Free Redis + Vector | Cache, rate limiting |
| **Vercel Hobby** | Free deploys, preview URLs | Deploy the app at H1 |
| **Netlify / Cloudflare Pages** | Free static + functions | Alternatives |
| **Render / Railway (trial)** | Free web services (spin-down) | Python workers |
| **Cloudflare Workers / D1 / R2** | Generous free quotas | Edge functions, file storage |
| **GitHub Codespaces** | Free monthly core-hours for personal accounts | Backup dev machine |
| **Formspree** | Free tier forms | Waitlist/contact without backend |

## 7 · Free data & APIs (no key needed — perfect for demo seeds)

| API | What |
|---|---|
| **Open-Meteo** | Weather forecasts, no key |
| **REST Countries** | Country data (flags, currencies, populations) |
| **Open Library** | Books metadata, covers |
| **Hacker News (Firebase)** | Top stories — instant "live data" demo feed |
| **CoinGecko** | Crypto prices (demo/public tier) |
| **Frankfurter** | FX rates, no key |
| **World Bank Open Data** | Development indicators |
| **Wikipedia / Wikimedia API** | Summaries, images |
| **DummyJSON / JSONPlaceholder / ReqRes** | Fake products/users/posts for UI seeding |
| **public-apis/public-apis** (GitHub) | The master list — search by category |
| **data.gov.in** | India open datasets |
| **Hugging Face Datasets / Kaggle Datasets** | Real datasets for ML-flavored demos |

**Demo rule:** if the demo depends on a live API, cache a snapshot in the repo and serve that when the network fails.

## 8 · Free compute for heavy side-jobs

| Resource | Free | Notes |
|---|---|---|
| **Kaggle Notebooks** | T4 x2 GPU, ~30 h/week, 12 h sessions; TPU pool ~20 h/week | Phone verification; use **Save & Run All** batch runs; never leave interactive sessions idle (quota burns while open) |
| **Google Colab** | Free T4 sessions (variable) | Same idea; session disconnects are normal |
| **Hugging Face Spaces** | Free CPU Spaces | Host small model demos |
| **Modal / Lightning** | Small monthly free credits | Serverless GPU bursts |

## 9 · Design utilities & references (free)

| Resource | Use |
|---|---|
| **Excalidraw** (excalidraw.com) | Architecture diagram for README in 10 min |
| **tldraw / diagrams.net** | Other free diagramming |
| **Realtime Colors** (realtimecolors.com) | Preview palette on a real layout before committing |
| **Coolors** | Palette generator |
| **Squoosh / TinyPNG** | Compress images before committing |
| **Ray.so / Carbon** | Pretty code screenshots for README |
| **Playwright** | Free screenshots + QA (see `scripts/screenshots.mjs`) |
| **Playwright CLI** (github.com/microsoft/playwright-cli) | ✅ MIT, Microsoft. Agent-friendly browser automation: `npm i -g @playwright/cli@latest` → `playwright-cli install --skills`. The agent drives a real browser in Phase 8 to click the golden path, capture screenshots, snapshot the DOM, mock/abort network (`route`), emulate reduced-motion/dark (`set-reduced-motion`, `set-color-scheme`) — token-efficient for coding agents. See §11 |
| **awesome-design-md** (github.com/VoltAgent/awesome-design-md) | ✅ MIT, 134 brand DESIGN.md files (Anthropic, OpenAI, Linear, Airbnb, Apple…). Drop one in the project root at Phase 3 so the agent builds to a real design language instead of defaulting to shadcn slop: `npx getdesign@latest add anthropic` or curl the raw `design-md/<brand>/DESIGN.md`. See §11 |
| **Loom (free tier) / OBS** | Record the 2-min backup demo video |
| **ffmpeg** | Trim/compress the video |
| **Land-book / Godly / Awwwards / Dribbble / Lapa Ninja** | Free inspiration — steal structure, not pixels |
| **Taste Skill** (tasteskill.dev) | Free MIT agent skill: design system + 100-rule browser checker + finish gate |

## 10 · Honorable mentions worth knowing

- **TasteCode** (tastecode.dev) — free open-source desktop design agent (beta), from the Taste Skill author.
- **Vercel AI Elements** (ai-sdk elements) — free shadcn-based chat/streaming primitives: `npx ai-elements@latest`.
- **Tremor** — dashboard/chart components (free tier + Tremor Raw copy-paste).
- **Recharts** — MIT charting for React.
- **Stitches/Radix primitives** — already inside shadcn.
- **Payload CMS / Sanity free tier** — only if a CMS is genuinely part of the demo.
- **Bit → skip; Storybook → skip.** Not needed in 24h.

## 11 · Agent tooling — DESIGN.md + Playwright CLI (both free, MIT)

### awesome-design-md → DESIGN.md (Phase 3, before tokens)
- Repo: **github.com/VoltAgent/awesome-design-md** (MIT, ~141K stars). 134 `DESIGN.md` files extracted from real products: Anthropic, OpenAI, Claude, Linear, Airbnb, Apple, Vercel, Notion, Stripe, Perplexity…
- What it is: a plain-text design-system doc (palette with hex + usage, type scale, component specs, spacing rules) that AI agents read best. `AGENTS.md` tells the agent how to build; `DESIGN.md` tells it how the UI should look.
- **Install (verified Dec 2026):**
  ```bash
  # official CLI (v0.6.x) — run in the project root
  npx getdesign@latest add anthropic
  # or grab the raw file
  curl -O https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/anthropic/DESIGN.md
  ```
- Browse the collection at https://getdesign.md (or the repo README) — it works with Claude, ChatGPT/Codex, Cursor, Gemini, VS Code, Windsurf, opencode.
- **Use it in Prototype Forge:** pick ONE brand whose design language fits the brief → drop `DESIGN.md` in the project root → in Phase 3, **derive your `design-tokens.css` overrides from it** (accent, neutrals, type scale, radius). This is the single best anti-slop step: you build to a real design language instead of improvising.
- ⚠️ Brand design languages are for *inspiration/recreation of the design system*, not for cloning a brand's site. Strip logos/names; keep the typography-and-colour discipline.

### Microsoft Playwright CLI → agent-driven browser QA (Phase 8)
- Repo: **github.com/microsoft/playwright-cli** (MIT, Microsoft). Package `@playwright/cli` (v0.1.x). Needs Node 20+.
- Why: coding agents prefer CLI + skills over MCP (token-efficient; no giant schema in context). You can drive a live browser from the terminal mid-build.
- **Install:**
  ```bash
  npm install -g @playwright/cli@latest
  playwright-cli --help
  playwright-cli install --skills                 # installs into .claude/skills (default)
  playwright-cli install --skills=agents          # other agents → .agents/skills
  playwright-cli install --skills --global        # into home dir
  ```
- **Core loop the agent runs (one line each):**
  ```bash
  playwright-cli open http://localhost:3000 --headed
  playwright-cli snapshot                 # returns refs (e21, e35…) to click/type
  playwright-cli click e21
  playwright-cli fill e12 "hello" --submit
  playwright-cli screenshot --full-page --filename qa/home.png
  playwright-cli find "Continue"          # search the DOM snapshot by text
  playwright-cli eval "document.title"
  ```
- **Underused superpowers for QA:**
  - `playwright-cli route "**/api/**" --status=500` / `--abort` → test the failure path; `network-state-set offline` → verify the demo survives offline (matches the manual-QA checklist).
  - `playwright-cli set-reduced-motion reduce` / `set-color-scheme dark` → verify the a11y contract.
  - `playwright-cli resize 390 844` → quick mobile spot-check between full screenshot runs.
  - Sessions: `-s=<name>` per project; `playwright-cli show` opens a live dashboard of all running sessions (watch what the agent is doing, or take over).
  - `state-save` / `state-load` → persist cookies/localStorage for a logged-in demo flow.
- **Division of labour:** `scripts/screenshots.mjs` (bundled, deterministic — 5 widths, hard-fail checks) is the *gate*; Playwright CLI is the *interactive debugging tool* when the gate fails — click the flow, screenshot the exact element, inspect what broke. Don't replace one with the other.
- Headless by default (`--headed` to watch). Requires `playwright-cli install --skills` (or just point the agent at `playwright-cli --help`).
