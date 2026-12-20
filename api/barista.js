// POST /api/barista  { q: "something cold, not too sweet" }
// -> { type, reply, picks }  Used by the app and the WhatsApp demo.
import Anthropic from "@anthropic-ai/sdk";
import { askBarista } from "./_agent.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "not_configured" });
  const origin = req.headers.origin || "";
  const host = req.headers.host || "";
  if (origin && !origin.endsWith("://" + host)) return res.status(403).json({ error: "forbidden" });
  const q = typeof req.body === "string" ? JSON.parse(req.body || "{}").q : req.body?.q;
  if (typeof q !== "string" || q.length > 300) return res.status(400).json({ error: "bad_question" });
  try {
    const out = await askBarista(q);
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json(out);
  } catch (err) {
    const status = err instanceof Anthropic.RateLimitError ? 429 : err instanceof Anthropic.APIError ? 502 : 500;
    console.error("barista error", status, err?.message);
    return res.status(status).json({ error: "unavailable" });
  }
}
