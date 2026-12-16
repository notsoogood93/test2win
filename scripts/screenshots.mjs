#!/usr/bin/env node
/**
 * Prototype Forge — QA gate: multi-width screenshots + hard-fail checks
 *
 * Usage:
 *   node scripts/screenshots.mjs http://localhost:3000 --out qa
 *   node scripts/screenshots.mjs http://localhost:3000 --out qa --routes / /dashboard /app
 *
 * Requires (in the prototype project):
 *   npm i -D playwright && npx playwright install chromium
 *
 * Captures 1440 / 1024 / 820 / 768 / 390 px screenshots of each route and
 * runs hard-fail checks per route:
 *   - console.error / pageerror on load
 *   - horizontal overflow (scrollWidth > clientWidth + 1)
 *   - broken images (completed but naturalWidth === 0)
 *   - placeholder copy ("lorem ipsum", "test user", "placeholder", "asdf", "TODO")
 *   - missing <title> or empty <h1>
 *   - blank page (visible text < 40 chars)
 *
 * Exits non-zero if any FAIL. Fix → rerun (max 3 rounds).
 */

import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const WIDTHS = [1440, 1024, 820, 768, 390];
const VIEWPORT_H = { 1440: 900, 1024: 768, 820: 1180, 768: 1024, 390: 844 };
const BROWSER_QA = process.env.BROWSER_QA === "en"; // set BROWSER_QA=en for English placeholder check

const PLACEHOLDER_PATTERNS = [
  /lorem\s+ipsum/i,
  /\btest\s+user\b/i,
  /\bplaceholder\b/i,
  /\basdf\b/i,
  /\bTODO\b/,
  /\bchange\s*this\s*text\b/i,
  /\bcoming\s+soon\b/i, // usually a stub — flag for review
];

function parseArgs(argv) {
  const args = { base: null, out: "qa", routes: ["/"] };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--out") args.out = argv[++i];
    else if (a === "--routes") {
      args.routes = [];
      while (argv[i + 1] && !argv[i + 1].startsWith("--")) args.routes.push(argv[++i]);
    } else if (!a.startsWith("--") && !args.base) args.base = a;
  }
  if (!args.base) {
    console.error("Usage: node screenshots.mjs <base-url> [--out qa] [--routes / /app ...]");
    process.exit(2);
  }
  args.base = args.base.replace(/\/$/, "");
  return args;
}

async function checkRoute(page, url) {
  const fails = [];

  // Collect console + page errors during load and a short settle window.
  const consoleErrors = [];
  const onConsole = (msg) => { if (msg.type() === "error") consoleErrors.push(msg.text()); };
  const onPageError = (err) => consoleErrors.push(`pageerror: ${err.message}`);
  page.on("console", onConsole);
  page.on("pageerror", onPageError);

  await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(1200); // let hydration / animations settle

  // 1) console errors
  const realErrors = consoleErrors.filter((e) => !/favicon|ERR_BLOCKED|third-party cookie/i.test(e));
  if (realErrors.length) fails.push(`console errors (${realErrors.length}): ${realErrors.slice(0, 3).join(" | ")}`);

  // 2) horizontal overflow at 390 (phone) — checked in loop by caller; here general
  // 3) broken images
  const brokenImgs = await page.evaluate(() =>
    [...document.images]
      .filter((img) => img.complete && img.naturalWidth === 0 && img.src && !img.src.startsWith("data:"))
      .map((img) => img.src.slice(0, 120))
  );
  if (brokenImgs.length) fails.push(`broken images (${brokenImgs.length}): ${brokenImgs.slice(0, 3).join(" | ")}`);

  // 4) placeholder copy — visible text scan
  const bodyText = await page.evaluate(() => document.body?.innerText ?? "");
  const hits = PLACEHOLDER_PATTERNS.filter((re) => re.test(bodyText)).map((re) => re.source.replace(/\\b|\\s\*|\/i|\\s\+/g, " ").trim());
  if (hits.length) fails.push(`placeholder copy found: ${hits.join(", ")}`);

  // 5) title + h1 + blank page
  const meta = await page.evaluate(() => ({
    title: document.title?.trim() ?? "",
    h1: document.querySelector("h1")?.innerText?.trim() ?? "",
    textLen: (document.body?.innerText ?? "").trim().length,
  }));
  if (!meta.title) fails.push("missing <title>");
  if (!meta.h1) fails.push("missing <h1>");
  if (meta.textLen < 40) fails.push(`blank/near-blank page (visible text ${meta.textLen} chars)`);

  page.off("console", onConsole);
  page.off("pageerror", onPageError);
  return { fails, meta };
}

async function main() {
  const { base, out, routes } = parseArgs(process.argv);
  const outDir = path.resolve(out);
  await mkdir(outDir, { recursive: true });

  const browser = await chromium.launch();
  const report = { base, generatedAt: new Date().toISOString(), routes: {}, failures: [], passes: [] };

  for (const route of routes) {
    const url = base + (route === "/" ? "" : route);
    report.routes[route] = { url, shots: [], fails: [], meta: null };

    for (const width of WIDTHS) {
      const ctx = await browser.newContext({
        viewport: { width, height: VIEWPORT_H[width] ?? 900 },
        deviceScaleFactor: 1,
        isMobile: width <= 480,
        hasTouch: width <= 480,
      });
      const page = await ctx.newPage();

      if (width === 1440) {
        // Full check on the desktop pass (console errors, images, copy, meta)
        const { fails, meta } = await checkRoute(page, url);
        report.routes[route].fails.push(...fails);
        report.routes[route].meta = meta;
      } else {
        await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
        await page.waitForTimeout(800);
      }

      // Horizontal overflow check at every width
      const overflow = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        win: window.innerWidth,
      }));
      if (overflow.doc > overflow.win + 1) {
        report.routes[route].fails.push(
          `horizontal overflow at ${width}px: scrollWidth ${overflow.doc} > viewport ${overflow.win}`
        );
      }

      const slug = route === "/" ? "home" : route.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
      const file = path.join(outDir, `${slug}-${width}.png`);
      await page.screenshot({ path: file, fullPage: true }).catch(() => {});
      report.routes[route].shots.push(path.relative(process.cwd(), file));

      await ctx.close();
    }

    // Deduplicate fails (overflow repeats across widths are informative — keep them)
    const uniq = [...new Set(report.routes[route].fails)];
    report.routes[route].fails = uniq;
    if (uniq.length === 0) report.passes.push(route);
    else report.failures.push({ route, fails: uniq });
  }

  await browser.close();

  await writeFile(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));

  // Human summary
  console.log("\n=== Prototype Forge — QA gate ===");
  for (const [route, r] of Object.entries(report.routes)) {
    const status = r.fails.length ? "FAIL" : "PASS";
    console.log(`\n[${status}] ${route}  (${r.url})`);
    if (r.fails.length) r.fails.forEach((f) => console.log(`   ✗ ${f}`));
    r.shots.forEach((s) => console.log(`   📸 ${s}`));
  }
  console.log(`\nReport: ${path.join(outDir, "report.json")}`);
  console.log(report.failures.length === 0 ? "\n✅ All routes pass.\n" : `\n❌ ${report.failures.length} route(s) failing — fix, then rerun (max 3 rounds).\n`);
  process.exit(report.failures.length === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error("QA gate crashed:", err);
  process.exit(2);
});
