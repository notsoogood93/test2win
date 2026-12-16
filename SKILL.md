---
name: prototype-forge
description: Builds demo-ready web prototypes (landing pages, app UIs, hackathon MVPs) using a 100% free toolchain — shadcn/ui + 21st.dev + Aceternity UI components, GSAP motion, threeui 3D references, awesome-design-md DESIGN.md design languages, free images/fonts/icons/APIs/LLM tiers, a seeded DEMO_MODE, and a browser QA gate (screenshots.mjs + Playwright CLI). Use when the user asks to build a prototype, MVP, demo, landing page, dashboard, portfolio, or says "make me a site/app/UI" — especially with zero budget or a 24-hour deadline.
---

# Prototype Forge

Turns a one-line idea into a deployed, demoable prototype using **only free resources** — no paid plans, no credit cards, no API bills. Built for hackathons and first-draft MVPs where the goal is a working golden path, not production software.

## Non-negotiables

1. **₹0 rule** — only free tiers, free registries, free APIs, free assets. If the only way to do something is paid, stub it and list it under "not built yet".
2. **Golden path only** — one named user, one workflow, one "wow". If it isn't on screen in the 90-second demo, it doesn't get built.
3. **Seeded, not empty** — every screen ships with realistic demo data (real names, numbers, photos). No empty states, no "Test User 1", no lorem ipsum, no onboarding walls.
4. **DEMO_MODE switch** — free LLM calls go through a provider fallback chain with cached answers behind `DEMO_MODE=true`. One rate-limited key must never kill the demo.
5. **Motion budget** — max 2 GSAP moments (1 hero entrance + 1 scroll/hover moment), max 1 WebGL scene (with a static image fallback). `prefers-reduced-motion` respected.
6. **Small diffs, verify after each** — build screen by screen; run the QA gate (Phase 8) before calling anything done.
7. **Honest mocks** — anything stubbed is listed in the README under "What's real vs. mocked".

## The pipeline — follow in order

### Phase 0 · Brief (2 min)
Extract from the user's request: **product type** (landing / AI tool / dashboard / marketplace / booking / portfolio), **one-sentence value prop**, **primary CTA**, **3–5 screens max**, **name of the demo persona**. If critical info is missing, pick sensible defaults and state them — do not stall.

### Phase 1 · Archetype & plan (5 min)
Read `references/component-recipes.md` → pick the matching archetype → copy its screen list and component picks. Write a one-page plan: screens, sections, components, motion moments, data seeds, free APIs used. Then build.

### Phase 2 · Bootstrap (10 min)
```bash
# Canonical stack — Next.js + Tailwind + shadcn/ui
npx create-next-app@latest app --ts --tailwind --app --eslint
cd app && npx shadcn@latest init
npm i gsap @gsap/react lucide-react
# Optional QA + design layer (both free)
npm i -D playwright && npx playwright install chromium
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```
Vite + React or SvelteKit are fine too — one repo, one deploy target, stay boring.

### Phase 3 · Design tokens (5 min)
Copy `assets/design-tokens.css` into `app/globals.css`. One sans font + optional display accent (Google Fonts / next/font). One accent color. Dark-first surface scale. Never more than 2 fonts.

**Optional but high-leverage — borrow a real design language first:** if the brief is "make it look like X-style product", drop a `DESIGN.md` into the project root from **awesome-design-md** (github.com/VoltAgent/awesome-design-md — 134 brands, MIT) — `npx getdesign@latest add anthropic` (or any brand: openai, linear, stripe…) — and derive the token overrides above from its palette + type scale. Building to a real design system is the single best anti-slop step. See catalog §11.

### Phase 4 · Source components — FREE registries

**shadcn/ui** is the base (`npx shadcn@latest add button card dialog ...`). Then cherry-pick 2–4 showpiece components from free registries:

```bash
# 21st.dev — the free, no-auth install path (public registry → shadcn CLI)
npx shadcn@latest add "https://21st.dev/r/<user>/<slug>"
# find slugs (metadata search is free):
npx @21st-dev/cli search "ai chat input"

# Aceternity UI — free components via registry URL (verified format)
npx shadcn@latest add https://ui.aceternity.com/registry/magnetic-button.json
# ⚠️ free /components only — ui.aceternity.com/blocks/* (hero sections, bentos, shaders) are PAID "all-access"

# Magic UI / React Bits / HextaUI — copy-paste or their shadcn registry URL
```
Rules: pick components that fit the archetype, not a shopping spree. Prefer components with no heavy deps. Read the component's source before shipping; note its origin/license. Never copy PRO/paid items from any site.

**Inspiration gallery (PAID — never buy under the ₹0 rule):** **animmasterlib.dev** has 300 animated components (scroll, mouse, WebGL shaders, page transitions, physics) with live video previews — treat it as a *look-book*: screenshot an effect, then rebuild it with GSAP or a free Aceternity/Magic UI component. PRO is $4.99 one-time, Premium $8 — no free tier exists. If the user insists on buying it, it's their call, not the skill's path (catalog §2).

### Phase 5 · Motion — GSAP is 100% free now
Read `references/design-playbook.md` §Motion. Pattern: one entrance timeline on mount (stagger headline + sub + CTA + hero visual), one ScrollTrigger moment mid-page; micro-interactions via CSS transitions. Use `@gsap/react`'s `useGSAP`, transform/opacity only, `ScrollTrigger.matchMedia`/`gsap.matchMedia()` for mobile, and a `prefers-reduced-motion` guard that skips all timelines.

**3D (optional, max one):** browse https://threeui.com — take **FREE-labelled** scenes only as ready heroes, or screenshot one as an *inspiration prompt* for your agent (never copy a PRO item). Simpler alternative: a shader/aurora component as CSS/Canvas background. Always render a static image underneath until WebGL is confirmed alive.

### Phase 6 · Assets — all free
Images, fonts, icons, illustrations, 3D, placeholders → `references/free-resource-catalog.md` §Assets. Defaults: **Lucide** icons, **Google Fonts** (Inter/Geist + one accent), **Unsplash/Pexels** photos or a generated hero image, **Picsum** for placeholder fills, **unDraw/Storyset** for illustrations. Download assets into the repo — never hotlink at demo time.

### Phase 7 · Data & AI — free only
- Seed data lives in `lib/seed-data.ts` + Supabase (free tier) or a local JSON. Persona: realistic name, avatar, history.
- AI features: copy `assets/ai-fallback.ts` → `lib/ai.ts` **and** `assets/seed-cache.json` → `lib/seed-cache.json` (it imports the cache — fill it with your best precomputed answers). Order: **Gemini free tier → Groq → OpenRouter free models → cached demo answer**. Keys via `.env.local`; `.env.example` lists every variable.
- Other free data APIs (Open-Meteo weather, REST Countries, Open Library, Hacker News, CoinGecko, World Bank…) → catalog §Data & APIs. Pick ones with **no key required** first.
- Any slow/fragile call gets a precomputed high-quality result stored under `cacheKey` for `DEMO_MODE=true`.
- If free quotas are a concern, read `references/free-resource-catalog.md` §AI model tiers for current limits and the token-stretching habits.

### Phase 8 · QA gate — run before saying "done"
```bash
node scripts/screenshots.mjs http://localhost:3000 --out qa
```
It captures **1440 / 1024 / 820 / 768 / 390 px** screenshots and fails on: horizontal overflow, broken images, placeholder/lorem/"test user" copy, console errors. Fix every FAIL, rerun, max 3 rounds. If **Taste Skill** is installed, trigger it for the deeper 100-rule design checker (equal edges, section heights, contrast, shader fallbacks). Then manually verify: fresh browser, mobile-data, all CTAs clickable, demo login works from a clean session.

**When a check fails and you need to see why — drive the browser with Playwright CLI** (github.com/microsoft/playwright-cli, MIT, free; `npm i -g @playwright/cli@latest` then `playwright-cli install --skills`):
```bash
playwright-cli open http://localhost:3000 --headed
playwright-cli snapshot                 # returns element refs (e21, e35…)
playwright-cli click e21                # walk the golden path yourself
playwright-cli screenshot --full-page --filename qa/debug-home.png
playwright-cli set-reduced-motion reduce    # verify the a11y contract
playwright-cli route "**/api/**" --status=500   # prove the DEMO_MODE fallback
playwright-cli network-state-set offline    # prove the app survives offline
```
`scripts/screenshots.mjs` is the deterministic gate; Playwright CLI is the interactive debugger when the gate goes red (and installs itself into your agent as a skill — very token-efficient). Details → catalog §11.

### Phase 9 · Ship
Deploy (Vercel / Cloudflare Pages, hour 1 and every merge after). Write README + 90-second demo script + "real vs mocked" list using the templates in `references/ship-checklist.md`. Record the backup demo video twice.

## Time budget (24h hackathon)
| Hours | Focus |
|---|---|
| H0–1 | Brief, archetype plan, bootstrap, hello-world deployed |
| H1–3 | Walking skeleton: all screens routed, seeded data, ugly but clickable end-to-end |
| H3–10 | Golden path with real content; AI wiring + DEMO_MODE; motion layer |
| H10 | **Checkpoint:** "If we stopped now, is it demoable?" Cut scope until yes |
| H10–18 | Polish the wow moment + reliability; QA gate ×3 |
| H18 | **Feature freeze.** Only bug fixes after this |
| H18–21 | Backup video, README, deploy check, submission form |
| H21–24 | Three timed rehearsals → submit 60 min early |

## What NOT to do
- No auth walls, settings pages, admin panels, or multi-step onboarding — judges must land on the golden path in one click.
- No more than 2 fonts, 3 accent colors, or 3 equal card grids as the default layout (generic AI-slop pattern — see design-playbook anti-patterns).
- No new dependencies without a one-line justification; no second database, queue, or framework.
- No WebGL/shader without an image fallback; no animation sequences longer than ~1.2s on entry.
- No debugging anything longer than ~20 minutes — roll back and re-prompt.
- No paid anything. No copying PRO/paid assets from threeui, Aceternity `blocks/*`, animmasterlib (PAID-only), or any registry.
- No claiming mocks are real. The "What's real vs. mocked" list is mandatory.

## Reference map
| File | Read when |
|---|---|
| `references/component-recipes.md` | Phase 1 — archetype → screens, verified components, motion, seeds |
| `references/free-resource-catalog.md` | Phases 4/6/7 — every free site, command, API and current limits |
| `references/design-playbook.md` | Phases 3/5 — tokens, type, layout, motion rules, anti-slop list |
| `references/ship-checklist.md` | Phases 8/9 — QA gates, README template, demo script, deploy |
| `assets/design-tokens.css` | Phase 3 — copy into globals.css |
| `assets/ai-fallback.ts` | Phase 7 — copy into lib/ai.ts |
| `assets/seed-cache.json` | Phase 7 — precomputed demo answers for DEMO_MODE (companion to ai-fallback.ts) |
| `scripts/screenshots.mjs` | Phase 8 — multi-width QA screenshots + hard-fail checks |
