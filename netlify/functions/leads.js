// Admin API. Checks the PIN, then lists leads or updates one.
// Env: ADMIN_PIN, SITE_SLUG. Actions: followed (on, via), booked (on), closed (on), note (text), delete.
const { getStore, connectLambda } = require("@netlify/blobs");
const json = (status, body) => ({ statusCode: status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify(body) });
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "POST only" });
  connectLambda(event);
  const { ADMIN_PIN } = process.env;
  if (!ADMIN_PIN) return json(500, { error: "Admin is not configured. Set ADMIN_PIN." });
  let p; try { p = JSON.parse(event.body || "{}"); } catch (e) { return json(400, { error: "Bad JSON" }); }
  if (String(p.pin || "").trim() !== String(ADMIN_PIN)) { await new Promise(r => setTimeout(r, 600)); return json(401, { error: "That PIN isn't right." }); }
  const store = getStore("leads");
  if (p.action) {
    const id = String(p.id || ""); if (!/^[\w-]{10,60}$/.test(id)) return json(400, { error: "Bad lead id" });
    try {
      const row = await store.get(id, { type: "json" }); if (!row) return json(404, { error: "That lead is gone." });
      const now = new Date().toISOString();
      if (p.action === "delete") { await store.delete(id); return json(200, { deleted: id }); }
      if (p.action === "followed") {
        const VIA = ["text", "email", "call"];
        if (p.on) { row.followed_at = row.followed_at || now; if (Array.isArray(p.via)) row.followed_via = p.via.filter(v => VIA.includes(v)); }
        else { delete row.followed_at; delete row.followed_via; }
      } else if (p.action === "booked") { if (p.on) row.booked_at = row.booked_at || now; else delete row.booked_at; }
      else if (p.action === "closed") { if (p.on) row.closed_at = row.closed_at || now; else delete row.closed_at; }
      else if (p.action === "note") { row.note = String(p.text || "").slice(0, 2000); }
      else return json(400, { error: "Unknown action" });
      await store.setJSON(id, row); return json(200, { lead: row });
    } catch (e) { return json(502, { error: "Could not update the lead", detail: String(e.message || e) }); }
  }
  try {
    const { blobs } = await store.list();
    const keys = blobs.map(b => b.key).sort().reverse().slice(0, 2000);
    const leads = (await Promise.all(keys.map(k => store.get(k, { type: "json" }).catch(() => null)))).filter(Boolean);
    return json(200, { leads });
  } catch (e) { return json(502, { error: "Could not read the leads store", detail: String(e.message || e) }); }
};
