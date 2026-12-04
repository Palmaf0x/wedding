// api/rsvp.js: a Vercel Serverless Function.
// Any file in /api becomes an endpoint: this one answers POST /api/rsvp.
// It validates the RSVP, then forwards it to the URL stored in the RSVP_WEBHOOK_URL
// environment variable (a Google Apps Script that appends a row to a Google Sheet).
// The URL lives in Vercel's settings, never in git, so nobody can spam your sheet directly.

/**
 * Check and clean an RSVP submission.
 * @param {object} body  raw JSON from the browser: { name, email, attending, guests, dietary, message, company }
 * @returns {{ ok: true, data: object } | { ok: false, error: string }}
 */
function validate(body) {
  // TODO(human): validate and normalize the submission.
  return { ok: true, data: body };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Méthode non autorisée." });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};

  // Honeypot: real guests never fill the hidden "company" field. Pretend success so bots move on.
  if (body.company) return res.status(200).json({ ok: true });

  const result = validate(body);
  if (!result.ok) return res.status(400).json({ error: result.error });

  const webhook = process.env.RSVP_WEBHOOK_URL;
  if (!webhook) {
    // No env var yet (e.g. local dev): log it so you can still test the flow.
    console.log("RSVP (no RSVP_WEBHOOK_URL set):", result.data);
    return res.status(200).json({ ok: true, stored: false });
  }

  try {
    const upstream = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // RSVP_SECRET proves to the Apps Script that the request really comes from this function.
      body: JSON.stringify({ ...result.data, receivedAt: new Date().toISOString(), secret: process.env.RSVP_SECRET }),
    });
    // Apps Script always answers HTTP 200, so the real status is in the JSON body.
    const reply = await upstream.json().catch(() => ({}));
    if (!upstream.ok || !reply.ok) throw new Error(`Webhook refused: ${upstream.status} ${reply.error || ""}`);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("RSVP forward failed:", err);
    return res.status(502).json({ error: "Impossible d'enregistrer votre réponse." });
  }
}
