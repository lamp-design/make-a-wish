// Vercel serverless function: receives a wish and emails it to you via Resend.
// Env vars (set in Vercel): RESEND_API_KEY, TO_EMAIL, optional FROM_EMAIL, ALLOWED_ORIGIN

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { RESEND_API_KEY, TO_EMAIL, FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !TO_EMAIL) return res.status(500).json({ error: "Server not configured" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const wish = String(body.wish || "").trim().slice(0, 2000);
  const sender = String(body.senderName || "").trim().slice(0, 100) || "Someone who cares";
  if (!wish) return res.status(400).json({ error: "Wish is required" });

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM_EMAIL || "Birthday Wishes <onboarding@resend.dev>",
      to: [TO_EMAIL],
      subject: `Birthday wish from ${sender}`,
      html: `<h2>New birthday wish</h2><p style="font-size:18px">“${esc(wish)}”</p><p>— ${esc(sender)}</p>`,
      text: `New birthday wish\n\n"${wish}"\n— ${sender}`,
    }),
  });

  if (!r.ok) return res.status(502).json({ error: "Email provider error" });
  return res.status(200).json({ ok: true });
}
