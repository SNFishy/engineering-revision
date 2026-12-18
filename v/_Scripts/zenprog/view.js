// Progress overview, StudyZen style: Day / Week / Month / All time, study-time chart, streak ring, day dots, totals, every trainer and badges.
// Needs, earlier on the page: dv.view("_Scripts/decks", {silent: true}) and dv.view("_Scripts/game", {silent: true}).
//   await dv.view("_Scripts/zenprog", {trainers: [[key, page, emoji, about, group, pool], ...], totals: {qbank, chq, chapters, papers, minis}})
//   On Progress it follows the branch switcher (oc-field). With {ch: n} it is one chapter's stats, with its 40 chapter trainers.
if (typeof dv !== "undefined") {
  const ad = app.vault.adapter;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rj = async (p, d) => { try { if (await ad.exists(p)) return JSON.parse(await ad.read(p)); } catch (e) {} return d; };
  const T = (input && input.trainers) || [], TOT = (input && input.totals) || {};
  const CT_STATIC = [["recall","flip","🃏","Flashcard flip"],["recall","cardmc","🎴","Card quiz"],["recall","revcard","🔄","Reverse cards"],["recall","termdef","📖","Term → meaning"],["recall","defterm","🔤","Meaning → term"],["recall","typeterm","⌨️","Type the term"],["recall","truefalse","⚖️","True or false"],["recall","match","🔗","Match-up"],["recall","gap","✏️","Fill the gap"],["recall","speed","⚡","60-second blitz"],
    ["exam","mcqh","❓","MCQ sprint"],["exam","mcqall","🗂️","Full MCQ bank"],["exam","written","📝","Written answers"],["exam","worked","📐","Worked problems"],["exam","calcpaper","🧾","Calculation section"],["exam","timed","⏱️","Timed section"],["exam","hard","🔥","Hard questions"],["exam","pickans","🎯","Pick the right answer"],["exam","minitest","🧪","Mini test"],["exam","redo","🔁","Redo my mistakes"],
    ["think","mistake","🚫","Spot the mistake"],["think","oddone","🧩","Odd one out"],["think","section","🗺️","Where does it go?"],["think","explain","💬","Explain it"],["think","thisthat","↔️","This or that"],["think","blurt","🧠","Blurt it"],["think","whichch","📚","Which chapter?"],["think","explgap","🧷","Complete the explanation"],["think","intruder","🕵️","Mark-scheme intruder"],["think","mixed","🎲","Mixed bag"]];
  const CHN = input && input.ch ? Number(input.ch) : null, nn = n => String(n).padStart(2, "0");
  const [ACT, FOCUS, ep, CHS, FLD, CTR, RD, CHQ] = await Promise.all([rj("_Data/activity.json", []), rj("_Data/focus.json", []), rj("_Data/exam-prep.json", {}), rj("_Data/chapters.json", {}), rj("_Data/fields.json", []), rj("_Data/ctrain.json", {}), rj("_Data/reading.json", {}), rj("_Data/chq-results.json", {})]);
  let field = CHN ? (CHS[CHN] || {}).field : (localStorage.getItem("oc-field") || "all");
  if (field !== "all" && !FLD.some(f => f.k === field)) field = "all";
  let act = ACT, focus = FOCUS, S = null;
  const scopeTo = () => {
    S = CHN ? new Set([CHN]) : field === "all" ? null : new Set(Object.keys(CHS).map(Number).filter(n => CHS[n].field === field));
    act = S ? ACT.filter(a => a && S.has(Number(a.c))) : ACT; focus = S ? [] : FOCUS;
  };
  scopeTo();
  const sumCh = k => [...(S || Object.keys(CHS).map(Number))].reduce((s, n) => s + Number((CHS[n] || {})[k] || 0), 0);
  const G = window.OCG, I = (id, s) => G ? G.icon(id, s) : "";
  const link = (path, inner, cls = "") => `<a class="internal-link ${cls}" data-href="${esc(path)}" href="#/${encodeURI(path)}">${inner}</a>`;
  const fmt = n => Number(n || 0).toLocaleString("en-GB");
  const DAY = 864e5, D0 = new Date(); D0.setHours(0, 0, 0, 0); const today = D0.getTime();
  const dayOf = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const Gm = window.ocGame ? await window.ocGame.compute().catch(() => null) : null;
  let cs = { total: 0, learned: 0, mature: 0, due: 0 };
  if (window.ocDecks) { try { for (const c of await window.ocDecks.all()) { cs.total += c.n || 1; if (c.known && !c.sr) cs.learned += c.n || 1; if (!c.sr && c.kdue) { if (c.kiv >= 21) cs.mature++; if (c.kdue <= Date.now()) cs.due++; } for (const m of (c.sr || "").matchAll(/!(\d{4}-\d\d-\d\d),(\d+),\d+/g)) { cs.learned++; if (+m[2] >= 21) cs.mature++; if (new Date(m[1] + "T00:00:00").getTime() <= today) cs.due++; } } } catch (e) {} }
  const papers = []; for (const [p, slots] of Object.entries(ep.papers || {})) for (const x of Object.values(slots)) if (x && x.t) { const m = String(x.s || "").match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+)/); papers.push({ t: x.t, v: m ? m[1] / m[2] : null }); }
  let perDay, allDays, best, cur, start;
  const days0 = () => {
  perDay = {}; for (const a of act) perDay[dayOf(a.t)] = (perDay[dayOf(a.t)] || 0) + 1; for (const f of focus) perDay[dayOf(f.t)] = (perDay[dayOf(f.t)] || 0) + 1;
  allDays = Object.keys(perDay).map(Number).sort((a, b) => a - b);
  best = 0; let run = 0; allDays.forEach((d, i) => { run = i && Math.round((d - allDays[i - 1]) / DAY) === 1 ? run + 1 : 1; best = Math.max(best, run); });
  cur = 0; for (let d = perDay[today] ? today : today - DAY; perDay[d]; d -= DAY) cur++;
  start = allDays[0] || today;
  };
  days0();
  const GROUPS = ["Recall", "Understanding", "Calculation", "Exam Practice"], GC = { "Recall": 0, "Understanding": 1, "Calculation": 2, "Exam Practice": 3 };
  let range = localStorage.getItem("oc-prog-range") || "All time", grp = localStorage.getItem("oc-prog-grp") || "Recall";
  const root = dv.container.createDiv({ cls: "zg" + (CHN ? " is-ch" : "") });
  const minsIn = (a, b) => new Set(act.filter(x => x.t >= a && x.t < b).map(x => Math.floor(x.t / 6e4))).size + focus.filter(f => f.t >= a && f.t < b).reduce((s, f) => s + (f.min || 0), 0);
  const hm = m => m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`;
  const ago = t => { if (!t) return "–"; const d = Math.round((today - dayOf(t)) / DAY); return d <= 0 ? "today" : d === 1 ? "yesterday" : d < 7 ? `${d} days ago` : d < 14 ? "last week" : new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); };
  const paint = () => {
    const now = Date.now(), wk0 = today - ((D0.getDay() + 6) % 7) * DAY, mo0 = new Date(D0.getFullYear(), D0.getMonth(), 1).getTime();
    const from = range === "Day" ? today : range === "Week" ? wk0 : range === "Month" ? mo0 : 0;
    const ev = act.filter(a => a.t >= from), sc = ev.filter(a => a.s != null), acc = sc.length ? Math.round(100 * sc.reduce((s, a) => s + Number(a.s), 0) / sc.length) : null;
    const days = new Set(ev.map(a => dayOf(a.t))).size, mins = minsIn(from, now + 1);
    // chart buckets
    let buckets = [];
    if (range === "Day") buckets = Array.from({ length: 8 }, (_, i) => [today + i * 3 * 36e5, today + (i + 1) * 3 * 36e5, `${String(i * 3).padStart(2, "0")}:00`, Date.now() >= today + i * 3 * 36e5 && Date.now() < today + (i + 1) * 3 * 36e5]);
    else if (range === "Week") buckets = Array.from({ length: 7 }, (_, i) => [wk0 + i * DAY, wk0 + (i + 1) * DAY, "MTWTFSS"[i], wk0 + i * DAY === today]);
    else if (range === "Month") { const dim = new Date(D0.getFullYear(), D0.getMonth() + 1, 0).getDate(); for (let w = 0; w * 7 < dim; w++) { const a = mo0 + w * 7 * DAY, b = Math.min(mo0 + Math.min(dim, (w + 1) * 7) * DAY); buckets.push([a, b, `${w * 7 + 1}–${Math.min(dim, (w + 1) * 7)}`, today >= a && today < b]); } }
    else { const s = new Date(start), n = Math.max(4, (D0.getFullYear() - s.getFullYear()) * 12 + D0.getMonth() - s.getMonth() + 2); const first = new Date(D0.getFullYear(), D0.getMonth() - Math.min(n, 12) + 2, 1); for (let i = 0; i < Math.min(n, 12); i++) { const a = new Date(first.getFullYear(), first.getMonth() + i, 1).getTime(), b = new Date(first.getFullYear(), first.getMonth() + i + 1, 1).getTime(); buckets.push([a, b, new Date(a).toLocaleDateString("en-GB", { month: "short" }), today >= a && today < b]); } }
    const vals = buckets.map(([a, b]) => minsIn(a, b)), mx = Math.max(1, ...vals);
    const big = mins >= 60 ? `${Math.floor(mins / 60)}<small>h</small> ${mins % 60}<small>m</small>` : `${mins}<small>m</small>`;
    const sinceTxt = range === "All time" ? (allDays.length ? `Since you started · ${new Date(start).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : "Nothing logged yet") : range === "Day" ? "Today" : range === "Week" ? "This week" : "This month";
    // streak ring
    const r = 46, c = 2 * Math.PI * r, f = best ? Math.min(1, cur / best) : 0;
    // last 49 days of dots
    const dmx = Math.max(1, ...Object.values(perDay));
    const dots = Array.from({ length: 49 }, (_, i) => { const d = today - (48 - i) * DAY, n = perDay[d] || 0, l = n === 0 ? 0 : n <= dmx * .25 ? 1 : n <= dmx * .5 ? 2 : n <= dmx * .75 ? 3 : 4; return `<i class="l${l}" title="${new Date(d).toLocaleDateString("en-GB")}: ${n}"></i>`; }).join("");
    const cnt = k => act.filter(a => a.k === k).length, qset = k => new Set(act.filter(a => a.k === k && a.q != null).map(a => a.q)).size;
    const chs = new Set(act.filter(a => a.c != null).map(a => Number(a.c))).size;
    const bestP = papers.filter(p => p.v != null).sort((a, b) => b.v - a.v)[0];
    // reading + chapter trainers, for whatever is in scope (all chapters, one branch, or one chapter)
    const ns = S ? [...S] : Object.keys(CHS).map(Number), ct = ns.flatMap(n => Object.entries(CTR).filter(([k]) => k.startsWith(nn(n) + ":")).map(([, r]) => r));
    const ctN = ct.reduce((s, r) => s + (r.n || 0), 0), ctOk = ct.reduce((s, r) => s + (r.ok || 0), 0), ctBest = ct.reduce((m, r) => Math.max(m, r.best || 0), 0);
    const readN = ns.reduce((s, n) => s + Object.keys(((RD[nn(n)] || {}).secs) || {}).length, 0);
    const simN = ns.reduce((s, n) => s + Object.keys(((RD[nn(n)] || {}).simple) || {}).length, 0);
    const TK = (ep.topics || {}).OC || {}, ticks = ns.reduce((s, n) => s + ["Source", "Simple", "Trainers", "Cards", "Questions", "Paper"].filter(c => TK[`${nn(n)}|${c}`]).length, 0);
    let tiles;
    if (!S) tiles = [[hm(mins), "studied"], [days, "days studied"], [fmt(ev.length), "things done"], [acc == null ? "–" : acc + "%", "accuracy"],
      [`${best} day${best === 1 ? "" : "s"}`, `best streak · now ${cur}`], [Gm ? `Level ${Gm.lv.L}` : "Level 0", Gm ? `${esc(Gm.lv.title)} · ${fmt(Gm.xp)} XP` : "0 XP"],
      [`${fmt(cs.learned)} / ${fmt(cs.total)}`, `flashcards learned · ${cs.mature} mature · ${cs.due} due`], [`${fmt(qset("qbank") || cnt("qbank"))} / ${fmt(TOT.qbank)}`, "Question Bank answered"],
      [`${fmt(cnt("chq"))} / ${fmt(TOT.chq)}`, "chapter questions tried"], [`${papers.length} / ${fmt(TOT.papers)}`, `papers sat${bestP ? ` · best ${Math.round(100 * bestP.v)}%` : ""}`],
      [`${cnt("mini")} / ${fmt(TOT.minis)}`, `mini papers marked · ${cnt("mock")} mock${cnt("mock") === 1 ? "" : "s"}`], [`${chs} / ${fmt(TOT.chapters)}`, "chapters practised"],
      [`${fmt(readN)} / ${fmt(sumCh("srcsecs"))}`, "textbook sections read"], [`${fmt(simN)} / ${fmt(sumCh("simsecs"))}`, "Simple Notes sections read"],
      [`${fmt(ct.length)} / ${fmt(ns.length * 40)}`, "chapter trainers used"], [fmt(ctN), `trainer answers${ctN ? ` · ${Math.round(100 * ctOk / ctN)}% right` : ""}`],
      [`${ticks} / ${fmt(ns.length * 6)}`, "study ticks"], [ctBest ? ctBest + "%" : "–", "best trainer round"], [ago(act.length ? act[act.length - 1].t : null), "last studied"],
      [`${ns.filter(n => TK[`${nn(n)}|Simple`] || ((CHS[n] || {}).simsecs && Object.keys(((RD[nn(n)] || {}).simple) || {}).length >= CHS[n].simsecs)).length} / ${fmt(ns.length)}`, "Simple Notes finished"],
      [`${new Set(act.filter(a => a.c != null && CHS[a.c]).map(a => CHS[a.c].field)).size} / ${FLD.length}`, "branches started"], [Gm ? Gm.B.filter(b => b.tier > 0).length : 0, "badges started"], [Gm ? Gm.A.filter(a => a.ok).length : 0, "achievements"], [cnt("redo"), "mistakes redone"]];
    else {
      const chqT = Object.values(CHQ).filter(r => r && S.has(Number(r.ch))).length;
      const last = act.length ? act[act.length - 1].t : null;
      tiles = [[hm(mins), "studied"], [days, "days studied"], [fmt(ev.length), "things done"], [acc == null ? "–" : acc + "%", "accuracy"],
        [`${best} day${best === 1 ? "" : "s"}`, `best streak · now ${cur}`], [ago(last), "last studied"],
        [`${fmt(cnt("cards"))} / ${fmt(sumCh("cards"))}`, "flashcard reviews · cards"], [`${fmt(chqT)} / ${fmt(sumCh("questions"))}`, "chapter questions tried"],
        [`${ct.length} / ${ns.length * 40}`, "chapter trainers used"], [fmt(ctN), `trainer answers${ctN ? ` · ${Math.round(100 * ctOk / ctN)}% right` : ""}${ctBest ? ` · best ${ctBest}%` : ""}`],
        [`${fmt(readN)} / ${fmt(sumCh("srcsecs"))}`, "textbook sections read"], [`${fmt(simN)} / ${fmt(sumCh("simsecs"))}`, "Simple Notes sections read"], [`${ticks} / ${ns.length * 6}`, "study ticks"], [fmt(qset("qbank") || cnt("qbank")), "Question Bank answers"],
        CHN ? [cnt("redo"), "mistakes redone"] : [`${chs} / ${ns.length}`, "chapters practised"], [cnt("mini") + cnt("mock"), "mini papers and mocks"]];
    }
    // every trainer
    const CAT = { recall: "Recall", exam: "Exam Practice", calc: "Calculation", think: "Understanding" };
    let chActs = null; if (CHN) { try { chActs = JSON.parse(localStorage.getItem("ct-acts-" + nn(CHN)) || "null"); } catch (e) {} if (!chActs) chActs = CT_STATIC.concat(Object.keys(CTR).filter(k => k.startsWith(nn(CHN) + ":")).map(k => k.split(":").slice(1).join(":")).filter(id => !CT_STATIC.some(x => x[1] === id)).map(id => ["calc", id, "🧮", id.replace(/^gen:/, "").replace(/[-_]/g, " ")])); }
    const rows = CHN ? chActs.filter(x => CAT[x[0]] === grp).map(([cat, id, emo, name]) => { const r = CTR[`${nn(CHN)}:${id}`] || {};
      return { k: id, page: `${nn(CHN)} Trainers`, name, emo, g: CAT[cat], pool: 0, n: r.n || 0, a: r.n ? Math.round(100 * r.ok / r.n) : null, tried: r.runs || 0, best: r.best, last: r.last || null }; })
    : T.filter(t => t[4] === grp).map(([k, page, emo, about, g, pool]) => {
      const e = ev.filter(a => a.k === k), s = e.filter(a => a.s != null), a = s.length ? Math.round(100 * s.reduce((x, y) => x + Number(y.s), 0) / s.length) : null;
      const tried = pool ? Math.min(pool, new Set(act.filter(x => x.k === k).map(x => x.q != null ? x.q : x.t)).size) : 0, last = e.length ? e[e.length - 1].t : null;
      return { k, page, name: page, emo, g, pool, n: e.length, a, tried, last };
    });
    const gev = CHN ? ev.filter(a => a.k === "trainer") : ev.filter(a => T.some(t => t[0] === a.k)), gsc = gev.filter(a => a.s != null);
    const usedN = CHN ? Object.keys(CTR).filter(k => k.startsWith(nn(CHN) + ":")).length : new Set(gev.map(a => a.k)).size, NT = CHN ? 40 : T.length;
    const chT = CHN ? Object.entries(CTR).filter(([k]) => k.startsWith(nn(CHN) + ":")).reduce((o, [, r]) => ({ n: o.n + (r.n || 0), ok: o.ok + (r.ok || 0) }), { n: 0, ok: 0 }) : null;
    const accCol = a => a == null ? "" : a >= 75 ? "is-good" : a >= 50 ? "is-mid" : "is-bad";
    const B = Gm ? [...Gm.B].filter(b => !b.chapter).sort((a, b) => (b.tier - a.tier) || (b.v / (b.next || 1)) - (a.v / (a.next || 1))).slice(0, 5) : [];
    const TIER = [["Locked", "#e9e7f5", "#bdb8dc"], ["Bronze", "#f3b680", "#c26b2c"], ["Silver", "#dfe3ea", "#8e96a3"], ["Gold", "#ffd76a", "#e0a21e"], ["Platinum", "#b9b0ff", "#7c6cf0"], ["Diamond", "#9be7ff", "#3aa6d8"]];
    root.innerHTML = `
    ${CHN ? "" : `<div class="zg-head"><small>Overview</small><h1>Your progress</h1></div>
    <div class="zg-br">${[{ k: "all", name: "All branches" }].concat(FLD).map(f => `<button data-fk="${f.k}" class="${f.k === field ? "is-on" : ""}">${window.OCNav && OCNav.BRI ? OCNav.BRI(f.k, 13) : ""}<span>${esc(f.name)}</span></button>`).join("")}</div>`}
    <div class="zg-seg">${["Day", "Week", "Month", "All time"].map(x => `<button data-r="${x}" class="${x === range ? "is-on" : ""}">${x}</button>`).join("")}</div>
    <div class="zg-top">
      <div class="zg-card zg-time"><div class="zg-time-h"><div><div class="zg-big">${big}</div><span>${sinceTxt}</span></div><em>${days} study day${days === 1 ? "" : "s"}</em></div>
        <div class="zg-bars">${buckets.map(([a, b, l, on], i) => `<div class="${on ? "is-on" : ""}" title="${hm(vals[i])}"><i style="height:${Math.max(4, 100 * vals[i] / mx)}%"></i><span>${l}</span></div>`).join("")}</div></div>
      <div class="zg-card zg-streak"><svg viewBox="0 0 120 120"><defs><linearGradient id="zgr" x1="0" x2="1"><stop offset="0" stop-color="#8b7cf6"/><stop offset="1" stop-color="#2dd4bf"/></linearGradient></defs><circle cx="60" cy="60" r="${r}" class="bg"/><circle cx="60" cy="60" r="${r}" class="fg" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 60 60)"/><text x="60" y="71">${cur}</text></svg><span>day streak<br>best ${best}</span></div>
      <div class="zg-card zg-dots"><span>Every day, last 7 weeks</span><div>${dots}</div></div>
    </div>
    <div class="zg-tot">${tiles.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>
    <div class="zg-card zg-trt">
      <div class="zg-trt-h"><h2>Every ${CHN ? "chapter " : ""}trainer · ${range}${!CHN && S ? " · " + esc((FLD.find(f => f.k === field) || {}).name || "") : ""}</h2><div class="zg-seg is-small">${GROUPS.map(g => `<button data-g="${g}" class="${g === grp ? "is-on" : ""}">${g}</button>`).join("")}</div></div>
      <div class="zg-sum"><div><b>${usedN}<small>/${NT}</small></b><span>trainers used</span></div><div><b>${fmt(CHN ? chT.n : gev.length)}</b><span>answers marked</span></div><div><b>${CHN ? (chT.n ? Math.round(100 * chT.ok / chT.n) + "%" : "–") : gsc.length ? Math.round(100 * gsc.reduce((s, a) => s + Number(a.s), 0) / gsc.length) + "%" : "–"}</b><span>overall accuracy</span></div></div>
      <div class="zg-row zg-rh"><span></span><span>Trainer</span><span>Answers</span><span>${CHN ? "Rounds · best" : S ? "Tried" : "Tried of pool"}</span><span>Accuracy</span><span>Last used</span></div>
      ${rows.map(x => link(x.page, `${G ? G.tile(x.emo, GC[x.g], 16, "zg-ti") : ""}<b>${esc(x.name)}</b><span class="zg-n">${fmt(x.n)}</span><span class="zg-pool">${CHN ? `<span class="zg-bar"><i style="width:${x.best || 0}%"></i></span><small>${x.tried} round${x.tried === 1 ? "" : "s"}${x.best != null ? ` · best ${x.best}%` : ""}</small>` : S ? `<small>${fmt(x.tried)} tried</small>` : `<span class="zg-bar"><i style="width:${x.pool ? Math.min(100, 100 * x.tried / x.pool) : 0}%"></i></span><small>${fmt(x.tried)} / ${fmt(x.pool)}</small>`}</span><span class="zg-acc ${accCol(x.a)}">${x.a == null ? "–" : x.a + "%"}</span><span class="zg-last">${ago(x.last)}</span>`, "zg-row" + (x.n ? "" : " is-off"))).join("")}
    </div>
    ${CHN ? "" : `<div class="zg-sec"><h2>More progress pages</h2></div>
    <div class="zg-more">${[["All-Time Stats", "e-chart", 4, "Everything, all time"], ["Quests and Records", "g-map", 5, "Quests and bests"], ["Badges", "g-medal", 6, "Bronze to diamond"], ["Weak Spots", "i-flame", 0, "Where marks are lost"], ["Progress Report", "g-swap", 1, "This week vs last"], ["Focus Timer", "g-timer", 2, "Timed sessions"], ["Study Plan", "g-compass", 3, "What to do next"], ["Revision Planner", "g-day", 4, "Daily plan to a goal date"]]
      .map(([p, ic, ci, d]) => link(p, `<span class="oc-gi" style="background:${G ? G.grad(ci) : ""}">${I(ic, 20)}</span><div><b>${p}</b><span>${d}</span></div>`, "zg-mc")).join("")}</div>`}
    ${B.length && !CHN ? `<div class="zg-sec"><h2>Badges</h2>${link("Badges", "All badges")}</div><div class="zg-badges">${B.map(b => { const t = TIER[Math.min(5, b.tier)]; return link("Badges", `<span class="zg-medal" style="background:radial-gradient(circle at 35% 30%, ${t[1]}, ${t[2]})">${G ? I(G.id(b.icon), 24) : b.icon}</span><b>${esc(b.name)}</b><span>${b.tier ? `${t[0]} · ${fmt(Math.round(b.total || b.v))}${b.unit || ""}` : "Locked"}</span>`, "zg-badge"); }).join("")}</div>` : ""}`;
  };
  paint();
  const onF = e => { if (!document.body.contains(root)) { window.removeEventListener("oc-field", onF); return; } if (CHN) return; field = e.detail || "all"; scopeTo(); days0(); paint(); };
  window.addEventListener("oc-field", onF);
  root.addEventListener("click", e => {
    const r = e.target.closest("[data-r]"); if (r) { range = r.dataset.r; localStorage.setItem("oc-prog-range", range); paint(); return; }
    const g = e.target.closest("[data-g]"); if (g) { grp = g.dataset.g; localStorage.setItem("oc-prog-grp", grp); paint(); return; }
    const f = e.target.closest("[data-fk]"); if (f) { if (window.OCNav && OCNav.setField) OCNav.setField(f.dataset.fk); else { field = f.dataset.fk; scopeTo(); days0(); paint(); } }
  });
}
