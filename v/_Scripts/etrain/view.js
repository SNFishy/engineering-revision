// Engineering trainers: endless generated questions, auto-marked, with worked solutions.
// await dv.view("_Scripts/etrain", {chapter?: n, field?: "mech"|..., ids?: [trainer ids]})
// Results: _Data/etrain.json {trainerId: {n, ok, best, last, streak}}
const ET_RES = "_Data/etrain.json";
if (typeof dv !== "undefined") {
  if (!window.ERT) await dv.view("_Scripts/etrain/lib");
  const ad = app.vault.adapter;
  const T = window.ERT, U = T.U;
  const inp = input || {};
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const kx = (tex, d) => { try { return window.katex.renderToString(tex, { displayMode: !!d, throwOnError: false, strict: "ignore" }); } catch (e) { return esc(tex); } };
  const math = s => String(s == null ? "" : s).replace(/\$\$([^$]+?)\$\$/g, (_, m) => kx(m, true)).replace(/\$([^$\n]+?)\$/g, (_, m) => kx(m, false));
  const ocAct = async (k, s, c) => { let a = []; try { if (await ad.exists("_Data/activity.json")) a = JSON.parse(await ad.read("_Data/activity.json")); } catch (e) {} a.push({ t: Date.now(), k, s, c }); await ad.write("_Data/activity.json", JSON.stringify(a.slice(-20000))); };
  const load = async () => { try { if (await ad.exists(ET_RES)) return JSON.parse(await ad.read(ET_RES)); } catch (e) {} return {}; };
  const save = async d => { if (!(await ad.exists("_Data"))) await ad.mkdir("_Data"); await ad.write(ET_RES, JSON.stringify(d)); };
  const FIELDS = { mech: ["⚙️", "Mechanical & Aerospace"], civil: ["🏗️", "Civil & Structural"], elec: ["⚡", "Electrical & Electronics"], robo: ["🤖", "Robotics & Prototyping"], cad: ["📐", "CAD"],
    statics: ["🧱", "Statics & Mechanics"], thermo: ["🔥", "Thermofluids"], aero: ["✈️", "Aerodynamics & Flight"], airframe: ["🛩️", "Airframe & Aircraft Systems"], ac: ["🔌", "AC Power & Machines"],
    semi: ["💡", "Electronics"], digital: ["🔢", "Digital & Logic"], inst: ["🎛️", "Instrumentation & Control"], mfg: ["🏭", "Additive Manufacturing"], stats: ["📈", "Engineering Statistics"] };
  // any branch added later still works: fall back to a plain icon and its key
  const FI = f => FIELDS[f] || ["📘", String(f || "Other")];
  let list = T.all;
  if (inp.ids) list = inp.ids.map(id => T.byId[id]).filter(Boolean);
  else if (inp.field) list = list.filter(t => t.field === inp.field);
  let res = await load();
  const ROUND = inp.round || 10;
  const root = dv.container.createDiv({ cls: "ot et" });
  const stats = root.createDiv({ cls: "ot-stats" });
  const body = root.createDiv();
  const mastery = t => { const r = res[t.id]; if (!r || !r.n) return 0; return Math.min(1, (r.ok / r.n) * Math.min(1, r.n / 20)); };
  const drawStats = () => {
    const seen = list.filter(t => res[t.id]), n = seen.reduce((s, t) => s + res[t.id].n, 0), ok = seen.reduce((s, t) => s + res[t.id].ok, 0);
    const best = Math.max(0, ...seen.map(t => res[t.id].best || 0));
    stats.innerHTML = `<div class="ot-stat"><b>${seen.length}<small>/${list.length}</small></b><span>trainers tried</span></div><div class="ot-stat"><b>${n}</b><span>questions answered</span></div><div class="ot-stat"><b>${n ? Math.round(100 * ok / n) + "%" : "–"}</b><span>accuracy</span></div><div class="ot-stat"><b>${list.filter(t => mastery(t) >= 0.8).length}</b><span>mastered</span></div><div class="ot-stat"><b>${best}</b><span>best streak</span></div>`;
  };
  // ---------- picker ----------
  let fFilter = localStorage.getItem("er-et-f") || "all", q = "";
  const drawPicker = () => {
    drawStats();
    const fields = [...new Set(list.map(t => t.field))];
    body.innerHTML = "";
    const bar = body.createDiv({ cls: "ot-panel ot-row et-bar" });
    if (fields.length > 1) {
      for (const f of ["all", ...fields]) {
        const b = bar.createEl("button", { cls: "ot-chip" + (fFilter === f ? " is-on" : "") });
        b.innerHTML = f === "all" ? `All <span>${list.length}</span>` : `${FI(f)[0]} ${FI(f)[1].split(" ")[0]} <span>${list.filter(t => t.field === f).length}</span>`;
        b.onclick = () => { fFilter = f; localStorage.setItem("er-et-f", f); drawPicker(); };
      }
    }
    const s = bar.createEl("input", { cls: "ot-input et-search", attr: { placeholder: "Search trainers…", type: "search" } }); s.value = q;
    s.oninput = () => { q = s.value.toLowerCase(); grid(); };
    const mix = bar.createEl("button", { cls: "ot-btn is-main", text: "🔀 Mixed round" });
    const weak = bar.createEl("button", { cls: "ot-btn", text: "🎯 Weakest first" });
    const tiles = body.createDiv({ cls: "et-tiles" });
    const shown = () => list.filter(t => (fields.length < 2 || fFilter === "all" || t.field === fFilter) && (!q || (t.name + " " + (t.desc || "")).toLowerCase().includes(q)));
    mix.onclick = () => run(shown(), "Mixed round");
    weak.onclick = () => run(shown().slice().sort((a, b) => mastery(a) - mastery(b)).slice(0, 5), "Weakest five");
    const grid = () => {
      tiles.innerHTML = "";
      for (const t of shown()) {
        const r = res[t.id], m = mastery(t);
        const el = tiles.createDiv({ cls: "et-tile" });
        el.innerHTML = `<div class="et-tile-h"><span class="et-ic">${FI(t.field)[0]}</span><b>${esc(t.name)}</b></div><div class="et-tile-d">${esc(t.desc || "")}</div>
          <div class="et-tile-f"><div class="et-meter"><i style="width:${Math.round(m * 100)}%"></i></div><span>${r ? `${r.ok}/${r.n}` : "new"}</span></div>`;
        el.onclick = () => run([t], t.name);
      }
      if (!tiles.childElementCount) tiles.innerHTML = `<p class="ot-muted">No trainers match.</p>`;
    };
    grid();
  };
  // ---------- runner ----------
  const norm = (t, it) => {
    it = Object.assign({ tid: t.id, tname: t.name, field: t.field }, it);
    if (it.choices) {
      const correct = typeof it.a === "number" && !it.aIsValue ? it.choices[it.a] : it.a;
      const ch = it.keepOrder ? it.choices.slice() : U.shuffle(it.choices);
      it.type = "mc"; it.choices = ch; it.ans = ch.indexOf(correct);
      if (it.ans < 0) { it.choices.push(correct); it.ans = it.choices.length - 1; }
    } else if (it.accept) it.type = "text"; else it.type = "num";
    return it;
  };
  const fmtAns = it => it.type === "mc" ? math(it.choices[it.ans]) : it.type === "text" ? esc(it.accept[0]) : U.sig(it.a, 4) + (it.unit ? " " + esc(it.unit) : "");
  const run = (pool, title) => {
    if (!pool.length) return;
    let i = 0, score = 0, streak = 0, bestStreak = 0, cur = null, answered = false, t0 = Date.now();
    const log = [];
    const next = () => {
      const t = pool[Math.floor(Math.random() * pool.length)];
      try { cur = norm(t, t.gen()); } catch (e) { console.error(e); cur = norm(t, { q: "This question failed to build. Skip it.", a: 0 }); }
      answered = false; draw();
    };
    const draw = () => {
      drawStats();
      body.innerHTML = `<div class="ot-panel et-run">
        <div class="et-top"><button class="ot-btn et-back">← Trainers</button><b class="et-title">${esc(title)}</b><span class="et-pill">${esc(cur.tname)}</span><span class="et-score">${score}/${i}</span>${streak >= 3 ? `<span class="et-pill is-hot">🔥 ${streak}</span>` : ""}</div>
        <div class="et-prog">${Array.from({ length: ROUND }, (_, k) => `<i class="${k < log.length ? (log[k].ok ? "ok" : "no") : k === i ? "cur" : ""}"></i>`).join("")}</div>
        <div class="et-q">${math(cur.q)}</div>${cur.fig ? `<div class="et-fig">${cur.fig}</div>` : ""}
        ${cur.type === "mc" ? `<div class="et-choices">${cur.choices.map((c, k) => `<button data-k="${k}"><kbd>${k + 1}</kbd><span>${math(c)}</span></button>`).join("")}</div>`
          : `<form class="et-ans" autocomplete="off"><input class="ot-input et-inp" inputmode="${cur.type === "num" ? "decimal" : "text"}" placeholder="${cur.type === "num" ? "Your answer (e.g. 4.7k, 2.1e3)" : "Type your answer"}"><span class="et-unit">${esc(cur.unit || "")}</span><button class="ot-btn is-main">Check</button><button type="button" class="ot-btn et-skip">Show me</button></form>`}
        <div class="et-fb"></div></div>`;
      body.querySelector(".et-back").onclick = drawPicker;
      if (cur.type === "mc") body.querySelectorAll(".et-choices button").forEach(b => b.onclick = () => submit(+b.dataset.k));
      else { const f = body.querySelector("form"); f.onsubmit = e => { e.preventDefault(); submit(body.querySelector(".et-inp").value); }; body.querySelector(".et-skip").onclick = () => submit(null); setTimeout(() => { const x = body.querySelector(".et-inp"); if (x) x.focus({ preventScroll: true }); }, 30); }
    };
    const submit = async v => {
      if (answered) return; answered = true;
      let ok;
      if (cur.type === "mc") ok = v === cur.ans;
      else if (cur.type === "text") ok = v != null && cur.accept.some(a => String(a).toLowerCase().replace(/\s+/g, "") === String(v).toLowerCase().replace(/\s+/g, ""));
      else ok = v != null && v !== "" && U.numOK(v, cur.a, cur.tol);
      if (ok) { score++; streak++; bestStreak = Math.max(bestStreak, streak); } else streak = 0;
      log.push({ q: cur.q, ok, a: fmtAns(cur), given: cur.type === "mc" ? (v != null ? cur.choices[v] : "") : v, tname: cur.tname });
      res = await load();
      const r = res[cur.tid] = res[cur.tid] || { n: 0, ok: 0, best: 0, streak: 0 };
      r.n++; if (ok) r.ok++; r.streak = ok ? (r.streak || 0) + 1 : 0; r.best = Math.max(r.best || 0, r.streak); r.last = Date.now(); r.field = cur.field;
      await save(res);
      await ocAct("trainer", ok ? 1 : 0, inp.chapter || null);
      if (cur.type === "mc") body.querySelectorAll(".et-choices button").forEach((b, k) => { b.disabled = true; if (k === cur.ans) b.classList.add("ok"); else if (k === v) b.classList.add("no"); });
      else { const x = body.querySelector(".et-inp"); x.disabled = true; x.classList.add(ok ? "ok" : "no"); body.querySelectorAll("form button").forEach(b => b.remove()); }
      const fb = body.querySelector(".et-fb");
      fb.innerHTML = `<div class="et-res ${ok ? "ok" : "no"}"><b>${ok ? ["Correct!", "Spot on.", "Nice.", "Yes!"][Math.floor(Math.random() * 4)] : v == null ? "Answer" : "Not quite."}</b> ${ok ? "" : `<span>The answer is <b>${fmtAns(cur)}</b></span>`}</div>
        ${cur.ex ? `<div class="et-ex"><div class="et-k">Worked solution</div>${math(cur.ex)}</div>` : ""}
        <div class="ot-row et-nav"><button class="ot-btn is-main et-next">${i + 1 >= ROUND ? "See results" : "Next question"} →</button><span class="ot-muted">Enter ↵</span></div>`;
      body.querySelector(".et-next").onclick = adv; body.querySelector(".et-next").focus({ preventScroll: true });
      body.querySelector(".et-score").textContent = `${score}/${i + 1}`;
    };
    const adv = () => { i++; if (i >= ROUND) finish(); else next(); };
    const finish = () => {
      document.removeEventListener("keydown", keys);
      const pct = Math.round(100 * score / ROUND);
      drawStats();
      body.innerHTML = `<div class="ot-panel et-run et-done"><div class="et-k">${esc(title)}</div><div class="et-big">${score}/${ROUND}</div>
        <div class="ot-muted">${pct >= 90 ? "Outstanding." : pct >= 70 ? "Solid work." : pct >= 50 ? "Getting there." : "Keep at it: read the worked solutions and go again."} Best streak ${bestStreak} · ${Math.round((Date.now() - t0) / 1000)} s</div>
        <div class="ot-row et-nav" style="justify-content:center"><button class="ot-btn is-main et-again">↻ Go again</button><button class="ot-btn et-back">← Trainers</button></div>
        <div class="et-log">${log.map((l, k) => `<div class="${l.ok ? "ok" : "no"}"><span>${k + 1}</span><div>${math(l.q)}<div class="ot-muted">${l.ok ? "✓" : "✗ You: " + esc(l.given == null || l.given === "" ? "—" : l.given) + " ·"} Answer: <b>${l.a}</b></div></div></div>`).join("")}</div></div>`;
      body.querySelector(".et-again").onclick = () => run(pool, title);
      body.querySelector(".et-back").onclick = drawPicker;
    };
    const keys = e => {
      if (!document.body.contains(root)) { document.removeEventListener("keydown", keys); return; }
      if (answered && e.key === "Enter") { e.preventDefault(); const b = body.querySelector(".et-next"); if (b) b.click(); }
      else if (!answered && cur && cur.type === "mc" && /^[1-9]$/.test(e.key) && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || "")) { const k = +e.key - 1; if (k < cur.choices.length) submit(k); }
    };
    document.addEventListener("keydown", keys);
    next();
    root.scrollIntoView({ block: "start", behavior: "smooth" });
  };
  if (list.length === 1 || inp.autostart) run(list, inp.title || list[0].name); else drawPicker();
}
