// Home dashboard in the StudyZen style: greeting, a "continue" card, stat tiles, today's plan with progress rings,
// this week's activity, and the branches.  await dv.view("_Scripts/zenhome")
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const [act, CH, FIELDS] = await Promise.all([rj("_Data/activity.json", []), rj("_Data/chapters.json", {}), rj("_Data/fields.json", [])]);
  const root = dv.container.createDiv({ cls: "zn" });
  const now = new Date(), day0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const dkey = t => new Date(t).toDateString();
  const today = act.filter(a => a.t >= day0);
  // this week (Mon..Sun)
  const wd = (now.getDay() + 6) % 7, wk0 = day0 - wd * 864e5;
  const week = act.filter(a => a.t >= wk0);
  const lastWk = act.filter(a => a.t >= wk0 - 7 * 864e5 && a.t < wk0);
  const mins = arr => new Set(arr.map(a => Math.floor(a.t / 6e4))).size; // minutes with activity
  const acc = arr => arr.length ? Math.round(100 * arr.reduce((s, a) => s + (Number(a.s) || 0), 0) / arr.length) : null;
  let streak = 0; { const days = new Set(act.map(a => dkey(a.t))); let t = day0; if (!days.has(dkey(t))) t -= 864e5; while (days.has(dkey(t))) { streak++; t -= 864e5; } }
  const fmtMin = m => m >= 60 ? `${Math.floor(m / 60)}<small>h</small> ${m % 60}<small>m</small>` : `${m}<small>m</small>`;
  const delta = (a, b) => b ? Math.round(100 * (a - b) / b) : null;
  const pad = n => String(n).padStart(2, "0");
  const chPath = (n, page) => CH[n] ? `${CH[n].folder}/${pad(n)} ${page}` : "Chapters";
  const link = (path, inner, cls = "") => `<a class="internal-link ${cls}" data-href="${esc(path)}" href="#/${encodeURI(path)}">${inner}</a>`;
  // where you were
  const recent = (app.workspace.getLastOpenFiles ? app.workspace.getLastOpenFiles() : []);
  let curN = null;
  for (const p of recent) { const m = p.match(/^01 Chapters\/(\d+) /); if (m && CH[m[1]]) { curN = Number(m[1]); break; } }
  if (!curN) { const a = [...act].reverse().find(x => x.c && CH[x.c]); if (a) curN = Number(a.c); }
  const started = !!curN; if (!curN) curN = 1;
  const C = CH[curN] || { title: "Chapter 1", field: "" };
  const F = FIELDS.find(f => f.k === C.field) || { name: "", icon: "📘" };
  // per-chapter accuracy (for the weakest chapter)
  const byC = {}; for (const a of act) if (a.c != null && CH[a.c]) { const x = byC[a.c] = byC[a.c] || { n: 0, s: 0 }; x.n++; x.s += Number(a.s) || 0; }
  const weak = Object.entries(byC).filter(([, x]) => x.n >= 5).sort((a, b) => a[1].s / a[1].n - b[1].s / b[1].n)[0];
  const todayC = today.filter(a => Number(a.c) === curN).length;
  // greeting
  const h = now.getHours(), hello = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  const nm = (localStorage.getItem("oc-share-name") || "").trim();
  const ring = (pct, col) => { const r = 19, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct)); return `<svg class="zn-ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="${r}" class="zn-ring-bg"/><circle cx="24" cy="24" r="${r}" stroke="${col}" stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 24 24)"/><text x="24" y="28">${Math.round(p * 100)}%</text></svg>`; };
  const plan = [
    { icon: "⚡", col: "#8b7bff", t: "Daily 10", meta: ["10 questions", "Mixed"], path: "Daily 10", pct: Math.min(1, today.length / 10) },
    { icon: "📖", col: "#5aa9ff", t: `Read: ${C.title}`, meta: [F.name || "Notes", "Learn"], path: chPath(curN, CH[curN] && CH[curN].simple ? "Simple Notes" : "Source Notes"), pct: started ? 0.5 : 0 },
    { icon: "🃏", col: "#3ecf9b", t: `Flashcards: ${C.title}`, meta: ["20 cards", "Recall"], path: chPath(curN, "Flashcards"), pct: Math.min(1, todayC / 20) },
    { icon: "🎯", col: "#ffb547", t: `Practice questions: ${C.title}`, meta: ["15 min", "Practise"], path: chPath(curN, "Practice Questions"), pct: Math.min(1, todayC / 30) },
  ];
  if (weak) plan.push({ icon: "🩹", col: "#ff6b8b", t: `Fix your weakest topic: ${CH[weak[0]].title}`, meta: [`${Math.round(100 * weak[1].s / weak[1].n)}% so far`, "Review"], path: chPath(Number(weak[0]), "Trainers"), pct: weak[1].s / weak[1].n });
  const done = plan.filter(p => p.pct >= 1).length;
  // week chart
  const perDay = Array.from({ length: 7 }, (_, i) => week.filter(a => a.t >= wk0 + i * 864e5 && a.t < wk0 + (i + 1) * 864e5).length);
  const mx = Math.max(10, ...perDay);
  const bars = perDay.map((v, i) => `<div class="zn-bar${i === wd ? " is-today" : ""}" title="${v} answers"><i style="height:${Math.max(4, 100 * v / mx)}%"></i><span>${"MTWTFSS"[i]}</span></div>`).join("");
  // branches
  const touched = new Set(act.map(a => Number(a.c)));
  const branches = FIELDS.map(f => {
    const ns = Object.keys(CH).filter(n => CH[n].field === f.k);
    if (!ns.length) return "";
    const first = Math.min(...ns.map(Number)), p = ns.filter(n => touched.has(Number(n))).length / ns.length;
    return link(chPath(first, CH[first].simple ? "Simple Notes" : "Source Notes"), `<span class="zn-br-i">${f.icon}</span><b>${esc(f.name)}</b><em>${ns.length} topics</em><div class="zn-br-bar"><i style="width:${Math.round(100 * p)}%"></i></div>`, "zn-br");
  }).join("");
  const tile = (icon, val, lab, d, col) => `<div class="zn-tile" style="--c:${col}"><div class="zn-tile-h"><span>${icon}</span>${d == null ? "" : `<em class="${d < 0 ? "is-down" : ""}">${d > 0 ? "+" : ""}${d}%</em>`}</div><b>${val}</b><small>${lab}</small></div>`;
  root.innerHTML = `
  <div class="zn-hello"><div class="zn-av">${esc((nm || "E")[0].toUpperCase())}</div><div><small>${hello}!</small><h2>${esc(nm || "Engineer")}</h2></div>
    ${link("Progress", "🏆", "zn-iconbtn")}</div>
  <div class="zn-hero">
    <div class="zn-hero-l"><span class="zn-chip">${F.icon || "📘"} ${esc(F.name || "Start here")}</span>
      <h3>${esc(C.title)}</h3>
      <p>${started ? "Today's focus" : "Your first topic"}: ${done} of ${plan.length} tasks done</p>
      <div class="zn-prog"><i style="width:${Math.round(100 * done / plan.length)}%"></i></div>
      ${link(chPath(curN, CH[curN] && CH[curN].simple ? "Simple Notes" : "Source Notes"), started ? "Continue learning" : "Start learning", "zn-btn")}
    </div>
    <div class="zn-hero-art" aria-hidden="true"><svg viewBox="0 0 160 130"><defs><linearGradient id="zg1" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#a99bff"/><stop offset="1" stop-color="#6b5cf0"/></linearGradient><linearGradient id="zg2" x1="0" x2="1"><stop offset="0" stop-color="#ff8aa0"/><stop offset="1" stop-color="#ff5d7a"/></linearGradient></defs>
      <rect x="18" y="72" width="104" height="26" rx="6" fill="url(#zg2)"/><rect x="22" y="76" width="96" height="6" rx="3" fill="#fff" opacity=".85"/>
      <rect x="28" y="44" width="104" height="28" rx="6" fill="url(#zg1)"/><rect x="32" y="48" width="96" height="6" rx="3" fill="#fff" opacity=".85"/>
      <g transform="translate(120 30)"><circle r="20" fill="#ffd35c"/><g fill="#ffd35c">${Array.from({ length: 8 }, (_, i) => `<rect x="-4" y="-27" width="8" height="10" rx="2" transform="rotate(${i * 45})"/>`).join("")}</g><circle r="8" fill="#6b5cf0"/></g>
      <rect x="40" y="100" width="80" height="8" rx="4" fill="#000" opacity=".18"/></svg></div>
  </div>
  <div class="zn-tiles">
    ${tile("⏱️", fmtMin(mins(week)), "Study time this week", delta(mins(week), mins(lastWk)), "#8b7bff")}
    ${tile("✅", week.length.toLocaleString("en-GB"), "Answers this week", delta(week.length, lastWk.length), "#5aa9ff")}
    ${tile("🎯", acc(week) == null ? "–" : acc(week) + "<small>%</small>", "Accuracy", null, "#3ecf9b")}
    ${tile("🔥", streak, "Day streak", null, "#ffb547")}
  </div>
  <div class="zn-grid">
    <section class="zn-card"><div class="zn-h"><h3>Today's Plan</h3>${link("Revision Planner", "See all", "zn-more")}</div>
      ${plan.map(p => link(p.path, `<span class="zn-pi" style="--c:${p.col}">${p.icon}</span><span class="zn-pt"><b>${esc(p.t)}</b><em>⏱ ${esc(p.meta[0])} · ${esc(p.meta[1])}</em></span>${ring(p.pct, p.col)}`, "zn-plan")).join("")}
      <div class="zn-tip"><span>🤖</span><div><b>EngRev tip</b><p>${streak >= 2 ? `You're on a ${streak}-day streak. Keep it going with the Daily 10.` : "Short daily sessions beat long cramming. Start with the Daily 10, then one chapter."}</p></div></div>
    </section>
    <section class="zn-card"><div class="zn-h"><h3>This week</h3>${link("All-Time Stats", "Overview", "zn-more")}</div>
      <div class="zn-bars">${bars}</div>
      <div class="zn-h zn-h2"><h3>Branches</h3>${link("Chapters", "All topics", "zn-more")}</div>
      <div class="zn-brs">${branches}</div>
    </section>
  </div>`;
}
