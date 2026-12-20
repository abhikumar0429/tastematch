// Phase 2: WhatsApp Business (Cloud API) webhook, same barista brain as the app.
// Needs these Vercel environment variables: ANTHROPIC_API_KEY, WA_VERIFY_TOKEN,
// WA_TOKEN (Meta access token), WA_PHONE_ID (WhatsApp phone number id).
import { askBarista, dishName } from "./_agent.js";

export default async function handler(req, res) {
  // Meta's one-time webhook verification
  if (req.method === "GET") {
    const ok = req.query["hub.mode"] === "subscribe" && req.query["hub.verify_token"] === process.env.WA_VERIFY_TOKEN;
    return ok ? res.status(200).send(req.query["hub.challenge"]) : res.status(403).end();
  }
  if (req.method !== "POST") return res.status(405).end();
  if (!process.env.WA_TOKEN || !process.env.WA_PHONE_ID) return res.status(200).json({ skipped: "not_configured" });

  const msg = req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  if (!msg || msg.type !== "text") return res.status(200).end();
  let text;
  try {
    const r = await askBarista(msg.text.body);
    text = r.reply + (r.picks.length ? "\n\n" + r.picks.map((id) => "• " + dishName(id)).join("\n") : "");
  } catch {
    text = "Our barista is busy for a moment. Tap Photo menu to browse, or try again shortly.";
  }
  await fetch(`https://graph.facebook.com/v21.0/${process.env.WA_PHONE_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.WA_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to: msg.from, type: "text", text: { body: text } }),
  });
  return res.status(200).end();
}
