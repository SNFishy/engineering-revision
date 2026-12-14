// EngRev core: data registry, storage, XP, helpers, markdown.
(function () {
  "use strict";
  const ER = window.ER = {
    fields: [
      { id: "mech", name: "Mechanical & Aerospace", short: "Mechanical", em: "⚙️", desc: "Statics, stress, dynamics, thermodynamics, fluids, aircraft and engines." },
      { id: "civil", name: "Civil & Structural", short: "Civil", em: "🏗️", desc: "Loads, beams, trusses, concrete and steel, soils, roads, drainage and BIM." },
      { id: "elec", name: "Electrical & Electronics", short: "Electrical", em: "⚡", desc: "DC and AC circuits, semiconductors, digital logic, schematics and PCBs." },
      { id: "robo", name: "Robotics & Prototyping", short: "Robotics", em: "🤖", desc: "Kinematics, motors, sensors, control, 3D printing and design for prototyping." },
      { id: "cad", name: "CAD", short: "CAD", em: "📐", desc: "Sketching, constraints, parametric features, assemblies, drawings, GD&T and file formats." },
    ],
    notes: {}, questions: {}, cards: {}, trainers: {},
  };
  ER.field = id => ER.fields.find(f => f.id === id);
  ER.addNotes = (f, chs) => { ER.notes[f] = (ER.notes[f] || []).concat(chs); };
  ER.addQuestions = (f, qs) => { ER.questions[f] = (ER.questions[f] || []).concat(qs.map((q, i) => Object.assign({ id: f + "-q" + ((ER.questions[f] || []).length + i + 1), field: f }, q))); };
  ER.addCards = (f, cs) => { ER.cards[f] = (ER.cards[f] || []).concat(cs.map(c => ({ id: f + "-c-" + c[0].toLowerCase().replace(/[^a-z0-9]+/g, "-"), field: f, term: c[0], def: c[1] }))); };
  ER.addTrainers = (f, ts) => { ER.trainers[f] = (ER.trainers[f] || []).concat(ts.map(t => Object.assign({ field: f }, t))); };
  ER.allTrainers = () => ER.fields.flatMap(f => ER.trainers[f.id] || []);
  ER.findTrainer = id => ER.allTrainers().find(t => t.id === id);

  // ---------- helpers ----------
  const U = ER.U = {};
  U.$ = (s, r) => (r || document).querySelector(s);
  U.$$ = (s, r) => [...(r || document).querySelectorAll(s)];
  U.esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  U.ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  U.rf = (a, b, dp = 1) => +(a + Math.random() * (b - a)).toFixed(dp);
  U.rs = (a, b, step) => a + step * U.ri(0, Math.round((b - a) / step));
  U.pick = a => a[Math.floor(Math.random() * a.length)];
  U.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  U.sig = (x, s = 3) => {
    if (!isFinite(x)) return String(x);
    if (x === 0) return "0";
    const a = Math.abs(x);
    if (a >= 1e6 || a < 1e-3) { const e = Math.floor(Math.log10(a)); const m = x / Math.pow(10, e); return (+m.toPrecision(s)) + "×10<sup>" + e + "</sup>"; }
    return String(+x.toPrecision(s));
  };
  U.fix = (x, dp = 2) => String(+(+x).toFixed(dp));
  U.deg = r => r * 180 / Math.PI;
  U.rad = d => d * Math.PI / 180;
  U.g = 9.81;
  U.clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  U.today = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  U.dayDiff = (a, b) => Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 864e5);
  U.addDays = (d, n) => { const x = new Date(d + "T12:00"); x.setDate(x.getDate() + n); return U.today(x); };
  U.weekKey = (d = new Date()) => { const x = new Date(d); x.setHours(12); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return U.today(x); };
  U.hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  U.fmtTime = s => s < 3600 ? Math.round(s / 60) + " min" : (s / 3600).toFixed(1) + " h";

  // Parse a typed number: allows 1.2e3, 1,200, SI prefixes (k, M, G, m, u, µ, n, p) and a trailing unit.
  U.parseNum = str => {
    if (str == null) return NaN;
    let s = String(str).trim().replace(/\s+/g, "").replace(/,/g, "").replace(/×10\^?/g, "e").replace(/x10\^?/gi, "e").replace(/−/g, "-");
    const m = s.match(/^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)([a-zA-ZµΩ°%\/²³]*)$/i);
    if (!m) return NaN;
    let v = parseFloat(m[1]);
    const suf = m[2];
    // Only a bare SI prefix scales the number (e.g. 4.7k). Anything else after it is treated as a unit and ignored.
    const pre = { k: 1e3, M: 1e6, G: 1e9, u: 1e-6, "µ": 1e-6, n: 1e-9, p: 1e-12 };
    if (pre[suf]) v *= pre[suf];
    return v;
  };
  U.numOK = (given, want, tol) => {
    const v = U.parseNum(given);
    if (!isFinite(v)) return false;
    if (tol && tol.abs != null) return Math.abs(v - want) <= tol.abs + 1e-12;
    const rel = tol && tol.rel != null ? tol.rel : 0.02;
    if (want === 0) return Math.abs(v) < 1e-9 + (tol && tol.abs0 || 0.01);
    return Math.abs(v - want) <= Math.abs(want) * rel + 1e-12;
  };

  // ---------- storage ----------
  const KEY = "engrev-v1";
  const blank = () => ({ v: 1, xp: 0, days: {}, trainers: {}, qb: {}, cards: {}, chapters: {}, mistakes: {}, badges: {}, quests: {}, last: null, settings: { daily: 10 }, created: U.today() });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = blank(); }
  ER.S = S;
  let saveT = 0;
  ER.save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 150); };
  ER.saveNow = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  ER.reset = () => { localStorage.removeItem(KEY); location.reload(); };
  ER.exportData = () => JSON.stringify(S, null, 1);
  ER.importData = txt => { const o = JSON.parse(txt); if (!o || o.v !== 1) throw new Error("Not an EngRev backup"); localStorage.setItem(KEY, JSON.stringify(o)); location.reload(); };
  ER.day = (d = U.today()) => S.days[d] || (S.days[d] = { xp: 0, ans: 0, ok: 0, secs: 0, f: {} });

  // ---------- XP & levels ----------
  const TITLES = ["Apprentice", "Draughtsperson", "Technician", "Junior Engineer", "Engineer", "Senior Engineer", "Chartered Engineer", "Principal Engineer", "Chief Engineer", "Fellow", "Legend"];
  ER.levelInfo = (xp = S.xp) => {
    let lvl = 0, need = 100, base = 0;
    while (xp >= base + need) { base += need; lvl++; need = 100 + lvl * 60; }
    return { lvl, title: TITLES[Math.min(TITLES.length - 1, Math.floor(lvl / 3))], into: xp - base, need, pct: (xp - base) / need * 100 };
  };
  ER.addXP = (n, why) => {
    if (!n) return;
    const before = ER.levelInfo().lvl;
    S.xp += n; ER.day().xp += n; ER.save();
    const after = ER.levelInfo().lvl;
    if (after > before) ER.toast("⬆️ Level " + after + " · " + ER.levelInfo().title);
    ER.checkBadges();
  };
  // Every answer anywhere goes through here.
  ER.answer = (field, ok, kind) => {
    const d = ER.day();
    d.ans++; if (ok) d.ok++;
    const f = d.f[field] || (d.f[field] = { ans: 0, ok: 0 });
    f.ans++; if (ok) f.ok++;
    if (kind) { const k = "k_" + kind; d[k] = (d[k] || 0) + 1; }
    ER.save();
  };
  ER.streak = () => {
    let n = 0, d = U.today();
    if (!(S.days[d] && S.days[d].ans)) d = U.addDays(d, -1);
    while (S.days[d] && S.days[d].ans) { n++; d = U.addDays(d, -1); }
    return n;
  };
  ER.totals = () => {
    const t = { ans: 0, ok: 0, secs: 0, xp: S.xp, days: 0, f: {} };
    for (const k in S.days) { const d = S.days[k]; t.ans += d.ans; t.ok += d.ok; t.secs += d.secs || 0; if (d.ans) t.days++; for (const f in d.f) { const x = t.f[f] || (t.f[f] = { ans: 0, ok: 0 }); x.ans += d.f[f].ans; x.ok += d.f[f].ok; } }
    return t;
  };

  // Study time: counts while the tab is visible and you touched it in the last 2 minutes.
  let lastAct = Date.now();
  ["pointerdown", "keydown", "scroll", "touchstart"].forEach(e => addEventListener(e, () => { lastAct = Date.now(); }, { passive: true }));
  setInterval(() => { if (document.visibilityState === "visible" && Date.now() - lastAct < 120000) { ER.day().secs = (ER.day().secs || 0) + 15; ER.save(); } }, 15000);

  // ---------- toast ----------
  let tt = 0;
  ER.toast = msg => { const t = U.$("#toast"); if (!t) return; t.innerHTML = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600); };

  // ---------- markdown (small, enough for the notes) ----------
  const katex = () => window.katex;
  const tex = (s, display) => { try { return katex() ? katex().renderToString(s, { displayMode: display, throwOnError: false }) : U.esc(s); } catch (e) { return U.esc(s); } };
  const inline = s => {
    const keep = [];
    s = s.replace(/\$([^$\n]+?)\$/g, (_, m) => { keep.push(tex(m, false)); return "\u0000" + (keep.length - 1) + "\u0000"; });
    s = s.replace(/`([^`]+)`/g, (_, m) => { keep.push("<code>" + U.esc(m) + "</code>"); return "\u0000" + (keep.length - 1) + "\u0000"; });
    s = U.esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, "$1<i>$2</i>")
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<a href="#/$1">$2</a>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[+i]);
  };
  ER.md = src => {
    const lines = src.replace(/\r/g, "").split("\n");
    let out = "", i = 0;
    const para = [];
    const flush = () => { if (para.length) { out += "<p>" + inline(para.join(" ")) + "</p>"; para.length = 0; } };
    while (i < lines.length) {
      let L = lines[i];
      if (/^\s*$/.test(L)) { flush(); i++; continue; }
      if (/^\$\$/.test(L.trim())) {
        flush(); let body = L.trim().slice(2);
        if (body.endsWith("$$")) { out += tex(body.slice(0, -2), true); i++; continue; }
        i++; while (i < lines.length && !lines[i].trim().endsWith("$$")) body += "\n" + lines[i++];
        body += "\n" + (lines[i] || "").trim().slice(0, -2); i++;
        out += tex(body, true); continue;
      }
      let m;
      if ((m = L.match(/^(#{1,4})\s+(.*)/))) { flush(); const n = m[1].length; out += `<h${n}>${inline(m[2])}</h${n}>`; i++; continue; }
      if ((m = L.match(/^>\s*\[!(\w+)\]\s*(.*)/))) {
        flush(); const type = m[1].toLowerCase(); const title = m[2] || type[0].toUpperCase() + type.slice(1);
        const body = []; i++;
        while (i < lines.length && /^>/.test(lines[i])) body.push(lines[i++].replace(/^>\s?/, ""));
        out += `<div class="callout ${type}"><div class="ct">${inline(title)}</div>${ER.md(body.join("\n"))}</div>`; continue;
      }
      if (/^\|/.test(L)) {
        flush(); const rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
        const cells = r => r.replace(/^\||\|\s*$/g, "").split("|").map(c => c.trim());
        let html = "<table>";
        rows.forEach((r, k) => { if (k === 1 && /^[\s|:-]+$/.test(r)) return; const tag = k === 0 ? "th" : "td"; html += "<tr>" + cells(r).map(c => `<${tag}>${inline(c)}</${tag}>`).join("") + "</tr>"; });
        out += html + "</table>"; continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(L)) {
        flush(); const ordered = /^\s*\d+\./.test(L); const items = [];
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
          let it = lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, "");
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) it += " " + lines[i++].trim();
          items.push(it);
        }
        out += (ordered ? "<ol>" : "<ul>") + items.map(t => "<li>" + inline(t) + "</li>").join("") + (ordered ? "</ol>" : "</ul>"); continue;
      }
      if (/^---+$/.test(L.trim())) { flush(); out += "<hr>"; i++; continue; }
      para.push(L.trim()); i++;
    }
    flush();
    return out;
  };
  ER.inline = inline;
  ER.tex = tex;
  // Render $...$ maths inside a string that is already HTML (trainer questions and explanations).
  ER.mathify = s => String(s).replace(/\$([^$\n]+?)\$/g, (_, m) => tex(m, false));
})();
