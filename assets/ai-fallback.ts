/* ============================================================
   Prototype Forge — lib/ai.ts  (free-tier fallback chain)
   Chain: Gemini free tier → Groq → OpenRouter free models → cached answer
   DEMO_MODE=true returns a cached high-quality answer first, so
   rate limits / outages can never kill a stage demo.

   Setup:
     .env.local:
       GEMINI_API_KEY=...            (aistudio.google.com — free)
       GROQ_API_KEY=...              (console.groq.com — free)
       OPENROUTER_API_KEY=...        (openrouter.ai — free models; 1,000 req/day after one-time $10)
       DEMO_MODE=true                (set true for the deployed demo URL)
     All keys optional — the chain skips providers with no key and
     falls through to the cache. Nothing here ever throws.
   ============================================================ */

export type AiMessage = { role: "system" | "user" | "assistant"; content: string };

export type AiOptions = {
  /** Cache key for DEMO_MODE. Use a stable key per demo scenario (e.g. "summary:seed-1"). */
  cacheKey?: string;
  /** Precomputed answer used in DEMO_MODE or as last resort. Put your best seed answer here. */
  fallbackAnswer?: string;
  temperature?: number;
  maxTokens?: number;
  /** Set true for structured output requests (asks providers for JSON). */
  json?: boolean;
};

export type AiResult = {
  text: string;
  /** Which link of the chain produced this. Show it in your demo ("answered by gemini"). */
  provider: "cache" | "gemini" | "groq" | "openrouter" | "none";
  ms: number;
};

/* ---- tiny helper: fetch with timeout so a hanging free tier can't freeze the demo ---- */
async function fetchWithTimeout(url: string, init: RequestInit, ms = 20000): Promise<Response> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

function withCache(messages: AiMessage[], extra?: Record<string, unknown>) {
  return [
    // NOTE: Gemini/OpenRouter support prompt caching automatically on repeated system prompts.
    ...messages,
  ].map((m) => ({ role: m.role, content: m.content })).concat(extra ? [] : []);
}

/* ---------------- 1 · Gemini (free tier, no card) ---------------- */
async function callGemini(messages: AiMessage[], opts: AiOptions): Promise<string | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n\n");
  const contents = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));
  const res = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
        contents,
        generationConfig: {
          temperature: opts.temperature ?? 0.7,
          maxOutputTokens: opts.maxTokens ?? 1024,
          ...(opts.json ? { responseMimeType: "application/json" } : {}),
        },
      }),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
  return text || null;
}

/* ---------------- 2 · Groq (fastest, OpenAI-compatible) ---------------- */
async function callGroq(messages: AiMessage[], opts: AiOptions): Promise<string | null> {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  const res = await fetchWithTimeout("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: "openai/gpt-oss-120b", // verified free-tier model (Dec 2026); swap for another free Groq model if retired
      messages,
      temperature: opts.temperature ?? 0.7,
      max_tokens: opts.maxTokens ?? 1024,
      ...(opts.json ? { response_format: { type: "json_object" } } : {}),
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? null;
}

/* ---------------- 3 · OpenRouter (:free models) ---------------- */
async function callOpenRouter(messages: AiMessage[], opts: AiOptions): Promise<string | null> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return null;
  const res = await fetchWithTimeout("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      // :free variants are rate-limited (20 rpm; 50/day, or 1,000/day after a one-time $10 purchase).
      // Check openrouter.ai/models?max_price=0 for a current :free model id and paste it here.
      model: process.env.OPENROUTER_FREE_MODEL ?? "qwen/qwen3-coder:free",
      messages,
      temperature: opts.temperature ?? 0.7,
      max_tokens: opts.maxTokens ?? 1024,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? null;
}

/* ---------------- 4 · Cache (DEMO_MODE + last resort) ---------------- */
import seedCache from "./seed-cache.json"; // put your precomputed demo answers here (see shape below)

function getCached(opts: AiOptions): string | null {
  if (opts.fallbackAnswer) return opts.fallbackAnswer;
  if (opts.cacheKey) {
    const map = seedCache as Record<string, string>;
    if (map[opts.cacheKey]) return map[opts.cacheKey];
  }
  return null;
}

/* ---------------- Public API ---------------- */
export async function askAI(messages: AiMessage[], opts: AiOptions = {}): Promise<AiResult> {
  const start = Date.now();
  const demoMode = process.env.DEMO_MODE === "true";

  // In DEMO_MODE the cache is the critical path — never the network.
  if (demoMode) {
    const cached = getCached(opts);
    if (cached) return { text: cached, provider: "cache", ms: Date.now() - start };
  }

  // Live chain: Gemini → Groq → OpenRouter. Each link fails silently to the next.
  for (const [name, fn] of [
    ["gemini", callGemini],
    ["groq", callGroq],
    ["openrouter", callOpenRouter],
  ] as const) {
    try {
      const text = await fn(messages, opts);
      if (text) return { text, provider: name as AiResult["provider"], ms: Date.now() - start };
    } catch {
      /* fall through to next provider */
    }
  }

  // Last resort: cache, then an honest message — the app never crashes.
  const cached = getCached(opts);
  if (cached) return { text: cached, provider: "cache", ms: Date.now() - start };
  return {
    text: "The demo brain is resting right now. This screen normally shows the AI answer here.",
    provider: "none",
    ms: Date.now() - start,
  };
}

/* ---------------- Seed cache shape (lib/seed-cache.json) ----------------
   {
     "summary:seed-1": "Precomputed high-quality answer for demo scenario 1 …",
     "summary:seed-2": "…"
   }
   Generate these once while your quota is fresh (run the real chain, paste result in).
   Used when DEMO_MODE=true.
------------------------------------------------------------------- *
Example usage in a route handler (app/api/ask/route.ts):

  import { askAI } from "@/lib/ai";
  export async function POST(req: Request) {
    const { question } = await req.json();
    const r = await askAI(
      [
        { role: "system", content: "You are the product's assistant. Answer in 3 short paragraphs." },
        { role: "user", content: question },
      ],
      { cacheKey: "summary:seed-1", fallbackAnswer: "…" }
    );
    return Response.json({ answer: r.text, provider: r.provider, ms: r.ms });
  }
*/
