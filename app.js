/* Michael Waddell · Edmonton Home Blueprint · page logic
   Screens: intro → path → questions → contact → result. State lives in sessionStorage so a refresh keeps her place. */
(function () {
  "use strict";
  const D = window.WB, A = D.agent;
  const $app = document.getElementById("app");
  const T = window.XPLRTrack ? XPLRTrack.init({ site: D.site, repeat: [] }) : { step() {}, whenSeen() {}, scan() {}, flush() {} };
  const KEY = "wb-state-v1";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const roman = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi"];
  const two = n => String(n).padStart(2, "0");
  const imgUrl = n => (window.WB_IMG && window.WB_IMG[n]) || `/assets/img/${n}.jpg`;
  const money = n => "$" + Math.round(n).toLocaleString("en-CA");

  let S = load() || fresh();
  function fresh() { return { screen: "intro", path: null, i: 0, a: {}, lead: null, leadId: null, result: null }; }
  function load() { try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function go(screen) { S.screen = screen; save(); render(); window.scrollTo(0, 0); }

  document.getElementById("homeLink").addEventListener("click", e => { if (S.screen !== "result") { e.preventDefault(); S = fresh(); go("intro"); } });

  /* ---------------- render ---------------- */
  function render() {
    document.getElementById("foot").style.display = S.screen === "question" ? "none" : "";
    if (S.screen === "intro") return intro();
    if (S.screen === "question") return question();
    if (S.screen === "gate") return gate();
    if (S.screen === "result") return result();
  }

  function intro() {
    T.step("land");
    $app.innerHTML = `
    <section class="intro fade">
      <div class="pic" role="img" aria-label="Michael Waddell"></div>
      <div class="txt">
        <div class="proof">${D.proof.map(p => `<div><b>${esc(p[0])}</b>${esc(p[1])}</div>`).join("")}</div>
        <h1 class="h1">Find your next <em>Edmonton</em> home.</h1>
        <p class="lede">Answer a few quick questions and I'll show you the Edmonton neighbourhoods and homes that fit the way you live.</p>
        <button class="btn" id="go">Show me where to start <span class="ar">→</span></button>
        <p class="meta">Buying, selling, or both · About 2 minutes</p>
      </div>
    </section>`;
    document.getElementById("go").onclick = () => { T.step("start", null, true); S.i = -1; go("question"); };
  }

  /* ---------------- questions ---------------- */
  function steps() { return S.path ? D.paths[S.path].filter(id => !D.questions[id].show || D.questions[id].show(S.a)) : []; }
  function current() { return S.i < 0 ? Object.assign({ id: "path" }, D.start) : Object.assign({ id: steps()[S.i] }, D.questions[steps()[S.i]]); }
  function total() { return 1 + (S.path ? D.paths[S.path].filter(id => { const q = D.questions[id]; return !q.show || S.a.who == null || q.show(S.a); }).length : 10); }

  function photoFor(id) {
    const P = D.qPhotos || {}; if (!P[id]) return null;
    const seen = new Set();
    for (const qid of steps()) { if (!P[qid]) continue; if (qid === id) return seen.has(P[qid].img) ? null : P[qid]; seen.add(P[qid].img); }
    return null;
  }
  function question() {
    const q = current(), n = S.i + 2, multi = q.multi || 0;
    const picked = S.a[q.id];
    const sel = v => multi ? (picked || []).includes(v) : picked === v;
    $app.innerHTML = `
    <section class="qwrap fade">
      <div class="prog"><i style="width:${Math.round((n - 1) / total() * 100)}%"></i></div>
      <div class="qnav"><button id="back">← Back</button><span>${S.path ? `${n} of ${total()}` : "Let's start"}</span></div>
      <div class="qnum">${two(n)}</div>
      <h2 class="qtext">${esc(q.q)}</h2>
      ${q.help ? `<p class="qhelp">${esc(q.help)}</p>` : ""}
      <div class="opts" role="${multi ? "group" : "radiogroup"}">
        ${q.opts.map((o, k) => `<button class="opt${sel(o[0]) ? " on" : ""}" data-v="${esc(o[0])}" role="${multi ? "checkbox" : "radio"}" aria-checked="${sel(o[0])}">
          <span class="lab">${multi ? `<span class="tick">${sel(o[0]) ? "✓" : ""}</span>` : ""}${esc(o[1])}</span><span class="rn">${roman[k]}</span></button>`).join("")}
      </div>
      ${multi ? `<p class="multi-note">Pick up to ${multi}.</p>` : ""}
      <p class="err" id="err"></p>
      ${multi ? `<button class="btn" id="next">Next <span class="ar">→</span></button>` : ""}
      ${photoFor(q.id) ? `<figure class="qph"><div class="im" style="background-image:url(${imgUrl(photoFor(q.id).img)});background-position:${photoFor(q.id).pos}"></div><figcaption>${esc(photoFor(q.id).line)}<span>Michael Waddell · REAL Broker</span></figcaption></figure>` : ""}
    </section>`;
    document.getElementById("back").onclick = () => {
      if (S.i <= -1) return go("intro");
      S.i--; save(); render();
    };
    $app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      const v = b.dataset.v, err = document.getElementById("err");
      if (multi) {
        let arr = (S.a[q.id] || []).slice();
        if (arr.includes(v)) arr = arr.filter(x => x !== v);
        else { if (arr.length >= multi) { err.textContent = `You can pick up to ${multi}. Tap one to swap it out.`; return; } arr.push(v); }
        err.textContent = ""; S.a[q.id] = arr; save();
        const on = arr.includes(v); b.classList.toggle("on", on); b.setAttribute("aria-checked", on);
        const tk = b.querySelector(".tick"); if (tk) tk.textContent = on ? "✓" : ""; return;
      }
      S.a[q.id] = v;
      if (q.id === "path") { S.path = v; T.step("path", { k: v, path: v }, true); }
      b.classList.add("on"); save();
      setTimeout(advance, 180);
    });
    const nx = document.getElementById("next");
    if (nx) nx.onclick = () => {
      if (!(S.a[q.id] || []).length) { document.getElementById("err").textContent = "Pick at least one to keep going."; return; }
      advance();
    };
  }
  function advance() {
    T.step("q", { n: S.i + 2 });
    if (S.i + 1 < steps().length) { S.i++; save(); render(); window.scrollTo(0, 0); }
    else go("gate");
  }

  /* ---------------- contact ---------------- */
  function gate() {
    T.step("gate_view", null, true);
    const askLender = S.path !== "sell";
    const L = S.lead || {};
    $app.innerHTML = `
    <section class="gate fade">
      <div class="pic" role="img" aria-label="Michael Waddell holding his business card"></div>
      <form class="form" id="f" novalidate>
        <span class="kick">Almost there</span>
        <h2 class="h2">I'm putting your plan together. Where can I send you a copy?</h2>
        <p class="lede">Your plan shows up on the next screen. I'll also keep a copy so we can pick up where you left off.</p>
        <div class="field" id="f-name"><label for="name">First name</label><input id="name" autocomplete="given-name" value="${esc(L.name || "")}"></div>
        <div class="field" id="f-phone"><label for="phone">Phone number</label><input id="phone" type="tel" inputmode="tel" autocomplete="tel" value="${esc(L.phone || "")}"></div>
        <div class="field" id="f-email"><label for="email">Email</label><input id="email" type="email" inputmode="email" autocomplete="email" value="${esc(L.email || "")}"></div>
        <p class="either">A phone number or an email is fine. Whichever you prefer.</p>
        ${askLender ? `<div class="field"><label for="lender">Have you spoken with a mortgage specialist yet? <small>(optional)</small></label>
          <select id="lender"><option value="">Choose one</option><option value="pre">Yes, I'm pre-approved</option><option value="talking">I'm talking to one</option><option value="not">Not yet</option><option value="cash">I'm paying cash</option></select></div>` : ""}
        <div class="field" id="f-agent"><label for="agent">Are you working with a realtor right now?</label>
          <select id="agent"><option value="">Choose one</option><option value="no">No</option><option value="talking">I've talked to one, but nothing's signed</option><option value="signed">Yes, I've signed an agreement with one</option></select></div>
        <label class="consent"><input type="checkbox" id="ok"> <span>Yes, Michael can contact me by text, call or email about my plan. I can opt out any time by replying STOP.</span></label>
        <p class="err" id="err"></p>
        <button class="btn" type="submit" style="margin-top:20px">Show me my plan <span class="ar">→</span></button>
        <p class="fine">I never sell or share your details. <a href="/privacy/">Privacy</a></p>
      </form>
    </section>`;
    if (askLender && L.lender) document.getElementById("lender").value = L.lender;
    if (L.agent) document.getElementById("agent").value = L.agent;
    document.getElementById("agent").onchange = () => { document.getElementById("f-agent").classList.remove("bad"); document.getElementById("err").textContent = ""; };
    const f = document.getElementById("f");
    f.querySelectorAll("input").forEach(i => i.addEventListener("input", () => { document.getElementById("err").textContent = ""; i.closest(".field") && i.closest(".field").classList.remove("bad"); }));
    f.onsubmit = async e => {
      e.preventDefault();
      const name = f.name.value.trim(), phone = f.phone.value.trim(), email = f.email.value.trim();
      const lender = askLender ? document.getElementById("lender").value : "";
      const err = document.getElementById("err");
      ["f-name", "f-phone", "f-email"].forEach(id => document.getElementById(id).classList.remove("bad"));
      if (!name) { document.getElementById("f-name").classList.add("bad"); err.textContent = "Add your first name so I know who I'm talking to."; return; }
      if (!phone && !email) { document.getElementById("f-phone").classList.add("bad"); document.getElementById("f-email").classList.add("bad"); err.textContent = "Add a phone number or an email."; return; }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById("f-email").classList.add("bad"); err.textContent = "That email doesn't look right."; return; }
      if (phone && phone.replace(/\D/g, "").length < 10) { document.getElementById("f-phone").classList.add("bad"); err.textContent = "That phone number looks short. Include the area code."; return; }
      const agent = document.getElementById("agent").value;
      if (!agent) { document.getElementById("f-agent").classList.add("bad"); err.textContent = "Let me know if you're already working with a realtor."; return; }
      if (!document.getElementById("ok").checked) { err.textContent = "Tick the box so I'm allowed to send you your plan."; return; }
      S.lead = { name, phone, email, lender, agent };
      S.result = build();
      const btn = f.querySelector("button[type=submit]"); btn.disabled = true; btn.firstChild.textContent = "Building your plan ";
      T.step("gate_submit", { path: S.path }, true);
      try {
        const r = await fetch("/.netlify/functions/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload()) });
        const j = await r.json().catch(() => ({}));
        if (j && j.id) S.leadId = j.id;
      } catch (x) { /* the plan still shows if saving fails */ }
      go("result");
    };
  }

  /* ---------------- matching ---------------- */
  const has = (arr, v) => (arr || []).includes(v);
  function homeStyle(a) {
    const t = a.type, who = a.who, must = a.must || [], b = a.price, sat = a.sat, era = a.era;
    const kids = who === "kids" || who === "multi";
    const low = b === "b1";
    let key, title, why;
    let tt = t;
    if (t === "unsure" || !t) {
      if (kids) tt = (low || (b === "b2" && sat !== "space")) ? "duplex" : "house";
      else if (has(must, "lock") || sat === "urban") tt = "condo";
      else if (who === "solo") tt = "condo";
      else tt = low ? "duplex" : (has(must, "yard") || has(must, "garage") || sat === "space") ? "house" : "duplex";
    }
    if (tt === "condo") {
      if (kids) { key = "town"; title = "A townhouse, or a bigger condo with room to grow"; why = "You picked a condo, and with kids at home I'd look at townhouses side by side with it. You get the low maintenance, plus a bit more space and usually your own entrance."; }
      else { key = "condo"; title = "A condo, chosen carefully"; why = (has(must, "lock") ? "You want low maintenance, lock and leave. " : "") + (sat === "urban" || sat === "walk" ? "A condo puts you close to everything you said you love doing. " : "") + "The building matters as much as the unit, so I've added the checks I always run below."; }
    } else if (tt === "duplex") {
      key = "town"; title = "A half duplex or townhouse";
      why = low ? "In your range, this is the smartest way to get your own front door and a bit of yard without stretching." : "You get more space than a condo and less upkeep than a detached house." + (has(must, "garage") ? " Plenty of newer ones come with an attached garage, which you asked for." : "");
    } else {
      if (low) { key = "town"; title = "A half duplex or townhouse first"; why = "I'll be straight with you: detached homes under $300k in Edmonton are rare and usually need a lot of work. A half duplex or townhouse gets you your own door and a yard now, and builds equity toward the house later."; }
      else if (who === "multi" || has(must, "suite")) { key = "suite"; title = "A detached home with a separate-entry basement"; why = (who === "multi" ? "With extended family moving in, " : "With a suite on your list, ") + "a separate entrance and a basement you can finish properly give everyone their own space. Bungalows and some older two-storeys on bigger lots are great for this."; }
      else if (sat === "space" || has(must, "parking")) { key = "space"; title = "A detached home on a bigger lot"; why = (has(must, "parking") ? "You need room for the truck and trailer. " : "You want space to spread out. ") + "That means a wider lot, a double garage and ideally a back lane or a front drive with room for both, so I'd look at established areas and the towns just outside the city. Check the bylaws on trailer parking too, they vary."; }
      else if (era === "character") { key = "character"; title = "A character home in a mature neighbourhood"; why = "You want some charm. Edmonton's older neighbourhoods have beautiful homes on tree-lined streets, and a good inspection makes sure you love it as much in five years."; }
      else if (has(must, "bungalow")) { key = "bungalow"; title = "A bungalow"; why = "Main-floor living points straight to a bungalow. They're common in established neighbourhoods, often on bigger lots."; }
      else {
        key = "detached"; title = (has(must, "garage") || kids) ? "A detached two-storey with an attached garage" : "A detached home";
        const bits = [];
        if (kids) bits.push("With kids at home, you'll want the bedrooms together upstairs and a yard out back.");
        if (has(must, "garage")) bits.push("An attached garage was on your list, and in an Edmonton winter you'll be glad you held out for it.");
        if (has(must, "office")) bits.push("A home office was on your list, and a detached home gives you a spare room that's actually quiet.");
        if (has(must, "yard") && !kids) bits.push("You want a real backyard, which is the big reason to go detached over a duplex.");
        if (sat === "trails") bits.push("You'd rather be on the trails on a Saturday, so I've leaned toward areas close to the river valley and green space.");
        if (sat === "walk") bits.push("You like to walk to coffee, so I've leaned toward areas where that's actually possible.");
        if (!bits.length) bits.push("A detached home gives you the most room to grow, and your range covers good ones in the areas below.");
        why = bits.slice(0, 2).join(" ");
      }
    }
    const dog = a.pets === "dog" || a.pets === "bigdog";
    if (dog && tt !== "condo" && !/yard/.test(why)) why += a.pets === "bigdog" ? " And with the dogs, a fenced yard goes right to the top of the list." : " And with the dog, a fenced yard goes on the list.";
    if (a.pets === "bigdog" && key === "condo") { key = "town"; title = "A townhouse with a yard, or a ground-floor condo"; why = "A condo can work, but with a big dog or more than one, condo pet rules and elevators get old fast. A townhouse with a bit of yard, or a ground-floor unit with its own entrance, is a much easier life for everyone."; }
    if (a.kids === "little" && kids && key !== "condo") why += " With little ones, I'd also look for a quiet crescent and a park you can walk to.";
    return { key, title, why, tt };
  }
  function areaFit(a, style) {
    const sat = a.sat, zone = a.zone, era = a.era, must = a.must || [], band = a.price;
    const wantType = style.tt === "duplex" ? "duplex" : style.tt;
    const scored = D.areas.filter(x => !band || x.bands.includes(band)).map(x => {
      let s = 0;
      if (sat && has(x.life, sat)) s += 30;
      if (!zone || zone === "wfh") s += 12; else if (has(x.zones, zone)) s += 25;
      if (has(x.types, wantType)) s += 20; else if (wantType === "house" && has(x.types, "acreage")) s += 10;
      if (!era || era === "any") s += 8; else if (has(x.era, era)) s += 15;
      s += Math.min(10, must.filter(m => has(x.tags, m)).length * 4);
      if ((a.pets === "dog" || a.pets === "bigdog") && (has(x.life, "trails") || has(x.tags, "yard"))) s += 6;
      if (a.kids === "teens" && has(x.tags, "transit")) s += 6;
      if ((a.kids === "little" || a.kids === "school") && has(x.life, "quiet")) s += 4;
      if (a.kids === "school" && has(x.tags, "school")) s += 4;
      const roomy = sat === "space" || has(must, "parking");
      if (x.town && !roomy) s -= 10;
      if (a.from && a.from !== "local" && x.town) s -= 4;
      return { x, s };
    }).sort((p, q) => q.s - p.s);
    const out = []; let towns = 0;
    for (const r of scored) {
      if (r.x.town) { if (towns >= ((sat === "space" || has(a.must, "parking")) ? 2 : 1)) continue; towns++; }
      out.push(r.x); if (out.length === 3) break;
    }
    return out;
  }
  function listingMatch(a, style, areas) {
    const band = a.price; if (!band) return [];
    const [lo, hi] = D.bandRange[band];
    const t = style.tt === "condo" ? "condo" : style.tt === "duplex" ? "duplex" : "house";
    const ids = areas.map(x => x.id);
    return D.listings.filter(l => l.type === t && l.price >= lo * 0.92 && l.price < hi * 1.05 && (ids.includes(l.area) || (a.zone && a.zone === l.zone)))
      .sort((p, q) => (ids.includes(q.area) - ids.includes(p.area))).slice(0, 2);
  }
  function checksFor(a, style) {
    const out = [], must = a.must || [];
    if (style.key === "condo" || style.tt === "condo" || style.key === "town") out.push("Ask for the reserve fund study and the last two years of board minutes. They tell you if the building is healthy and whether a special assessment is coming.");
    if (style.key === "condo" || style.tt === "condo") out.push("Find out exactly what the condo fee covers and how much it has gone up in the last few years.");
    if (a.era === "character" || a.era === "established" || style.key === "character") out.push("With an older home, ask about the furnace, roof, windows and electrical, and book a proper inspection. It takes about three hours and it's worth every minute.");
    if (a.era === "new") out.push("With a newer home, ask what's left on the new home warranty and whether there are HOA fees, and what they cover.");
    if (a.schools && a.schools !== "no") out.push("Confirm the school catchment for the exact address before you fall in love. It can change from one street to the next.");
    if ((a.pets && a.pets !== "none") && (style.tt === "condo" || style.key === "town")) out.push("Read the condo or HOA bylaws on pets before you fall for a place. Many limit how many, how big, or what kind.");
    else if (a.pets === "dog" || a.pets === "bigdog") out.push("With a dog, look at the fence, the gate and the back lane on the first showing. I'll flag the homes that have them.");
    if (a.kids === "teens") out.push("With teenagers, check the bus routes and how close the LRT is. Fewer rides for you.");
    if (has(must, "suite") || style.key === "suite") out.push("If a suite is the plan, check it can be done legally before you buy: separate entrance, window sizes and ceiling height all matter. I'll help you check.");
    if (has(must, "garage") && out.length < 4) out.push("Attached garages go first in the fall and winter. When one comes up that fits, we move.");
    return out.slice(0, 4);
  }
  function sellerScore(a) {
    const c = { ready: 40, dated: 28, work: 16, lots: 6 }[a.s_cond] || 0;
    const r = { yes: 20, condo: 20, unsure: 8, no: 4 }[a.s_rpr]; const rr = r == null ? 12 : r;
    const tm = { "3": 20, "6": 16, "12": 12, explore: 6 }[a.s_when || a.when] || 10;
    const ev = { recent: 20, while: 10, never: 4 }[a.s_eval]; const ee = ev == null ? 8 : ev;
    const n = c + rr + tm + ee;
    const label = n >= 80 ? "Ready to list" : n >= 60 ? "Nearly there" : n >= 40 ? "Some work to do" : "Let's plan it";
    const blurb = n >= 80 ? "You're in great shape. The next step is pricing it right the first time." :
      n >= 60 ? "A few small things and you're ready. Most of them cost more time than money." :
      n >= 40 ? "There's some work before you list, and that's normal. Doing it in the right order saves money." :
      "Totally fine. We'll build a plan and a timeline so nothing gets rushed.";
    return { n, label, blurb };
  }
  function sellerMoves(a) {
    const m = [];
    m.push(["Clean, declutter and depersonalize", "Buyers can't see past clutter. Give it away, throw it away or store it, then clean again. It's the cheapest money you'll ever make on a house."]);
    if (a.s_cond === "dated" || a.s_cond === "work" || a.s_cond === "lots") m.push(["Fix the small stuff", "Chipped paint, cracked tiles, leaky taps, squeaky hinges. Buyers notice every one of them, and fixing them is cheap compared to what they cost you in an offer."]);
    if (a.s_cond === "ready") m.push(["Think about staging", "Your home is already in good shape. Staging helps buyers picture themselves living there. I can point you to someone good."]);
    if (a.s_type === "condo" || a.s_rpr === "condo") m.push(["Find your condo management contact", "There are about 20 condo documents a buyer will ask for. Most management companies have a sale package ready, and I usually order it once we have an accepted offer."]);
    else if (a.s_rpr === "no" || a.s_rpr === "unsure") m.push(["Track down your Real Property Report", "Check the legal package from when you bought. If you can't find it, I can help you order a new one and get the city's compliance stamp, which takes time, so start early."]);
    if (a.s_eval !== "recent") m.push(["Get a real number", "Not the city assessment and not an online estimate. I'll pull the actual comparables for your street so you know where you stand."]);
    return m.slice(0, 3);
  }
  const WORRY = {
    price: "Pricing is where most sellers leave money on the table. Too high and your home sits, and buyers start to wonder what's wrong with it. Too low and you leave money behind. I price off recent sales on your street, not the city assessment, and we pick the number together.",
    prep: "You don't need to do it all overnight. One small job a day adds up fast, and I can tell you which ones are worth it and which aren't. Every bit of clutter you remove is money in your pocket.",
    timing: "Timing your sale with your next move is very doable. We can ask for a longer possession date, line up both closing dates, or set your offer up so you're never stuck. We'll map it out before you list.",
    showings: "Showings are the hardest part for most families. We can set showing windows that work for your life, and a well-priced home needs fewer of them because the right buyer shows up sooner.",
    paper: "The paperwork is my job. I'll walk you through every page before you sign anything, and my team keeps the deadlines so you don't have to."
  };
  function bothPlan(a) {
    const sc = sellerScore(a);
    if (a.x_order === "buyfirst") return { title: "Sell first, then buy with your number in hand", text: "You don't want to carry two homes, and I agree with you. We get yours ready and listed first, so you know exactly what you're working with. Then we shop, and we ask for a possession date on your sale that gives you time to land the next place." };
    if (a.x_order === "sellfirst") return { title: "Shop first, and have yours ready to list the day we find it", text: "You don't want to sell and end up with nowhere to go. So we get your home fully ready now, and the moment we find the right next place, yours goes live. We can also write the offer so it depends on your sale, or look at bridge financing for the gap. We'll pick what fits." };
    return { title: sc.n >= 60 ? "Get ready to list now, and shop at the same time" : "Get your home ready first, then do both together", text: "Selling and buying at the same time is all about lining up the dates. " + (sc.n >= 60 ? "Your home is close to ready, so we can start looking now and list as soon as the right place shows up." : "Your home needs a bit of work first, so we start there, then list and shop together.") + " Bridge financing and conditional offers are both options, and we'll go through them on a call." };
  }
  function tags() {
    const a = S.a, L = S.lead || {}, t = [];
    const when = a.when || a.s_when;
    const ready = L.lender === "pre" || L.lender === "cash" || S.path !== "buy";
    if (L.agent === "signed") t.push("Has an agent");
    else if (when === "3" && ready) t.push("Hot");
    else if (when === "3" || when === "6" || L.lender === "talking" || L.lender === "pre") t.push("Warm");
    else t.push("Nurture");
    if (S.path === "both") t.push("Double");
    if (a.from && a.from !== "local") t.push("Relocator");
    return t;
  }
  function build() {
    const a = S.a, out = { path: S.path };
    if (S.path !== "sell") {
      out.style = homeStyle(a); out.areas = areaFit(a, out.style).map(x => x.id);
      out.listings = listingMatch(a, out.style, out.areas.map(id => D.areas.find(x => x.id === id))).map(l => l.addr);
      out.checks = checksFor(a, out.style);
    }
    if (S.path !== "buy") { out.score = sellerScore(a); out.moves = sellerMoves(a).map(m => m[0]); }
    if (S.path === "both") out.plan = bothPlan(a).title;
    out.tags = tags();
    return out;
  }
  function payload() {
    const ans = [];
    ["path"].concat(steps()).forEach(id => {
      const q = id === "path" ? D.start : D.questions[id]; const v = S.a[id]; if (v == null) return;
      const lab = Array.isArray(v) ? v.map(x => (q.opts.find(o => o[0] === x) || [x, x])[1]).join(", ") : (q.opts.find(o => o[0] === v) || [v, v])[1];
      ans.push({ id, q: q.q, a: lab, v });
    });
    const q = new URLSearchParams(location.search);
    return { coach: D.site, path: S.path, lead: S.lead, answers: ans, picks: S.a, result: S.result, tags: S.result.tags,
      meta: { src: q.get("utm_source") || q.get("src") || "", cmp: q.get("utm_campaign") || "", ua: navigator.userAgent.slice(0, 140) } };
  }

  /* ---------------- result ---------------- */
  function mark(ev, extra) {
    if (!S.leadId) return;
    try { fetch("/.netlify/functions/mark", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true, body: JSON.stringify(Object.assign({ coach: D.site, id: S.leadId, ev }, extra || {})) }); } catch (e) {}
  }
  function smsHref(body) { return `sms:+${A.phoneRaw}?&body=${encodeURIComponent(body)}`; }
  function mailHref(subj, body) { return `mailto:${A.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`; }

  function result() {
    if (!S.result) S.result = build();
    const a = S.a, R = S.result, L = S.lead || {}, name = L.name || "there";
    const isBuy = S.path === "buy", isSell = S.path === "sell", isBoth = S.path === "both";
    T.step("results_view", { path: S.path }, true);
    const areas = (R.areas || []).map(id => D.areas.find(x => x.id === id)).filter(Boolean);
    const lst = (R.listings || []).map(ad => D.listings.find(l => l.addr === ad)).filter(Boolean);
    const relo = a.from && a.from !== "local";
    const revs = D.reviews.filter(r => r.for.includes(S.path) || (relo && r.for.includes("relo")));
    const pickRevs = (relo ? revs.sort((x, y) => y.for.includes("relo") - x.for.includes("relo")) : revs).slice(0, 2);
    const sc = R.score ? sellerScore(a) : null;
    const areaName = (D.questions.s_area.opts.find(o => o[0] === a.s_area) || ["", ""])[1];
    let secs = [], idx = 0;
    const sec = (key, html) => { idx++; secs.push(`<section class="sec" data-sec="${idx}" data-key="${key}">${html}</section>`); };

    let head;
    if (isSell) head = `<span class="kick">${esc(name)}'s sale readiness</span><h2 class="h2">Here's where your home stands, ${esc(name)}.</h2>`;
    else if (isBoth) head = `<span class="kick">${esc(name)}'s move plan</span><h2 class="h2">${esc(name)}, here's how I'd line up your sale and your next home.</h2>`;
    else head = `<span class="kick">${esc(name)}'s Edmonton starting point</span><h2 class="h2">${esc(name)}, here's where I'd start.</h2>`;

    if (isBoth) {
      const p = bothPlan(a);
      sec("plan", `<span class="kick">Sell first or buy first</span><div class="order"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`);
    }
    if (!isBuy) {
      sec("score", `<span class="kick">${isBoth ? "Your current home" : "Your readiness score"}</span>
        <div class="score"><div class="num">${sc.n}<small>/100</small></div><div class="lab">${esc(sc.label)}<span>${esc(sc.blurb)}</span></div></div>
        <div class="bar"><i style="width:${sc.n}%"></i></div>`);
      sec("moves", `<span class="kick">Your first ${sellerMoves(a).length} moves</span><ul class="checks">${sellerMoves(a).map((m, k) => `<li><i>${roman[k]}</i><div><b style="font-weight:500">${esc(m[0])}</b><br><span style="color:var(--soft)">${esc(m[1])}</span></div></li>`).join("")}</ul>`);
      if (isSell) {
        sec("pricing", `<span class="kick">On pricing</span>
          <p class="plain">Pricing it right the first time gets you more showings, more offers and the best price. Price it too high and it sits, and the longer it sits, the more buyers wonder why.</p>
          <p class="plain">Two things I tell every seller: don't base your price on the city assessment, it's a bulk number that doesn't know your home. And try to think of it as a house, not your home. It makes the offers a lot easier to read.</p>`);
        sec("worry", `<span class="kick">You said you're worried about ${esc((D.questions.s_worry.opts.find(o => o[0] === a.s_worry) || ["", "selling"])[1].toLowerCase())}</span><p class="plain">${esc(WORRY[a.s_worry] || WORRY.price)}</p>`);
      }
    }
    if (!isSell) {
      const st = R.style;
      sec("style", `<span class="kick">${isBoth ? "Your next home" : "The home that fits you"}</span><div class="style-box"><h3>${esc(st.title)}</h3><p>${esc(st.why)}</p></div>`);
      sec("areas", `<span class="kick">Where I'd look first</span>${areas.map((x, k) => `
        <div class="area"><div class="n">${two(k + 1)}</div><div><h4>${esc(x.name)}</h4><p class="fit">${esc(x.fit)}</p></div>
        <p class="friend"><small>What I'd tell a friend</small>${esc(x.friend)}</p></div>`).join("")}`);
      if (relo) sec("relo", `<span class="kick">New to Edmonton? A few things locals know</span><div class="relo"><ul>
        <li>Winter is real. An attached garage and a plug for the block heater make a big difference from November to March.</li>
        <li>The Anthony Henday ring road gets you around the city fast, so living near it can cut your drive a lot.</li>
        <li>The river valley runs right through the city, with trails you'll use all year.</li>
        <li>Neighbourhoods change quickly from one to the next. Before you pick one, let me show you a few on a quick call.</li></ul></div>`);
      if (R.checks && R.checks.length) sec("checks", `<span class="kick">Before you start looking</span><ul class="checks">${R.checks.map((c, k) => `<li><i>${roman[k]}</i><span>${esc(c)}</span></li>`).join("")}</ul>`);
      sec("listings", `<span class="kick">From my listings</span>${lst.length ? `<div class="lst">${lst.map(l => `
        <a class="lcard" href="${esc(l.url)}" target="_blank" rel="noopener" data-l="1"><div class="lh">${esc(l.hood)} · ${esc(l.label)}</div><div class="lp">${money(l.price)}</div><div class="la">${esc(l.addr)}</div>
        <div class="ls"><span>${l.beds} bed</span><span>${l.baths} bath</span><span>${l.sqft.toLocaleString("en-CA")} sq ft</span><span>Built ${l.built}</span></div><div class="lgo"><span>See this home</span><span>→</span></div></a>`).join("")}
        <a class="btn ghost" href="${esc(A.searchUrl)}" target="_blank" rel="noopener" data-s="1">Search everything on the market <span class="ar">→</span></a></div>`
        : `<div class="nolist"><p>Nothing of mine fits you right this minute. New listings come up every week, and I hear about plenty before they hit the market. In the meantime, you can search everything here.</p>
        <a class="btn ghost" href="${esc(A.searchUrl)}" target="_blank" rel="noopener" data-s="1">Start your search <span class="ar">→</span></a></div>`}`);
    }
    if (pickRevs.length) sec("reviews", `<span class="kick">Happy clients</span><div class="revs">${pickRevs.map(r => `<figure class="rev"><q>${esc(r.text)}</q><figcaption class="who"><b>Happy client</b> · ${esc(r.who)}</figcaption></figure>`).join("")}</div>`);

    let hk, hh, hp, acts;
    const bodyCtx = isSell ? `I just did your Home Blueprint. I'm thinking about selling my ${((D.questions.s_type.opts.find(o => o[0] === a.s_type) || ["", "home"])[1]).replace(/^An? /, "").toLowerCase()} in ${areaName || "the Edmonton area"}.` :
      `I just did your Home Blueprint${areas[0] ? ` and ${areas[0].name} came up` : ""}.`;
    const book = A.bookingUrl ? `<a class="btn" href="${esc(A.bookingUrl)}" target="_blank" rel="noopener" data-a="book_click">Book a 15-minute call <span class="ar">→</span></a>`
      : `<a class="btn" href="${smsHref(`Hi Michael, it's ${name}. ${bodyCtx} Can we book a 15-minute call?`)}" data-a="book_click">Book a 15-minute call <span class="ar">→</span></a>`;
    const evalBtn = `<a class="btn" href="${smsHref(`Hi Michael, it's ${name}. ${bodyCtx} I'd like a free evaluation.`)}" data-a="eval_click">Request my free evaluation <span class="ar">→</span></a>`;
    const call = `<a class="btn ghost" href="tel:+${A.phoneRaw}" data-a="call_click">Call me <span class="ar">→</span></a>`;
    const text = `<a class="btn ghost" href="${smsHref(`Hi Michael, it's ${name}. ${bodyCtx}`)}" data-a="text_click">Text me <span class="ar">→</span></a>`;
    const mail = `<a class="btn ghost" href="${mailHref("My Home Blueprint", `Hi Michael,\n\nIt's ${name}. ${bodyCtx}\n\n`)}" data-a="email_click">Email me <span class="ar">→</span></a>`;
    if (isSell) { hk = "Your next step"; hh = "The only number that matters is what your home will actually sell for."; hp = "I'll pull the recent sales on your street and walk you through them, free. No pressure, no obligation. Just a real number so you can decide what's next."; acts = evalBtn + call + text; }
    else if (isBoth) { hk = "Your next step"; hh = "Selling and buying at the same time is where timing makes or breaks it."; hp = "That's exactly what I do. Let's look at what your home is worth, what that means for the next one, and how to line up the dates so you're never stuck."; acts = book + evalBtn.replace('class="btn"', 'class="btn ghost"') + text; }
    else { hk = "The money side"; hh = "This is where I really earn my keep."; hp = "Pre-approval, what you'll actually pay each month, and how to win the house you want when it comes up. Let's do that part together, one on one. Fifteen minutes is all it takes to get started."; acts = book + call + text + mail; }

    if (L.agent === "signed") { hk = "You're in good hands"; hh = "Take this plan to your realtor."; hp = "You're already working with someone, so share this with them. It's a good starting point for your next conversation. All the best with the search."; acts = ""; }
    const guides = A.showGuides ? `<section class="sec"><span class="kick">Free guide</span>
      ${!isSell ? `<a class="guide" href="/guides/buyers-guide.pdf" target="_blank" rel="noopener" data-a="guide_click"><b>My Buyer's Guide</b><span>Download →</span></a>` : ""}
      ${!isBuy ? `<a class="guide" href="/guides/sellers-guide.pdf" target="_blank" rel="noopener" data-a="guide_click"><b>My Seller's Guide</b><span>Download →</span></a>` : ""}</section>` : "";

    $app.innerHTML = `
    <div class="res fade">
      <div class="band" role="img" aria-label="Michael Waddell in a client's kitchen"></div>
      <div class="rwrap">
        <div class="rhead">${head}</div>
        ${secs.join("")}
        <section class="hand" data-sec="${idx + 1}" data-key="handoff">
          <div class="hp" role="img" aria-label="Michael Waddell"></div>
          <div class="ht"><span class="kick">${hk}</span><h3>${esc(hh)}</h3><p>${esc(hp)}</p>
          <div class="acts">${acts}</div>
          <p class="sig">Michael Waddell · REAL Broker · 780-906-5634</p></div>
        </section>
        ${guides}
        <div class="again"><button id="again">Start over</button></div>
      </div>
    </div>`;

    $app.querySelectorAll("[data-a]").forEach(el => el.addEventListener("click", () => { const ev = el.dataset.a; T.step(ev, null, true); mark(ev); }));
    $app.querySelectorAll("[data-l]").forEach(el => el.addEventListener("click", () => { T.step("listing_click", null, true); mark("listing_click"); }));
    $app.querySelectorAll("[data-s]").forEach(el => el.addEventListener("click", () => { T.step("search_click", null, true); mark("search_click"); }));
    document.getElementById("again").onclick = () => { S = fresh(); go("intro"); };
    const all = $app.querySelectorAll("[data-sec]");
    all.forEach(el => {
      T.whenSeen(el, "r_" + el.dataset.key);
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { mark("seen2", { i: +el.dataset.sec }); io.disconnect(); } }), { threshold: .4 });
        io.observe(el);
      }
    });
  }

  /* test hook used by the offline preview file only */
  window.__wb = { set(st) { S = Object.assign(fresh(), st); if (S.screen === "result") S.result = null; save(); render(); window.scrollTo(0, 0); }, reset() { S = fresh(); go("intro"); } };
  render();
})();
