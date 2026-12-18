// Home, StudyZen style: greeting, "continue where you left off", four pastel stat tiles, today's plan with rings, and the branches.
// Needs, earlier on the page: dv.view("_Scripts/decks", {silent: true}) and dv.view("_Scripts/game", {silent: true}).  await dv.view("_Scripts/zenhome")
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const [act, CH, FIELDS, focus] = await Promise.all([rj("_Data/activity.json", []), rj("_Data/chapters.json", {}), rj("_Data/fields.json", []), rj("_Data/focus.json", [])]);
  const G = window.OCG, I = (id, s) => G ? G.icon(id, s) : "";
  const root = dv.container.createDiv({ cls: "zh" });
  const DAY = 864e5, now = new Date(), day0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const wd = (now.getDay() + 6) % 7, wk0 = day0 - wd * DAY;
  const dkey = t => new Date(t).toDateString();
  // study minutes: minutes with any activity, plus focus-timer minutes
  const mins = (a, b) => new Set(act.filter(x => x.t >= a && x.t < b).map(x => Math.floor(x.t / 6e4))).size + focus.filter(f => f.t >= a && f.t < b).reduce((s, f) => s + (f.min || 0), 0);
  const mWeek = mins(wk0, day0 + DAY), mLast = mins(wk0 - 7 * DAY, wk0);
  const days = new Set(act.map(a => dkey(a.t)));
  let streak = 0; { let t = day0; if (!days.has(dkey(t))) t -= DAY; while (days.has(dkey(t))) { streak++; t -= DAY; } }
  let best = 0; { const ds = [...days].map(d => new Date(d).getTime()).sort((a, b) => a - b); let run = 0; ds.forEach((d, i) => { run = i && Math.round((d - ds[i - 1]) / DAY) === 1 ? run + 1 : 1; best = Math.max(best, run); }); }
  // flashcards due
  let due = 0, cardsTotal = 0;
  if (window.ocDecks) { try { const cards = await window.ocDecks.all(); for (const c of cards) { cardsTotal += c.n || 1; if (!c.sr && c.kdue && c.kdue <= Date.now()) due++; for (const m of (c.sr || "").matchAll(/!(\d{4}-\d\d-\d\d),/g)) if (new Date(m[1] + "T00:00:00").getTime() <= day0) due++; } } catch (e) {} }
  try { localStorage.setItem("oc-due", String(due)); } catch (e) {}
  for (const x of document.querySelectorAll(".oc-bell")) x.classList.toggle("has-due", due > 0);
  const Gm = window.ocGame ? await window.ocGame.compute().catch(() => null) : null;
  // where you left off
  let seen = {}; try { seen = JSON.parse(localStorage.getItem("oc-seen") || "{}"); } catch (e) {}
  let curN = seen._last && CH[seen._last] ? Number(seen._last) : null;
  if (!curN) { const a = [...act].reverse().find(x => x.c && CH[x.c]); if (a) curN = Number(a.c); }
  const started = !!curN; if (!curN) curN = 1;
  const C = CH[curN] || { title: "Chapter 1", field: "", folder: "" };
  const fi = Math.max(0, FIELDS.findIndex(f => f.k === C.field)), F = FIELDS[fi] || { name: "", icon: "📘" };
  const pad = n => String(n).padStart(2, "0");
  const has = p => window.OCVault && C.folder ? window.OCVault.set.has(`${C.folder}/${pad(curN)} ${p}.md`) : true;
  const ORDER = [["Simple Notes", "the simple notes"], ["Source Notes", "the textbook"], ["Flashcards", "the flashcards"], ["Practice Questions", "the practice questions"], ["Trainers", "the trainers"], ["Exam Paper", "the exam paper"]].filter(([p]) => has(p));
  const got = new Set(seen[curN] || []), doneN = ORDER.filter(([p]) => got.has(p)).length, next = ORDER.find(([p]) => !got.has(p)) || ORDER[0];
  const pct = ORDER.length ? Math.round(100 * doneN / ORDER.length) : 0;
  const chPath = (n, page) => CH[n] ? `${CH[n].folder}/${pad(n)} ${page}` : "Chapters";
  const link = (path, inner, cls = "", attrs = "") => `<a class="internal-link ${cls}" data-href="${esc(path)}" href="#/${encodeURI(path)}" ${attrs}>${inner}</a>`;
  const nm = (localStorage.getItem("oc-share-name") || "").trim();
  const h = now.getHours(), hello = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  const today = act.filter(a => a.t >= day0);
  const ring = (p, col) => { const r = 19, c = 2 * Math.PI * r; p = Math.max(0, Math.min(1, p || 0)); return `<svg class="zh-ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="${r}" class="zh-ring-bg"/><circle cx="24" cy="24" r="${r}" stroke="${col}" stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 24 24)"/><text x="24" y="27.5">${Math.round(p * 100)}%</text></svg>`; };
  const dailyN = today.filter(a => a.k === "daily").length, chToday = today.filter(a => Number(a.c) === curN).length;
  const plan = [
    { g: "g-cards", p: 0, t: "Spaced review", s: due ? `${due} cards · ${Math.max(2, Math.round(due * 0.3))} min` : "Nothing due · learn new cards", path: "Spaced Review", v: due ? Math.min(1, today.filter(a => a.k === "srs" || a.k === "cards").length / due) : 1 },
    { g: "n-prac", p: 4, t: "Daily 10", s: "Mixed questions · 8 min", path: "Daily 10", v: Math.min(1, dailyN / 10) },
    { g: "g-doc", p: 2, t: `Practise: ${C.title}`, s: `${F.name || "Questions"} · 15 min`, path: chPath(curN, "Practice Questions"), v: Math.min(1, chToday / 15) },
  ];
  const art = `<svg class="zh-art" viewBox="0 0 240 240" aria-hidden="true"><defs><radialGradient id="zhg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd27a"/><stop offset=".55" stop-color="#f59e57"/><stop offset="1" stop-color="#e0592a"/></radialGradient></defs>
    <circle cx="120" cy="120" r="96" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-dasharray="2 7"/>
    <g class="zh-gear"><g fill="url(#zhg)">${Array.from({ length: 10 }, (_, i) => `<rect x="110" y="44" width="20" height="26" rx="5" transform="rotate(${i * 36} 120 120)"/>`).join("")}<circle cx="120" cy="120" r="52"/></g><circle cx="120" cy="120" r="18" fill="#6c5ce7" opacity=".85"/></g>
    <ellipse cx="120" cy="124" rx="96" ry="22" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="7" transform="rotate(-14 120 124)"/>
    <circle cx="214" cy="150" r="11" fill="#e9e5ff"/><circle cx="46" cy="40" r="4" fill="#fff"/></svg>`;
  const tile = (cls, ic, num, unit, sub, href) => link(href, `<span class="zh-ic">${I(ic, 20)}</span><b>${num}<small>${unit}</small></b><span>${sub}</span>`, "zh-stat " + cls);
  const delta = mLast ? Math.round(100 * (mWeek - mLast) / mLast) : null;
  const fcards = FIELDS.map((f, i) => {
    const ns = Object.keys(CH).map(Number).filter(n => CH[n].field === f.k).sort((a, b) => a - b);
    if (!ns.length) return "";
    const first = ns[0];
    return link(chPath(first, CH[first].simple ? "Simple Notes" : "Source Notes"), `${G ? G.tile(f.icon, i, 22, "zh-fi") : ""}<div><b>${esc(f.name)}</b><span>${ns.length} topics · ${esc((f.book || "").split(",")[0])}</span></div>`, "zh-fcard");
  }).join("");
  root.innerHTML = `
  <div class="zh-hello"><div class="zh-av">${esc((nm || "E")[0].toUpperCase())}</div><div><small>${hello}!</small><h2>${esc(nm || "Engineer")}</h2><em>${now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</em></div></div>
  <div class="zh-top">
    <div class="zh-hero">${art}
      <small>${started ? "Continue where you left off" : "Start here"}</small>
      <h3>${esc(C.title)}</h3>
      <p>Chapter ${curN} · ${esc(F.name)} · ${doneN} of ${ORDER.length} parts opened</p>
      <div class="zh-foot"><div class="zh-bar"><span>${pct}% complete · next: ${esc(next ? next[1] : "the notes")}</span><div><i style="width:${pct}%"></i></div></div>
        ${link(chPath(curN, next ? next[0] : "Simple Notes"), `${started ? "Continue" : "Start"} ${I("i-play", 16)}`, "zh-play")}</div>
    </div>
    <div class="zh-stats">
      ${tile("is-1", "i-flame", streak, streak === 1 ? " day" : " days", `Study streak · best ${best}`, "Badges")}
      ${tile("is-2", "i-bolt", Gm ? Gm.xp.toLocaleString("en-GB") : "0", " XP", Gm ? `Level ${Gm.lv.L} · ${esc(Gm.lv.title)}` : "Level 0", "Quests and Records")}
      ${tile("is-3", "i-cards", due.toLocaleString("en-GB"), " due", "Flashcards to review today", "Spaced Review")}
      ${tile("is-4", "i-star", mWeek, " min", `Studied this week${delta != null ? ` · ${delta >= 0 ? "+" : ""}${delta}%` : ""}`, "Progress Report")}
    </div>
  </div>
  <div class="zh-sec"><h2>Today's plan</h2>${link("Study Plan", "See all")}</div>
  <div class="zh-plan">${plan.map(p => link(p.path, `<span class="oc-gi zh-ti" style="background:${G ? G.grad(p.p) : "#6c5ce7"}">${I(p.g, 24)}</span><div><b>${esc(p.t)}</b><span>${esc(p.s)}</span></div>${ring(p.v, G ? G.PAL[p.p][1] : "#6c5ce7")}`, "zh-task")).join("")}</div>
  <div class="zh-sec"><h2>Branches of engineering</h2>${link("Chapters", "All topics")}</div>
  <div class="zh-fields">${fcards}</div>`;
}
