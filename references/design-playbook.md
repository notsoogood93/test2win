# Design Playbook — tokens, type, layout, motion, anti-slop

The rules in this file are what separate "AI-generated page" from "designed product". Apply them in Phases 3–5. When in doubt, do less, more precisely.

## 1 · Tokens (copy from assets/design-tokens.css)

- **One accent family** (pick from: teal-cyan, violet, amber, emerald, rose, blue). One. Not two.
- **Neutrals:** a single cool or warm gray ramp; dark-first surfaces (apps/dashboards) or light editorial (landing pages).
- **One radius system** (e.g., 12px cards / 8px inputs / 999px pills). Don't mix 4px and 24px cards.
- **One shadow level** (e.g., `0 1px 2px rgba(0,0,0,.08), 0 8px 24px -12px rgba(0,0,0,.35)`); hover lifts one tier.
- **Spacing scale** in 4s: 4/8/12/16/24/32/48/64/96. Sections breathe at 64–96px vertical padding on desktop, 48px on mobile.
- **No pure black (#000) backgrounds or pure white (#fff) text.** Use the token scale.
- **Contrast ≥ 4.5:1** for text; check muted text on dark surfaces.

## 2 · Type

- Max **2 families**: a UI sans (Inter / Geist / Manrope) + optional display accent (Fraunces / Instrument Serif / Clash Display via Fontshare).
- **Scale (desktop):** h1 clamp(2.4rem→4.2rem), h2 1.75–2.2rem, h3 1.15rem, body 15.5–17px, small 13px, mono labels 11–12px uppercase tracking-wide.
- Headlines: tight tracking (-0.02em), line-height 1.05–1.15. Body: 1.6.
- **One emphasis technique** — pick either weight contrast, serif italic words, or accent-colored span. Not all three.
- Numbers in KPIs: tabular-nums, large (2–3.5rem), with a tiny mono label above.

## 3 · Layout — beat the AI-slop patterns

**Banned defaults (the "generic AI page" tells):**
- Three equal cards in a row as the ONLY feature layout
- Hero = centered headline + sub + two buttons + stock gradient blob
- Emoji as icons · purple-on-dark gradient as the whole personality
- "Lorem ipsum", "Seamless. Powerful. Modern." copy · 6 feature cards where 3 would do
- Centered everything — no asymmetry, no editorial rhythm

**Do instead (pick 2 per page):**
- **Asymmetric hero:** 7/5 split — copy left, real product shot/mock right (build the mock in HTML, not a stock image).
- **Editorial section:** large serif headline + rule lines + generous whitespace.
- **Bento grid:** 2–3 hero cells + smaller cells; use Magic UI **Bento Grid** or CSS grid with `col-span`/`row-span`.
- **Marquee/logo strip** (Magic UI Marquee) for social proof.
- **Numbered steps** with mono indices (01/02/03) instead of icon cards.
- **One data-viz moment:** a big number or sparkline is more credible than 3 testimonial cards.
- **Overlap/collage:** image slightly overlapping a colored block (`-m-*` + z-index).
- Equal left/right page margins at every width; content edges align to the grid; nothing off-grid/sideways-scrolling (the QA gate enforces this).

## 4 · Copy rules (design is 50% words)

- H1 names the category AND the buyer/outcome: "Deadline tracker for second-year students", not "Unlock your potential".
- First screen carries **one hard fact** (faster by X, saves 40 min/day, works on any PDF).
- Every button = verb+object ("Analyse my PDF", "Book the 4pm slot").
- Empty/short: never invent company statistics; mark illustrative numbers as such.
- Real persona names in seeds: "Priya Nair", "Rohit Verma" — never "Test User 1".
- Error/loading states get personality: "Reading your document…" with elapsed ms in mono.
- Cut every sentence that doesn't help the visitor act.

## 5 · Motion contract (GSAP-free-tier rules)

**Allowed moments (max 2 per page):**
1. **Hero entrance (on mount):** stagger 4–6 elements — eyebrow → headline → sub → CTA → hero visual. Total ≤ 1.2s. `y: 16→0, opacity 0→1, ease power3.out, stagger .08`.
2. **One scroll moment:** e.g. `ScrollTrigger` with `scrub` parallax on the hero visual, or a pinned section that cross-fades 2–3 key states, or `Flip` on grid→detail.

**Micro-interactions (CSS only, no GSAP):** button press scale(.98), card hover lift `translateY(-2px)` + shadow tier, arrow nudge on link hover, focus-visible ring = accent color.

**Engineering:**
- `useGSAP` from `@gsap/react` in client components; register `ScrollTrigger` once.
- Animate transform/opacity only; never animate layout properties.
- `gsap.matchMedia()` — disable scroll triggers on mobile if they hurt scroll feel.
- `const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches` → skip timelines, render final state.
- Cleanup via `gsap.context`/`useGSAP` return; no leaked ScrollTriggers on route change.
- A 3D/scene component mounts ONLY after its container is visible, with a static image underneath (its `fallback` prop) and a timeout — if WebGL fails, the image stays.

**3D budget:** one scene total, hero only. If threeui FREE scene is used: extract its scene code, keep its license/credit comment, lazy-load it (`dynamic(() => import(...), { ssr: false })`).

## 6 · Component sourcing discipline

- Base = shadcn/ui. Showpieces = max 4, all from one registry (21st.dev or Magic UI or Aceternity).
- Every sourced component: read the source (10 lines at least), check it doesn't pull 20 deps, note author+license in README `Credits`.
- If a sourced component is slow/janky, delete it and build the 30-line version yourself.
- Never modify a registry component's core logic; wrap it.
- **Aceternity UI:** free `/components/<name>` pages only (registry JSON or copy-paste). `ui.aceternity.com/blocks/*` (hero sections, bento grids, backgrounds, shaders, logo clouds) are "all-access" = **PAID** — skip.
- **Animmaster Lib (animmasterlib.dev):** 300-component animated pack, **PAID only — no free tier** (PRO $4.99 / Premium $8, Google Drive delivery). Under the ₹0 rule it is a *look-book only*: study the preview, rebuild the effect with GSAP or a free component. Don't buy, don't pirate.
- **Borrow a real design language before inventing one:** **awesome-design-md** (github.com/VoltAgent/awesome-design-md, MIT) ships 134 `DESIGN.md` files extracted from real products (Anthropic, OpenAI, Linear, Airbnb, Apple…). `npx getdesign@latest add <brand>` or curl `design-md/<brand>/DESIGN.md` into the project root; then derive the token overrides from its palette/type scale/spacing. This kills the "default shadcn look" problem at the root. Recreate the design-system discipline; don't clone a brand's logos or copy its site.

## 7 · The 30-second self-review before the QA gate

Show the page to a teammate who doesn't know the project. Ask:
1. What does this do and for whom? (should be answerable in <5s)
2. Where do I click first? (one obvious CTA above the fold)
3. Does anything look AI-generated? (then check: 3-card grid? emoji? lorem? gradient blob?)
4. Is the best part visible without scrolling? (move it up)
5. Does it feel finished — no broken images, no "coming soon", no default shadcn look without tokens applied?
