// Records what a lead did on her result page (tapped call, text, evaluation, a listing; furthest section seen).
// Env: SITE_SLUG. Only known events, only for a lead that already exists.
const { getStore, connectLambda } = require("@netlify/blobs");
const EVENTS = new Set(["book_click", "eval_click", "call_click", "text_click", "email_click", "listing_click", "search_click", "guide_click", "seen2"]);
const res = (c, b) => ({ statusCode: c, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify(b) });
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return res(405, { error: "POST only" });
  connectLambda(event);
  let p; try { p = JSON.parse(event.body || "{}"); } catch (e) { return res(400, { error: "Bad JSON" }); }
  const SLUG = process.env.SITE_SLUG || "waddell";
  if (p.coach && p.coach !== SLUG) return res(403, { error: "Wrong site" });
  const id = String(p.id || ""), ev = String(p.ev || "");
  if (!/^[\w-]{10,60}$/.test(id) || !EVENTS.has(ev)) return res(400, { error: "Bad request" });
  try {
    const store = getStore("leads");
    const row = await store.get(id, { type: "json" });
    if (!row) return res(404, { error: "No such lead" });
    if (ev === "seen2") {
      const i = Math.max(0, Math.min(30, parseInt(p.i, 10) || 0));
      if (i && (!row.furthest || i > row.furthest.i)) { row.furthest = { i, at: new Date().toISOString() }; await store.setJSON(id, row); }
      return res(200, { ok: true });
    }
    row.events = row.events || {};
    if (!row.events[ev]) { row.events[ev] = new Date().toISOString(); await store.setJSON(id, row); }
    return res(200, { ok: true });
  } catch (e) { return res(502, { error: "Could not update" }); }
};
