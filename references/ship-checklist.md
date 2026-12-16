# Ship Checklist — QA gates, README, demo script, deploy

## 1 · QA gate (Phase 8) — automated

Run the bundled script from the prototype project root (needs `npm i -D playwright && npx playwright install chromium`):

```bash
node <skill>/scripts/screenshots.mjs http://localhost:3000 --out qa
```

It captures 1440 / 1024 / 820 / 768 / 390 px screenshots and **FAILS** (non-zero exit) if it detects:

| Check | Why it matters |
|---|---|
| `console.error` on load | Signals broken code to anyone opening devtools |
| Horizontal overflow (`scrollWidth > clientWidth`) | "Scrolls sideways on phone" is an instant judge tell |
| Broken images (naturalWidth === 0) | Empty visuals read as unfinished |
| Placeholder copy: "lorem ipsum", "test user", "placeholder", "asdf", "TODO" | The #1 credibility killer |
| Missing `<title>` or empty `h1` | SEO basics + judges check tab titles |
| Blank page (all text < 40 chars) | White-screen bug |

Fix every FAIL → rerun → max 3 rounds. If **Taste Skill** is installed (see SKILL.md Phase 2), ask your agent to "run the taste skill finish gate" for the deeper 100-rule design checker.

**Debugging a FAIL — Playwright CLI (free, MIT, Microsoft):** `npm i -g @playwright/cli@latest && playwright-cli install --skills`, then drive the real browser to see what the screenshot script can only report:
```bash
playwright-cli open http://localhost:3000 --headed
playwright-cli snapshot                          # element refs (e21…) for click/fill
playwright-cli click e21 && playwright-cli screenshot --full-page --filename qa/debug.png
playwright-cli find "Get started"                # is the CTA actually in the DOM?
playwright-cli resize 390 844                    # reproduce the mobile overflow
playwright-cli set-reduced-motion reduce         # a11y contract check
playwright-cli route "**/api/**" --status=500    # force the fallback path
playwright-cli network-state-set offline         # prove the offline box ticks
```
The script is the gate; the CLI is the debugger — use both, replace neither.

## 2 · Manual QA (10 min, non-negotiable)

- [ ] Open a **fresh browser profile** (no cache, no session) → land on the golden path in one click
- [ ] Demo login / "Try an example" works from a clean session
- [ ] Test on **mobile data** (not venue Wi-Fi) — the live URL loads
- [ ] Every visible button does something (wire it or remove it)
- [ ] No empty states anywhere a judge can navigate
- [ ] `DEMO_MODE=true` flips all fragile calls to cached responses
- [ ] With network blocked (DevTools offline), the app still loads and shows the seeded demo
- [ ] Dark/light: whichever you chose is consistent; no white flash on navigation

## 3 · README template (copy-paste)

```markdown
# <Product> — <one-line description>

**Demo video:** <link (unlisted)> · **Live:** <url> · **Demo login:** demo@… / any-demo-password

## What it does
One paragraph, one named user, one outcome.

## Screenshots
3–4 images of the golden path (from `qa/` — pick the 1440px ones).

## How it works
- 3–5 bullets on the pipeline / architecture
- Architecture diagram (Excalidraw export, `public/architecture.png`)

## The hard part
One paragraph on the novel core — the thing judges will ask about.

## What's real vs. mocked
| Feature | Status |
|---|---|
| e.g. PDF parsing | Real |
| e.g. payments | Mocked (stub) |

## Built with (all free tiers)
Next.js · shadcn/ui · Tailwind · Supabase · Gemini free tier → Groq → OpenRouter (fallback chain) · GSAP · 21st.dev components · Taste Skill

## Credits (sourced components & assets)
- `<component>` by `<author>` — `<license/link>` (installed via 21st.dev registry)
- Photos: Unsplash — `<photographer>` (free license)
- Icons: Lucide (MIT) · Brand logos: Simple Icons (CC0)

## Run locally
cp .env.example .env.local   # keys listed inside
npm i && npm run dev
```

## 4 · The 90-second demo script (fill at H0, rehearse 3×)

```
0:00–0:20  PROBLEM   One person, one pain, one number. No market stats.
0:20–1:30  DEMO      Live golden path on seeded data. Narrate WHY at each beat.
1:30–1:45  TECH      One hard thing + why it was hard (point at the architecture shot).
1:45–2:00  NEXT      What's not built yet + the next step. Honesty reads as competence.
```

**Demo rules:** never live-code; tabs pre-opened in order; 3 pre-seeded scenarios to reset fast; backup video ready if Wi-Fi dies; ~30% problem / ~70% solution; rehearse with a hostile questioner.

## 5 · Q&A bank (answers prepared before the event ends)

| Question | Answer shape |
|---|---|
| "How is this different from ChatGPT?" | The workflow + data advantage, not the model |
| "Is the AI real or mocked?" | Show the pipeline file; point to the cached-vs-live table |
| "What did you build vs. AI tools?" | "Agents scaffolded the UI; the <core> logic is ours — walk me through it" |
| "What happens at 10k users?" | One credible sentence, no hand-waving |
| "What doesn't work?" | Answer from the mock table directly — builds trust |

## 6 · Deployment checklist

- [ ] Deployed at H1 (hello-world) and re-deployed on every merge to `main`
- [ ] Env vars set in the hosting dashboard (not just `.env.local`)
- [ ] `DEMO_MODE=true` set for the deployed demo URL
- [ ] Custom redirect/root path lands on the golden path
- [ ] Live URL tested from a logged-out browser + phone
- [ ] Repo public, README proofread, **no secrets committed**
- [ ] Submission form 100% complete → **screenshot the confirmation**
- [ ] Submitted **≥ 60 minutes** before the deadline
- [ ] Backup demo video: recorded twice, plays from a logged-out browser
