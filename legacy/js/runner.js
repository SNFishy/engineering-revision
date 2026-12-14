// EngRev runner: one engine for trainers, question banks, Daily 10, mock exams and mistakes.
(function () {
  "use strict";
  const ER = window.ER, U = ER.U, S = ER.S;

  // Normalise an item: {q, a, choices?, tol?, unit?, ex?, fig?, type?, accept?}
  const norm = it => {
    it = Object.assign({}, it);
    if (it.choices) {
      it.type = "mc";
      const correct = typeof it.a === "number" && !it.aIsValue ? it.choices[it.a] : it.a;
      const ch = it.keepOrder ? it.choices.slice() : U.shuffle(it.choices);
      it.choices = ch; it.ans = ch.indexOf(correct);
      if (it.ans < 0) { it.choices.push(correct); it.ans = it.choices.length - 1; }
      it.choices = it.choices.map(c => ER.mathify(String(c)));
    } else if (it.accept) it.type = "text";
    else it.type = "num";
    it.q = ER.mathify(it.q || ""); if (it.ex) it.ex = ER.mathify(it.ex);
    return it;
  };
  const fmtAns = it => it.type === "mc" ? it.choices[it.ans] : it.type === "text" ? it.accept[0] : (U.sig(it.a, 4) + (it.unit ? " " + it.unit : ""));

  // Record a mistake (question bank ids only) so Redo Mistakes can bring it back.
  const noteMistake = (it, ok) => {
    if (!it.qid) return;
    const r = S.qb[it.qid] || (S.qb[it.qid] = { n: 0, ok: 0 });
    r.n++; if (ok) r.ok++; r.last = U.today();
    if (!ok) S.mistakes[it.qid] = { at: U.today(), box: 0 };
    else if (S.mistakes[it.qid]) { const m = S.mistakes[it.qid]; m.box++; m.at = U.today(); if (m.box >= 2) delete S.mistakes[it.qid]; }
  };

  ER.runQuiz = (el, opt) => {
    // opt: {title, field, kind, n, next(i) -> raw item, back, onDone(score, n), timed}
    const n = opt.n || 10;
    let i = 0, score = 0, streak = 0, bestStreak = 0, cur = null, answered = false;
    const log = [];
    const t0 = Date.now();
    let timer = 0;
    const head = () => `<div class="crumbs">${opt.crumbs || ""}</div>
      <div class="rhead"><b>${U.esc(opt.title)}</b><div class="prog"><div class="bar"><i style="width:${i / n * 100}%"></i></div></div>
      <span class="score">${score}/${i}</span>${opt.timed ? '<span class="pill" id="clock"></span>' : ""}${streak >= 3 ? `<span class="pill" style="color:var(--orange)">🔥 ${streak}</span>` : ""}</div>`;
    const show = () => {
      answered = false;
      try { cur = norm(opt.next(i)); } catch (e) { console.error(e); cur = { type: "num", q: "Question failed to build, skip it.", a: 0 }; }
      let body = `<div class="qcard"><div class="q">${cur.q}</div>${cur.fig || ""}`;
      if (cur.type === "mc") body += `<div class="choices">${cur.choices.map((c, k) => `<button data-k="${k}"><kbd>${k + 1}</kbd><span>${c}</span></button>`).join("")}</div>`;
      else body += `<form class="ans" autocomplete="off"><input id="inp" inputmode="${cur.type === "num" ? "decimal" : "text"}" placeholder="${cur.type === "num" ? "Your answer" : "Type your answer"}"><span class="unit">${cur.unit || ""}</span><button class="btn gold">Check</button><button type="button" class="btn sm" id="skip">Don't know</button></form>`;
      body += `<div id="fb"></div></div>`;
      el.innerHTML = `<div class="runner">${head()}${body}</div>`;
      if (cur.type === "mc") U.$$(".choices button", el).forEach(b => b.onclick = () => submit(+b.dataset.k));
      else { const f = U.$("form", el); f.onsubmit = e => { e.preventDefault(); submit(U.$("#inp", el).value); }; U.$("#skip", el).onclick = () => submit(null); setTimeout(() => U.$("#inp", el) && U.$("#inp", el).focus(), 30); }
      if (opt.timed) tick();
    };
    const tick = () => { const c = U.$("#clock", el); if (!c) return; const left = Math.max(0, opt.timed - Math.round((Date.now() - t0) / 1000)); c.textContent = "⏱ " + Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); if (left <= 0 && !answered) { i = n; finish(); return; } clearTimeout(timer); timer = setTimeout(tick, 1000); };
    const submit = v => {
      if (answered) return;
      answered = true;
      let ok;
      if (cur.type === "mc") ok = v === cur.ans;
      else if (cur.type === "text") ok = v != null && cur.accept.some(a => String(a).toLowerCase().replace(/\s+/g, "") === String(v).toLowerCase().replace(/\s+/g, ""));
      else ok = v != null && v !== "" && U.numOK(v, cur.a, cur.tol);
      if (ok) { score++; streak++; bestStreak = Math.max(bestStreak, streak); } else streak = 0;
      ER.answer(opt.field || cur.field || "mix", ok, opt.kind);
      noteMistake(cur, ok);
      log.push({ q: cur.q, ok, a: fmtAns(cur), given: cur.type === "mc" ? (v != null ? cur.choices[v] : "") : v });
      if (cur.type === "mc") U.$$(".choices button", el).forEach((b, k) => { b.disabled = true; if (k === cur.ans) b.classList.add("right"); else if (k === v) b.classList.add("wrong"); });
      else { const inp = U.$("#inp", el); inp.disabled = true; U.$$("form button", el).forEach(b => b.remove()); }
      const fb = U.$("#fb", el);
      fb.innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><b class="t">${ok ? U.pick(["Correct!", "Nice.", "Spot on.", "Yes!"]) : "Not quite. Answer: " + fmtAns(cur)}</b>${cur.ex ? cur.ex : ""}</div>
        <div class="row" style="margin-top:14px"><button class="btn gold" id="nx">${i + 1 >= n ? "See results" : "Next"} →</button><span class="faint" style="font-size:12px">Enter ↵</span></div>`;
      U.$("#nx", el).onclick = next; U.$("#nx", el).focus();
      const sc = U.$(".score", el); if (sc) sc.textContent = score + "/" + (i + 1);
    };
    const next = () => { i++; if (i >= n) finish(); else show(); };
    const finish = () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", keys);
      const done = log.length;
      const xp = score * 5 + (done >= n && score === n ? 20 : 0) + bestStreak;
      ER.addXP(xp, opt.kind);
      const pct = done ? Math.round(score / done * 100) : 0;
      if (opt.onDone) opt.onDone(score, done, pct);
      ER.checkBadges();
      el.innerHTML = `<div class="runner"><div class="crumbs">${opt.crumbs || ""}</div><div class="qcard result">
        <div class="kicker">${U.esc(opt.title)}</div>
        <div class="big">${score}/${done}</div>
        <div class="muted">${pct >= 90 ? "Outstanding." : pct >= 70 ? "Solid work." : pct >= 50 ? "Getting there." : "Keep at it. Read the notes and try again."} Best streak ${bestStreak} · ${Math.round((Date.now() - t0) / 1000)} s</div>
        <div class="xp" style="margin-top:10px">+${xp} XP</div>
        <div class="row" style="justify-content:center;margin-top:20px"><button class="btn gold" id="again">↻ Go again</button>${opt.back ? `<a class="btn" href="${opt.back}">Back</a>` : ""}</div>
        <div class="review-list">${log.map((l, k) => `<div class="it ${l.ok ? "ok" : "no"}"><div>${k + 1}. ${l.q}</div><div class="muted" style="margin-top:4px">${l.ok ? "✓" : "✗ You: " + U.esc(l.given == null || l.given === "" ? "—" : l.given) + " ·"} Answer: <b>${l.a}</b></div></div>`).join("")}</div>
      </div></div>`;
      U.$("#again", el).onclick = () => ER.runQuiz(el, opt);
      window.scrollTo(0, 0);
    };
    const keys = e => {
      if (!document.body.contains(el) || !U.$(".runner", el)) { document.removeEventListener("keydown", keys); return; }
      if (answered && e.key === "Enter") { e.preventDefault(); const b = U.$("#nx", el); if (b) b.click(); }
      else if (!answered && cur && cur.type === "mc" && /^[1-9]$/.test(e.key)) { const k = +e.key - 1; if (k < cur.choices.length) submit(k); }
    };
    document.addEventListener("keydown", keys);
    ER.onLeave = () => { clearTimeout(timer); document.removeEventListener("keydown", keys); };
    show();
  };

  // Turn a question bank entry into a runner item.
  ER.qItem = q => Object.assign({ qid: q.id, field: q.field }, q.choices ? { q: q.q, choices: q.choices, a: q.a, ex: q.ex } : { q: q.q, a: q.num, tol: q.tol, unit: q.unit, ex: q.ex });
})();
