// EngRev pages and router.
(function () {
  "use strict";
  const ER = window.ER, U = ER.U, S = ER.S, esc = U.esc;
  const main = () => U.$("#page");
  const fieldPill = f => `<span class="pill fc f-${f}">${esc(ER.field(f).short)}</span>`;
  const ICON = {
    book: '<svg viewBox="0 0 24 24"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0A2 2 0 0 0 6 22h13"/></svg>',
    target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',
    layers: '<svg viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
    clip: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 11h6M9 15h4"/></svg>',
    redo: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v4h4"/></svg>',
    q: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.5v.01"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  };
  const tile = (href, ic, title, sub, cls = "", extra = "") => `<a class="tile ${cls}" href="${href}"><span class="ic">${ic}</span><span class="tx"><b>${title}</b><small>${sub}</small></span><span class="chev">›</span>${extra}</a>`;
  const homeBtn = () => `<div class="homebtn"><a class="btn gold" href="#/">⌂ Home</a></div>`;
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const setLast = (label, href) => { S.last = { label, href }; ER.save(); };

  // ---------- Home ----------
  const greet = () => { const h = new Date().getHours(); return h < 5 ? "Burning the midnight oil." : h < 12 ? "Good morning." : h < 18 ? "Good afternoon." : "Good evening."; };
  const home = () => {
    const L = ER.levelInfo(), q = ER.weekly(), d = ER.day(), due = ER.dueCards();
    const nq = q.filter(x => x.done).length;
    const shelf = ER.BADGES.filter(b => S.badges[b.id]).sort((a, b) => S.badges[b.id] < S.badges[a.id] ? -1 : 1).slice(0, 5);
    const mist = Object.keys(S.mistakes).length;
    const fieldStats = f => { const t = ER.totals().f[f.id] || { ans: 0, ok: 0 }; const ch = ER.notes[f.id] || []; const read = ch.filter(c => S.chapters[f.id + "/" + c.id]).length; return { t, ch, read, tr: (ER.trainers[f.id] || []).length }; };
    main().innerHTML = `
      <div class="continue"><b>CONTINUE</b>${S.last ? `<a href="${S.last.href}">${esc(S.last.label)}</a>` : "Nothing opened yet. Start with a field below or the Daily 10."}</div>
      <section class="hero">
        <div><div class="kicker">Engineering · CAD revision</div><h1>${greet()}</h1>
          <p>${d.daily ? "Daily 10 done today. " : "Today's Daily 10 is waiting. "}${nq}/3 weekly quests complete.${due.due.length ? " " + due.due.length + " flashcards due." : ""}</p>
          <div class="row"><a class="btn gold" href="#/daily">${ICON.star.replace("<svg", '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"')} Start Daily 10</a><a class="btn" href="#/chapters">📖 Notes</a><a class="btn" href="#/trainers">🎯 Trainers</a><a class="btn" href="#/review">🗂 Flashcards</a></div></div>
        <div class="lvl"><div class="badge">${L.lvl}<small>LEVEL</small></div><div style="flex:1"><b>${L.title}</b><div class="muted" style="font-size:13px">${S.xp.toLocaleString()} XP · ${L.need - L.into} to next</div><div class="bar"><i style="width:${L.pct}%"></i></div><div class="muted" style="font-size:12px;margin-top:8px">🔥 ${ER.streak()} day streak · ${d.ans} answered today</div></div></div>
      </section>
      <div class="grid g3" style="margin-top:14px">
        <div class="card"><div class="mini">Trophy shelf</div>${shelf.length ? `<div class="row" style="gap:14px">${shelf.map(b => `<span title="${esc(b.n + ": " + b.d)}" style="font-size:30px">${b.e}</span>`).join("")}</div><div class="muted" style="font-size:13px;margin-top:8px">${Object.keys(S.badges).length}/${ER.BADGES.length} badges · <a href="#/progress">see all</a></div>` : `<div class="muted" style="font-size:14px">Your best five badges will sit here. Earn your first by answering a question.</div>`}</div>
        <div class="card"><div class="mini">Weekly quests · ${nq}/3</div>${q.map(x => `<div class="quest ${x.done ? "done" : ""}"><span>${x.ic}</span><span>${x.n}</span><span class="n">${x.v}/${x.goal}</span></div>`).join("")}</div>
        <div class="card"><div class="mini">Today</div><div class="stats" style="grid-template-columns:repeat(3,1fr)"><div><b style="font-size:22px">${d.ans}</b><span class="muted" style="font-size:12px;display:block">answered</span></div><div><b style="font-size:22px">${pct(d.ok, d.ans)}%</b><span class="muted" style="font-size:12px;display:block">accuracy</span></div><div><b style="font-size:22px">${U.fmtTime(d.secs || 0)}</b><span class="muted" style="font-size:12px;display:block">studied</span></div></div><div class="muted" style="font-size:13px;margin-top:10px">+${d.xp} XP today</div></div>
      </div>
      <h2 class="sec">Fields</h2>
      <div class="grid">${ER.fields.map(f => { const s = fieldStats(f); return `<a class="fieldcard f-${f.id}" href="#/f/${f.id}"><span class="em">${f.em}</span><h3>${esc(f.name)}</h3><p>${esc(f.desc)}</p><div class="bar fc"><i style="width:${pct(s.read, s.ch.length)}%"></i></div><div class="st"><span>📖 ${s.read}/${s.ch.length} chapters</span><span>🎯 ${s.tr} trainers</span><span>✅ ${pct(s.t.ok, s.t.ans)}%</span></div></a>`; }).join("")}</div>
      <h2 class="sec">Review</h2>
      <div class="grid">
        ${tile("#/daily", ICON.star, "Daily 10", "10 mixed questions a day")}
        ${tile("#/review", ICON.layers, "Spaced Review", due.due.length + " due · " + due.fresh.length + " new flashcards")}
        ${tile("#/mistakes", ICON.redo, "Redo Mistakes", mist ? mist + " to fix, spaced out" : "Nothing to fix yet")}
        ${tile("#/mocks", ICON.clip, "Mock Exams", "Timed, auto-marked, grade estimate")}
      </div>
      <footer style="padding-top:40px">Notes are revision summaries, with whole chapters built from the five free textbooks listed in <a href="#/sources">Sources</a>.</footer>`;
  };

  // ---------- Field hub ----------
  const fieldHub = fid => {
    const f = ER.field(fid); if (!f) return notFound();
    const ch = ER.notes[fid] || [], tr = ER.trainers[fid] || [], qs = ER.questions[fid] || [], cards = ER.cards[fid] || [];
    const t = ER.totals().f[fid] || { ans: 0, ok: 0 };
    const due = ER.dueCards(fid);
    main().innerHTML = `<div class="f-${fid}"><div class="crumbs"><a href="#/">Home</a> › ${esc(f.name)}</div>
      <div class="kicker" style="color:var(--fc)">${f.em} Field</div><h1>${esc(f.name)}</h1><p class="muted">${esc(f.desc)}</p>
      <div class="stats" style="margin-top:14px"><div class="stat"><b>${ch.filter(c => S.chapters[fid + "/" + c.id]).length}/${ch.length}</b><span>chapters read</span></div><div class="stat"><b>${tr.filter(x => S.trainers[x.id] && S.trainers[x.id].plays).length}/${tr.length}</b><span>trainers tried</span></div><div class="stat"><b>${t.ans}</b><span>questions answered</span></div><div class="stat"><b>${pct(t.ok, t.ans)}%</b><span>accuracy</span></div></div>
      <h2 class="sec">Practise</h2><div class="grid">
        ${tile("#/qb/" + fid, ICON.q, "Question Bank", qs.length + " questions, auto-marked", "f-" + fid)}
        ${tile("#/review/" + fid, ICON.layers, "Flashcards", cards.length + " cards · " + due.due.length + " due", "f-" + fid)}
        ${tile("#/mock/" + fid, ICON.clip, "Mock Exam", "20 questions · 25 minutes", "f-" + fid)}
        ${tile("#/lookup/" + fid, ICON.search, "Glossary", cards.length + " key terms", "f-" + fid)}
      </div>
      <h2 class="sec">Notes <small>${ch.length} chapters</small></h2>${tocHTML(fid)}
      <h2 class="sec">Trainers <small>${tr.length} · endless generated questions</small></h2><div class="grid">${tr.map(trTile).join("")}</div>
      ${homeBtn()}</div>`;
  };
  const tocHTML = fid => `<ol class="toc f-${fid}">${(ER.notes[fid] || []).map((c, i) => `<li><a href="#/n/${fid}/${c.id}"><span class="num">${i + 1}</span><span><b>${esc(c.title)}</b><small>${esc(c.sub || "")}</small></span>${S.chapters[fid + "/" + c.id] ? '<span class="tick">✓</span>' : ""}</a></li>`).join("")}</ol>`;
  const trTile = t => { const r = S.trainers[t.id]; const best = r && r.plays ? `<span class="best ${r.best === 10 ? "gold" : ""}">${r.best}/10</span>` : ""; return tile("#/t/" + t.id, t.ic || ICON.target, esc(t.name), esc(t.desc), "f-" + t.field, best); };

  // ---------- Notes ----------
  const chapters = () => {
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Notes</div><h1>Notes</h1><p class="muted">Chapter notes for every field. Tick a chapter off by reading to the end.</p>
      ${ER.fields.map(f => `<h2 class="sec f-${f.id}"><span>${f.em} ${esc(f.name)}</span><small>${(ER.notes[f.id] || []).length} chapters</small></h2>${tocHTML(f.id)}`).join("")}${homeBtn()}`;
  };
  const chapter = (fid, cid) => {
    const list = ER.notes[fid] || []; const i = list.findIndex(c => c.id === cid); if (i < 0) return notFound();
    const c = list[i], f = ER.field(fid), prev = list[i - 1], next = list[i + 1];
    const key = fid + "/" + cid;
    setLast(f.short + " · " + c.title, "#/n/" + fid + "/" + cid);
    const rel = (ER.trainers[fid] || []).filter(t => (c.trainers || []).includes(t.id));
    main().innerHTML = `<div class="f-${fid}"><div class="crumbs"><a href="#/">Home</a> › <a href="#/f/${fid}">${esc(f.name)}</a> › Chapter ${i + 1}</div>
      <article class="notes"><div class="kicker" style="color:var(--fc)">Chapter ${i + 1}</div><h1>${esc(c.title)}</h1>${c.sub ? `<p class="muted" style="margin-top:0">${esc(c.sub)}</p>` : ""}
      ${ER.md(c.md)}
      ${rel.length ? `<h2>Practise this chapter</h2><div class="grid">${rel.map(trTile).join("")}</div>` : ""}
      <div class="row" style="margin-top:28px"><button class="btn ${S.chapters[key] ? "" : "gold"}" id="mark">${S.chapters[key] ? "✓ Read" : "Mark as read (+15 XP)"}</button></div>
      <div class="chnav">${prev ? `<a class="btn" href="#/n/${fid}/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="btn" href="#/n/${fid}/${next.id}">${esc(next.title)} →</a>` : `<a class="btn" href="#/f/${fid}">Back to ${esc(f.short)}</a>`}</div></article></div>`;
    U.$("#mark").onclick = () => { if (!S.chapters[key]) { S.chapters[key] = U.today(); ER.addXP(15, "read"); ER.toast("📖 Chapter read +15 XP"); } const b = U.$("#mark"); b.textContent = "✓ Read"; b.classList.remove("gold"); ER.save(); };
  };

  // ---------- Trainers ----------
  let trFilter = "all";
  const trainers = () => {
    const fs = trFilter === "all" ? ER.fields : [ER.field(trFilter)];
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Trainers</div><h1>Trainers</h1><p class="muted">${ER.allTrainers().length} trainers. Every round is 10 freshly generated questions with full working.</p>
      <div class="tabs">${[["all", "All"]].concat(ER.fields.map(f => [f.id, f.short])).map(([k, n]) => `<button data-k="${k}" class="${trFilter === k ? "on" : ""}">${esc(n)}</button>`).join("")}</div>
      ${fs.map(f => `<h2 class="sec f-${f.id}">${f.em} ${esc(f.name)} <small>${(ER.trainers[f.id] || []).length} trainers</small></h2><div class="grid">${(ER.trainers[f.id] || []).map(trTile).join("")}</div>`).join("")}${homeBtn()}`;
    U.$$(".tabs button").forEach(b => b.onclick = () => { trFilter = b.dataset.k; trainers(); });
  };
  const trainer = id => {
    const t = ER.findTrainer(id); if (!t) return notFound();
    const f = ER.field(t.field);
    setLast(t.name + " trainer", "#/t/" + id);
    ER.runQuiz(main(), {
      title: t.name, field: t.field, kind: "trainer", n: 10, back: "#/f/" + t.field,
      crumbs: `<a href="#/">Home</a> › <a href="#/trainers">Trainers</a> › <a href="#/f/${t.field}">${esc(f.short)}</a>`,
      next: () => Object.assign({ field: t.field }, t.gen()),
      onDone: (score, n) => { const r = S.trainers[id] || (S.trainers[id] = { plays: 0, best: 0, ans: 0, ok: 0 }); r.plays++; r.ans += n; r.ok += score; if (n >= 10) r.best = Math.max(r.best, score); r.last = U.today(); ER.save(); },
    });
  };

  // ---------- Question bank, Daily 10, mocks, mistakes ----------
  const pickQs = (pool, n) => {
    // Prefer unseen, then those you got wrong, then oldest.
    const score = q => { const r = S.qb[q.id]; if (!r) return Math.random(); return 1 + (r.ok / r.n) + Math.random() * 0.5; };
    return pool.map(q => [score(q), q]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
  };
  const qbank = fid => {
    const f = fid && ER.field(fid);
    const pool = fid ? (ER.questions[fid] || []) : ER.fields.flatMap(x => ER.questions[x.id] || []);
    const picks = pickQs(pool, Math.min(10, pool.length));
    ER.runQuiz(main(), { title: (f ? f.short + " " : "") + "Question Bank", field: fid, kind: "qb", n: picks.length, back: fid ? "#/f/" + fid : "#/", crumbs: `<a href="#/">Home</a> › ${f ? `<a href="#/f/${fid}">${esc(f.short)}</a> › ` : ""}Question Bank`, next: i => ER.qItem(picks[i]) });
  };
  const genFrom = (f) => { const t = U.pick(ER.trainers[f]); const it = t.gen(); it.field = f; it.q = `<span class="pill fc f-${f}">${esc(t.name)}</span><div style="margin-top:10px">${it.q}</div>`; return it; };
  const daily = () => {
    const n = S.settings.daily || 10;
    const fids = ER.fields.map(f => f.id);
    const plan = [];
    for (let i = 0; i < n; i++) plan.push(i % 2 === 0 ? "t" : "q");
    const items = plan.map(k => {
      const f = U.pick(fids);
      if (k === "t" && (ER.trainers[f] || []).length) return () => genFrom(f);
      const qs = ER.questions[f] || []; const q = pickQs(qs, 5)[U.ri(0, Math.min(4, qs.length - 1))];
      return () => { const it = ER.qItem(q); it.q = `<span class="pill fc f-${f}">${esc(ER.field(f).short)}</span><div style="margin-top:10px">${it.q}</div>`; return it; };
    });
    ER.runQuiz(main(), { title: "Daily 10", kind: "daily", n, back: "#/", crumbs: `<a href="#/">Home</a> › Daily 10`, next: i => items[i](), onDone: (s, done) => { if (done >= n) { const d = ER.day(); if (!d.daily) { d.daily = 1; ER.addXP(30, "daily"); } } } });
  };
  const mocks = () => {
    const rows = (S.mocks || []).slice(-10).reverse();
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Mock Exams</div><h1>Mock Exams</h1><p class="muted">20 questions, 25 minutes, half from the question bank and half generated calculations. Your grade estimate is shown at the end.</p>
      <div class="grid">${ER.fields.map(f => tile("#/mock/" + f.id, f.em, esc(f.name), "20 questions · 25 min", "f-" + f.id)).join("")}${tile("#/mock/all", "🌐", "Mixed paper", "All five areas · 20 questions")}</div>
      <h2 class="sec">Recent attempts</h2>${rows.length ? `<table class="tbl"><tr><th>Date</th><th>Paper</th><th class="n">Score</th><th class="n">Grade</th></tr>${rows.map(m => `<tr><td>${m.at}</td><td>${esc(m.name)}</td><td class="n">${m.score}/${m.n}</td><td class="n">${grade(m.pct)}</td></tr>`).join("")}</table>` : '<p class="muted">No mocks yet.</p>'}${homeBtn()}`;
  };
  const grade = p => p >= 70 ? "1st" : p >= 60 ? "2:1" : p >= 50 ? "2:2" : p >= 40 ? "3rd" : "Fail";
  const mock = fid => {
    const fids = fid === "all" ? ER.fields.map(f => f.id) : [fid];
    const f = ER.field(fid);
    const name = f ? f.name : "Mixed paper";
    const n = 20;
    const qpool = pickQs(fids.flatMap(x => ER.questions[x] || []), 10);
    const items = []; for (let i = 0; i < n; i++) items.push(i % 2 === 0 && qpool[i / 2] ? () => ER.qItem(qpool[i / 2]) : () => genFrom(U.pick(fids)));
    ER.runQuiz(main(), { title: "Mock: " + name, kind: "mock", n, timed: 25 * 60, back: "#/mocks", crumbs: `<a href="#/">Home</a> › <a href="#/mocks">Mock Exams</a>`, next: i => items[i](),
      onDone: (score, done, p) => { S.mocks = S.mocks || []; const pc = Math.round(score / n * 100); S.mocks.push({ at: U.today(), name, score, n, pct: pc }); const d = ER.day(); d.k_mockdone = (d.k_mockdone || 0) + 1; ER.save(); ER.toast("Grade estimate: " + grade(pc)); } });
  };
  const mistakes = () => {
    const ids = Object.keys(S.mistakes);
    const all = ER.fields.flatMap(f => ER.questions[f.id] || []);
    const pool = all.filter(q => ids.includes(q.id));
    if (!pool.length) { main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Redo Mistakes</div><h1>Redo Mistakes</h1><p class="muted">Nothing to fix. Question Bank, Daily 10 and mock questions you get wrong land here, and leave after you get them right twice.</p>${homeBtn()}`; return; }
    const picks = U.shuffle(pool).slice(0, 10);
    ER.runQuiz(main(), { title: "Redo Mistakes", kind: "qb", n: picks.length, back: "#/", crumbs: `<a href="#/">Home</a> › Redo Mistakes`, next: i => ER.qItem(picks[i]) });
  };

  // ---------- Flashcards ----------
  const review = fid => {
    const f = fid && ER.field(fid);
    const { due, fresh } = ER.dueCards(fid);
    const queue = U.shuffle(due).concat(U.shuffle(fresh).slice(0, 15));
    let k = 0, done = 0;
    const show = () => {
      const c = queue[k];
      if (!c) { main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Flashcards</div><div class="qcard result"><div class="kicker">Spaced Review</div><div class="big">✓</div><p class="muted">${done ? "Reviewed " + done + " cards. " : ""}Nothing else due right now. New cards come in 15 at a time.</p><div class="row" style="justify-content:center"><a class="btn gold" href="#/">Home</a>${fid ? `<a class="btn" href="#/f/${fid}">Back to ${esc(f.short)}</a>` : ""}</div></div>`; return; }
      main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › ${f ? `<a href="#/f/${fid}">${esc(f.short)}</a> › ` : ""}Flashcards</div>
        <div class="runner"><div class="rhead"><b>Spaced Review</b><div class="prog"><div class="bar"><i style="width:${k / queue.length * 100}%"></i></div></div><span class="score">${k}/${queue.length}</span></div>
        <div class="flash"><div class="fcard" id="fc">${fieldPill(c.field)}<div class="front" style="margin-top:10px">${ER.inline(c.term)}</div><div class="muted" style="margin-top:14px;font-size:13px" id="hint">Tap or press Space to show</div></div><div id="gr"></div></div></div>`;
      const flip = () => { if (U.$(".back")) return; U.$("#hint").remove(); U.$("#fc").insertAdjacentHTML("beforeend", `<div class="back">${ER.inline(c.def)}</div>`); U.$("#gr").innerHTML = `<div class="grade">${[["Again", "<1 day"], ["Hard", ""], ["Good", ""], ["Easy", ""]].map(([n, s], g) => `<button class="g${g}" data-g="${g}">${n}<small>${g + 1}</small></button>`).join("")}</div>`; U.$$(".grade button").forEach(b => b.onclick = () => grade(+b.dataset.g)); };
      const grade = g => { ER.gradeCard(c, g); done++; if (g === 0) queue.push(c); k++; show(); };
      U.$("#fc").onclick = flip;
      ER.cardKeys = e => { if (e.key === " ") { e.preventDefault(); flip(); } else if (/^[1-4]$/.test(e.key) && U.$(".grade")) grade(+e.key - 1); };
    };
    show();
  };
  document.addEventListener("keydown", e => { if (location.hash.startsWith("#/review") && ER.cardKeys) ER.cardKeys(e); });

  // ---------- Look Up (glossary) ----------
  let luTab = "all";
  const lookup = fid => {
    if (fid) luTab = fid;
    const render = (term = "") => {
      const list = (luTab === "all" ? ER.fields.flatMap(f => ER.cards[f.id] || []) : ER.cards[luTab] || []).filter(c => !term || (c.term + " " + c.def).toLowerCase().includes(term.toLowerCase())).sort((a, b) => a.term.localeCompare(b.term));
      U.$("#gl").innerHTML = list.map(c => `<div class="gl"><b>${ER.inline(c.term)}</b> ${fieldPill(c.field)}<p>${ER.inline(c.def)}</p></div>`).join("") || '<p class="muted">No matches.</p>';
    };
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Look Up</div><h1>Look Up</h1><p class="muted">Every key term and definition, searchable. The same terms feed the flashcards.</p>
      <input id="glq" placeholder="Filter terms…" style="width:100%;max-width:420px;background:var(--bg2);border:1px solid var(--line2);border-radius:10px;padding:10px 14px;outline:none">
      <div class="tabs">${[["all", "All"]].concat(ER.fields.map(f => [f.id, f.short])).map(([k, n]) => `<button data-k="${k}" class="${luTab === k ? "on" : ""}">${esc(n)}</button>`).join("")}</div><div id="gl"></div>${homeBtn()}`;
    U.$$(".tabs button").forEach(b => b.onclick = () => { luTab = b.dataset.k; U.$$(".tabs button").forEach(x => x.classList.toggle("on", x === b)); render(U.$("#glq").value); });
    U.$("#glq").oninput = e => render(e.target.value);
    render();
  };

  // ---------- Progress ----------
  const progress = () => {
    const T = ER.totals(), L = ER.levelInfo();
    const days = []; for (let i = 13; i >= 0; i--) { const d = U.addDays(U.today(), -i); days.push([d, S.days[d] || { ans: 0, xp: 0 }]); }
    const maxA = Math.max(10, ...days.map(x => x[1].ans));
    const heat = []; const start = U.addDays(U.weekKey(), -7 * 25);
    for (let i = 0; i < 26 * 7; i++) { const d = U.addDays(start, i); const a = (S.days[d] || {}).ans || 0; heat.push(`<i title="${d}: ${a} answered" class="${a === 0 ? "" : a < 10 ? "l1" : a < 30 ? "l2" : a < 60 ? "l3" : "l4"}"></i>`); }
    const trRows = ER.allTrainers().filter(t => S.trainers[t.id]).map(t => [t, S.trainers[t.id]]).sort((a, b) => b[1].plays - a[1].plays);
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Progress</div><h1>Progress</h1>
      <div class="stats" style="margin-top:14px">
        <div class="stat"><b>${L.lvl}</b><span>level · ${L.title}</span></div><div class="stat"><b>${S.xp.toLocaleString()}</b><span>total XP</span></div>
        <div class="stat"><b>${T.ans.toLocaleString()}</b><span>questions answered</span></div><div class="stat"><b>${pct(T.ok, T.ans)}%</b><span>accuracy</span></div>
        <div class="stat"><b>${U.fmtTime(T.secs)}</b><span>time studied</span></div><div class="stat"><b>${ER.streak()}</b><span>day streak</span></div>
        <div class="stat"><b>${T.days}</b><span>days studied</span></div><div class="stat"><b>${Object.keys(S.chapters).length}</b><span>chapters read</span></div>
        <div class="stat"><b>${Object.keys(S.trainers).length}/${ER.allTrainers().length}</b><span>trainers tried</span></div><div class="stat"><b>${Object.values(S.cards).filter(c => c.int >= 7).length}</b><span>cards mastered</span></div>
      </div>
      <h2 class="sec">Last 14 days</h2><div class="card"><div class="barchart">${days.map(([d, x]) => `<div class="b" title="${d}: ${x.ans} answered, ${x.xp} XP"><span>${x.ans || ""}</span><i style="height:${x.ans / maxA * 100}%"></i><span>${d.slice(8)}</span></div>`).join("")}</div></div>
      <h2 class="sec">Activity <small>26 weeks</small></h2><div class="card"><div class="heat">${heat.join("")}</div></div>
      <h2 class="sec">By field</h2><div class="card"><table class="tbl"><tr><th>Field</th><th class="n">Answered</th><th class="n">Accuracy</th><th class="n">Chapters</th><th class="n">Trainers</th><th style="width:30%">Mastery</th></tr>
        ${ER.fields.map(f => { const x = T.f[f.id] || { ans: 0, ok: 0 }; const ch = ER.notes[f.id] || []; const rd = ch.filter(c => S.chapters[f.id + "/" + c.id]).length; const tr = ER.trainers[f.id] || []; const tp = tr.filter(t => S.trainers[t.id]).length; const m = Math.round((pct(rd, ch.length) + pct(tp, tr.length) + pct(x.ok, x.ans)) / 3); return `<tr class="f-${f.id}"><td>${f.em} ${esc(f.name)}</td><td class="n">${x.ans}</td><td class="n">${pct(x.ok, x.ans)}%</td><td class="n">${rd}/${ch.length}</td><td class="n">${tp}/${tr.length}</td><td><div class="bar fc"><i style="width:${m}%"></i></div></td></tr>`; }).join("")}</table></div>
      <h2 class="sec">Badges <small>${Object.keys(S.badges).length}/${ER.BADGES.length}</small></h2><div class="badges">${ER.BADGES.map(b => `<div class="bdg ${S.badges[b.id] ? "got" : ""}"><span class="e">${b.e}</span><span><b>${esc(b.n)}</b><small>${esc(b.d)}${S.badges[b.id] ? " · " + S.badges[b.id] : ""}</small></span></div>`).join("")}</div>
      <h2 class="sec">Trainers</h2>${trRows.length ? `<div class="card"><table class="tbl"><tr><th>Trainer</th><th>Field</th><th class="n">Rounds</th><th class="n">Best</th><th class="n">Accuracy</th><th>Last</th></tr>${trRows.map(([t, r]) => `<tr><td><a href="#/t/${t.id}">${esc(t.name)}</a></td><td>${fieldPill(t.field)}</td><td class="n">${r.plays}</td><td class="n">${r.best}/10</td><td class="n">${pct(r.ok, r.ans)}%</td><td>${r.last || ""}</td></tr>`).join("")}</table></div>` : '<p class="muted">No trainer rounds yet.</p>'}
      ${homeBtn()}`;
  };

  // ---------- Settings & sources ----------
  const settings = () => {
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Settings</div><h1>Settings</h1>
      <div class="card" style="max-width:640px"><div class="mini">Daily questions</div><div class="row"><select id="dn" style="background:var(--bg2);border:1px solid var(--line2);border-radius:8px;padding:6px 10px">${[5, 10, 15, 20].map(n => `<option ${S.settings.daily === n ? "selected" : ""}>${n}</option>`).join("")}</select><span class="muted">questions in the Daily 10</span></div></div>
      <div class="card" style="max-width:640px;margin-top:12px"><div class="mini">Your progress</div><p class="muted" style="margin-top:0">Progress is saved in this browser. Export a backup to move it to another device.</p>
        <div class="row"><button class="btn" id="ex">⬇ Export backup</button><label class="btn">⬆ Import backup<input type="file" id="im" accept=".json" hidden></label><button class="btn red" id="rs">Reset everything</button></div></div>${homeBtn()}`;
    U.$("#dn").onchange = e => { S.settings.daily = +e.target.value; ER.save(); ER.toast("Saved"); };
    U.$("#ex").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ER.exportData()], { type: "application/json" })); a.download = "engrev-backup-" + U.today() + ".json"; a.click(); };
    U.$("#im").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { ER.importData(t); } catch (err) { ER.toast("⚠️ " + err.message); } }); };
    U.$("#rs").onclick = () => { const b = U.$("#rs"); if (b.dataset.sure) ER.reset(); else { b.dataset.sure = 1; b.textContent = "Click again to wipe all progress"; } };
  };
  const sources = () => {
    main().innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Sources</div><article class="notes"><h1>Sources</h1><p>The notes are revision summaries written in my own words. Chapters marked with a book name (FAA, Rajan, Lessons in Electric Circuits, Modern Robotics, NJIT) are built directly from these free textbooks, with page or chapter references, and many trainers and questions come from them too:</p>
      <ul><li><b>Mechanical &amp; Aerospace:</b> FAA, <i>Aviation Maintenance Technician Handbook: Powerplant</i> (FAA-H-8083-32B), public domain.</li>
      <li><b>Civil &amp; Structural:</b> S. D. Rajan, <i>Intermediate Structural Analysis &amp; Design</i>, 3rd ed., Arizona State University.</li>
      <li><b>Electrical &amp; Electronics:</b> T. R. Kuphaldt, <i>Lessons in Electric Circuits</i>, Vols I–III, CC BY.</li>
      <li><b>Robotics:</b> K. M. Lynch &amp; F. C. Park, <i>Modern Robotics: Mechanics, Planning, and Control</i>, preprint.</li>
      <li><b>CAD:</b> S. Moon, <i>Introduction to Computer-Aided Design Using SOLIDWORKS</i>, NJIT Open Textbook.</li></ul></article>${homeBtn()}`;
  };
  const notFound = () => { main().innerHTML = `<h1>Not found</h1><p class="muted">That page doesn't exist.</p>${homeBtn()}`; };

  // ---------- Search ----------
  let idx = null;
  const buildIdx = () => {
    idx = [];
    ER.fields.forEach(f => {
      (ER.notes[f.id] || []).forEach((c, i) => { idx.push({ t: c.title, s: f.short + " · Chapter " + (i + 1), h: "#/n/" + f.id + "/" + c.id, x: (c.title + " " + (c.sub || "") + " " + (c.md.match(/^#{2,3} .*/gm) || []).join(" ")).toLowerCase() }); });
      (ER.trainers[f.id] || []).forEach(t => idx.push({ t: t.name, s: f.short + " trainer · " + t.desc, h: "#/t/" + t.id, x: (t.name + " " + t.desc).toLowerCase() }));
      (ER.cards[f.id] || []).forEach(c => idx.push({ t: c.term, s: f.short + " glossary", h: "#/lookup/" + f.id, x: c.term.toLowerCase() }));
    });
  };
  const initSearch = () => {
    const inp = U.$("#search input"), res = U.$("#search .res");
    let sel = 0, hits = [];
    const draw = () => { res.innerHTML = hits.map((r, k) => `<a href="${r.h}" class="${k === sel ? "sel" : ""}">${esc(r.t)}<small>${esc(r.s)}</small></a>`).join("") || '<a>No results</a>'; res.classList.add("on"); };
    inp.oninput = () => { if (!idx) buildIdx(); const q = inp.value.trim().toLowerCase(); if (!q) { res.classList.remove("on"); return; } const words = q.split(/\s+/); hits = idx.filter(r => words.every(w => r.x.includes(w))).sort((a, b) => (b.t.toLowerCase().startsWith(q) - a.t.toLowerCase().startsWith(q))).slice(0, 14); sel = 0; draw(); };
    inp.onkeydown = e => { if (e.key === "ArrowDown") { sel = Math.min(hits.length - 1, sel + 1); draw(); e.preventDefault(); } else if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); } else if (e.key === "Enter" && hits[sel]) { location.hash = hits[sel].h; inp.value = ""; res.classList.remove("on"); inp.blur(); } else if (e.key === "Escape") { res.classList.remove("on"); inp.blur(); } };
    res.onclick = () => { inp.value = ""; res.classList.remove("on"); };
    document.addEventListener("click", e => { if (!U.$("#search").contains(e.target)) res.classList.remove("on"); });
    document.addEventListener("keydown", e => { if (e.key === "/" && document.activeElement.tagName !== "INPUT") { e.preventDefault(); inp.focus(); } });
  };

  // ---------- Router ----------
  const routes = [
    [/^$/, home], [/^f\/(\w+)$/, fieldHub], [/^chapters$/, chapters], [/^n\/(\w+)\/([\w-]+)$/, chapter],
    [/^trainers$/, trainers], [/^t\/([\w-]+)$/, trainer], [/^qb$/, () => qbank()], [/^qb\/(\w+)$/, qbank],
    [/^daily$/, daily], [/^mocks$/, mocks], [/^mock\/(\w+)$/, mock], [/^mistakes$/, mistakes],
    [/^review$/, () => review()], [/^review\/(\w+)$/, review], [/^lookup$/, () => lookup()], [/^lookup\/(\w+)$/, lookup],
    [/^progress$/, progress], [/^settings$/, settings], [/^sources$/, sources],
  ];
  const navKey = p => p === "" ? "home" : /^(chapters|n\/|f\/)/.test(p) ? "chapters" : /^(trainers|t\/)/.test(p) ? "trainers" : /^lookup/.test(p) ? "lookup" : /^(progress)/.test(p) ? "progress" : /^(mocks|mock\/)/.test(p) ? "mocks" : /^(review|daily|qb|mistakes)/.test(p) ? "review" : /^settings/.test(p) ? "settings" : "";
  const route = () => {
    if (ER.onLeave) { ER.onLeave(); ER.onLeave = null; }
    ER.cardKeys = null;
    const p = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    const k = navKey(p);
    U.$$("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === k));
    for (const [re, fn] of routes) { const m = p.match(re); if (m) { try { fn(...m.slice(1)); } catch (e) { console.error(e); main().innerHTML = `<h1>Something broke</h1><pre class="muted">${esc(e.stack || e)}</pre>`; } window.scrollTo(0, 0); return; } }
    notFound();
  };
  ER.start = () => {
    initSearch();
    addEventListener("hashchange", route);
    route();
    ER.checkBadges();
    if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
  };
})();
