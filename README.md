# Prototype Forge

An **Agent Skill** that turns a one-line idea into a demo-ready prototype using only free resources (₹0) — for Claude Code, Codex, Cursor, OpenCode and Antigravity.

`SKILL.md` is the pipeline the agent follows. Everything else is reference material it pulls in on demand.

## Contents

```
prototype-forge/
├─ SKILL.md                        ← the 10-phase pipeline (the agent reads this)
├─ references/
│  ├─ component-recipes.md         ← 7 archetypes → screens, components, motion, seeds
│  ├─ free-resource-catalog.md     ← 100+ free resources, commands, Dec 2026 limits
│  ├─ design-playbook.md           ← tokens, type, anti-AI-slop rules, motion contract
│  └─ ship-checklist.md            ← QA gates, README template, 90s demo script, deploy
├─ assets/
│  ├─ design-tokens.css            ← copy into globals.css (dark-first, Tailwind v4 bridge)
│  ├─ ai-fallback.ts               ← copy to lib/ai.ts (Gemini → Groq → OpenRouter → cache, DEMO_MODE)
│  └─ seed-cache.json              ← precomputed demo answers for DEMO_MODE (companion to ai-fallback.ts)
└─ scripts/
   └─ screenshots.mjs              ← Phase 8 QA gate: 5-width Playwright screenshots, hard-fails
```

## The pipeline (10 phases, 24h budget)

Brief (2m) → Archetype plan (5m) → Bootstrap (10m) → Design tokens (5m) → Free component sourcing → GSAP motion → Free assets → Free data & AI → **QA gate (mandatory)** → Ship

**Hard rules (₹0 · golden path · seeded not empty · DEMO_MODE · motion budget · honest mocks · screenshot proof).**

## Sources in the skill

| Source | Role |
|---|---|
| **gsap.com** | Motion engine — 100% free incl. all plugins. Contract: hero entrance + 1 scroll moment, reduced-motion guard. |
| **21st.dev** | Free shadcn registry: `npx shadcn@latest add "https://21st.dev/r/<author>/<slug>"` — no auth. |
| **Aceternity UI** (ui.aceternity.com) | Free animated components via `npx shadcn@latest add https://ui.aceternity.com/registry/<name>.json`. ⚠️ free `/components` only — `/blocks/*` are paid all-access. |
| **tasteskill.dev** | Optional deeper browser design checker in Phase 8 (free, MIT). |
| **threeui.com** | FREE-labelled 3D scenes only, or inspiration prompts. One WebGL scene max, static fallback. |
| **animmasterlib.dev** | **PAID only (no free tier)** — look-book/inspiration gallery only under the ₹0 rule. Never buy; rebuild effects with GSAP. |
| **awesome-design-md** (github.com/VoltAgent/awesome-design-md) | 134 brand `DESIGN.md` files (MIT). Phase 3: `npx getdesign@latest add <brand>` → derive tokens from a real design language. |
| **Playwright CLI** (github.com/microsoft/playwright-cli) | Free agent-driven browser automation (`npm i -g @playwright/cli@latest` → `playwright-cli install --skills`). Phase 8 interactive debugging alongside `screenshots.mjs`. |

Full details, commands and caveats → `references/free-resource-catalog.md` §11.

## Install

**Option A — skills CLI:**
```bash
npx skills add ./prototype-forge --skill "prototype-forge"
```

**Option B — drop the folder in manually:**

| Agent | Folder |
|---|---|
| Claude Code | `~/.claude/skills/prototype-forge/` |
| Codex | `~/.codex/skills/prototype-forge/` |
| Cursor / OpenCode / Antigravity | your agent's skills directory (same `SKILL.md` layout) |

## Usage

Then just describe what you want:
> "Build a landing page for my coffee subscription, dark theme, subscribe CTA."
> "Use prototype-forge to build a dashboard demo for a fitness tracker."
> "Build a quiz app prototype for my hackathon."

## Requirements

- Node.js 20+ — Phase 8 QA gate: `npm i -D playwright && npx playwright install chromium` in the target project.
- Optional: `npm i -g @playwright/cli@latest` for the interactive browser debugger.
- No API keys required anywhere — every integration has a seeded fallback (`DEMO_MODE`).

## License

MIT
