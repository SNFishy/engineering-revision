// EngRev trainer generators (built by tools/make_trainers.js). Defines window.ERT.
(function () {
  "use strict";
  if (window.ERT) return;
  const ER = window.ER = window.ER || {};
  ER.trainers = {};
  ER.addTrainers = (f, ts) => { ER.trainers[f] = (ER.trainers[f] || []).concat(ts.map(t => Object.assign({ field: f }, t))); };
  ER.mathify = s => s;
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


})();
// EngRev figures: small SVG diagrams for trainer questions.
(function () {
  "use strict";
  const ER = window.ER;
  const F = ER.fig = {};
  const C = { line: "#c9cfdb", faint: "#6b7285", gold: "#f5c542", red: "#fb464c", blue: "#4c9bff", green: "#44cf6e", text: "#e3e6ee" };
  const svg = (w, h, body) => `<svg class="fig" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Inter,sans-serif" font-size="12">${body}</svg>`;
  const arrowDown = (x, y1, y2, col, label) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 6}" stroke="${col}" stroke-width="2"/><path d="M${x - 5} ${y2 - 8} L${x} ${y2} L${x + 5} ${y2 - 8}z" fill="${col}"/>${label ? `<text x="${x}" y="${y1 - 4}" fill="${col}" text-anchor="middle" font-weight="700">${label}</text>` : ""}`;

  // Beam: {L (m), type: "ss" | "cant" | "overhang", b (support B position for overhang), loads: [{P, x} | {w, a, b}], labels}
  F.beam = o => {
    const W = 520, H = 170, x0 = 50, x1 = 470, y = 95;
    const sx = x => x0 + (x / o.L) * (x1 - x0);
    let s = `<rect x="${x0}" y="${y - 6}" width="${x1 - x0}" height="12" rx="2" fill="#2a3142" stroke="${C.line}"/>`;
    const pin = x => `<path d="M${x} ${y + 6} l-11 18 h22z" fill="none" stroke="${C.line}" stroke-width="1.6"/><line x1="${x - 16}" y1="${y + 26}" x2="${x + 16}" y2="${y + 26}" stroke="${C.faint}" stroke-width="1.5"/>`;
    const roller = x => `<path d="M${x} ${y + 6} l-11 14 h22z" fill="none" stroke="${C.line}" stroke-width="1.6"/><circle cx="${x - 6}" cy="${y + 24}" r="3.5" fill="none" stroke="${C.line}"/><circle cx="${x + 6}" cy="${y + 24}" r="3.5" fill="none" stroke="${C.line}"/><line x1="${x - 16}" y1="${y + 29}" x2="${x + 16}" y2="${y + 29}" stroke="${C.faint}" stroke-width="1.5"/>`;
    if (o.type === "cant") { s += `<rect x="${x0 - 14}" y="${y - 40}" width="14" height="80" fill="url(#hatch)" stroke="${C.line}"/>`; }
    else if (o.type === "overhang") { s += pin(sx(0)) + roller(sx(o.b)); }
    else s += pin(sx(0)) + roller(sx(o.L));
    (o.loads || []).forEach(ld => {
      if (ld.P != null) s += arrowDown(sx(ld.x), y - 58, y - 7, C.red, ld.label || ld.P + " kN");
      else {
        const a = sx(ld.a), b = sx(ld.b);
        s += `<rect x="${a}" y="${y - 34}" width="${b - a}" height="20" fill="rgba(76,155,255,.12)" stroke="${C.blue}" stroke-dasharray="3 2"/>`;
        const n = Math.max(2, Math.round((b - a) / 34));
        for (let i = 0; i <= n; i++) { const xx = a + (b - a) * i / n; s += `<line x1="${xx}" y1="${y - 34}" x2="${xx}" y2="${y - 10}" stroke="${C.blue}" stroke-width="1.4"/><path d="M${xx - 3.5} ${y - 13} L${xx} ${y - 7} L${xx + 3.5} ${y - 13}z" fill="${C.blue}"/>`; }
        s += `<text x="${(a + b) / 2}" y="${y - 40}" fill="${C.blue}" text-anchor="middle" font-weight="700">${ld.label || ld.w + " kN/m"}</text>`;
      }
    });
    // dimension line
    const marks = [0, o.L].concat((o.loads || []).filter(l => l.P != null).map(l => l.x)).concat(o.type === "overhang" ? [o.b] : []).concat((o.loads || []).filter(l => l.w != null).flatMap(l => [l.a, l.b]));
    const uniq = [...new Set(marks.map(m => +m.toFixed(3)))].sort((a, b) => a - b);
    s += `<line x1="${x0}" y1="${y + 50}" x2="${x1}" y2="${y + 50}" stroke="${C.faint}"/>`;
    uniq.forEach(m => { s += `<line x1="${sx(m)}" y1="${y + 45}" x2="${sx(m)}" y2="${y + 55}" stroke="${C.faint}"/>`; });
    for (let i = 0; i < uniq.length - 1; i++) { const d = +(uniq[i + 1] - uniq[i]).toFixed(2); if (d > 0) s += `<text x="${(sx(uniq[i]) + sx(uniq[i + 1])) / 2}" y="${y + 68}" fill="${C.text}" text-anchor="middle">${d} m</text>`; }
    if (o.type !== "cant") s += `<text x="${sx(0)}" y="${y + 42}" fill="${C.faint}" text-anchor="middle" font-size="11">A</text><text x="${sx(o.type === "overhang" ? o.b : o.L)}" y="${y + 42}" fill="${C.faint}" text-anchor="middle" font-size="11">B</text>`;
    return svg(W, H, `<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="${C.faint}" stroke-width="2"/></pattern></defs>` + s);
  };

  // Planar arm: link lengths and angles in degrees.
  F.arm = (L, th, opt = {}) => {
    const W = 360, H = 260, ox = 150, oy = 190;
    const scale = 150 / L.reduce((a, b) => a + b, 0);
    let x = ox, y = oy, ang = 0, s = `<line x1="20" y1="${oy}" x2="${W - 20}" y2="${oy}" stroke="${C.faint}" stroke-dasharray="4 4"/><line x1="${ox}" y1="${H - 10}" x2="${ox}" y2="20" stroke="${C.faint}" stroke-dasharray="4 4"/>`;
    s += `<rect x="${ox - 16}" y="${oy}" width="32" height="10" fill="#2a3142" stroke="${C.line}"/>`;
    L.forEach((l, i) => {
      ang += (th[i] || 0);
      const nx = x + l * scale * Math.cos(ang * Math.PI / 180), ny = y - l * scale * Math.sin(ang * Math.PI / 180);
      s += `<line x1="${x}" y1="${y}" x2="${nx}" y2="${ny}" stroke="${[C.gold, C.blue, C.green][i % 3]}" stroke-width="7" stroke-linecap="round"/><text x="${(x + nx) / 2 + 8}" y="${(y + ny) / 2 - 8}" fill="${C.text}" font-weight="700">L${i + 1}</text>`;
      s += `<circle cx="${x}" cy="${y}" r="6" fill="#0f1117" stroke="${C.line}" stroke-width="2"/>`;
      x = nx; y = ny;
    });
    s += `<circle cx="${x}" cy="${y}" r="5" fill="${C.red}"/>`;
    if (opt.target) { const tx = ox + opt.target[0] * scale, ty = oy - opt.target[1] * scale; s += `<circle cx="${tx}" cy="${ty}" r="7" fill="none" stroke="${C.red}" stroke-width="2"/><line x1="${tx - 10}" y1="${ty}" x2="${tx + 10}" y2="${ty}" stroke="${C.red}"/><line x1="${tx}" y1="${ty - 10}" x2="${tx}" y2="${ty + 10}" stroke="${C.red}"/>`; }
    s += `<text x="${W - 26}" y="${oy - 6}" fill="${C.faint}">x</text><text x="${ox + 6}" y="30" fill="${C.faint}">y</text>`;
    return svg(W, H, s);
  };

  // Two-resistor divider.
  F.divider = (vin, r1, r2) => svg(300, 190, `
    <line x1="60" y1="30" x2="160" y2="30" stroke="${C.line}" stroke-width="2"/><line x1="60" y1="160" x2="160" y2="160" stroke="${C.line}" stroke-width="2"/>
    <circle cx="60" cy="95" r="18" fill="none" stroke="${C.line}" stroke-width="2"/><text x="60" y="91" text-anchor="middle" fill="${C.text}">+</text><text x="60" y="106" text-anchor="middle" fill="${C.text}">−</text>
    <line x1="60" y1="30" x2="60" y2="77" stroke="${C.line}" stroke-width="2"/><line x1="60" y1="113" x2="60" y2="160" stroke="${C.line}" stroke-width="2"/><text x="20" y="99" fill="${C.gold}" font-weight="700">${vin}</text>
    <line x1="160" y1="30" x2="160" y2="45" stroke="${C.line}" stroke-width="2"/><rect x="150" y="45" width="20" height="40" fill="none" stroke="${C.gold}" stroke-width="2"/><text x="180" y="70" fill="${C.text}">R1 = ${r1}</text>
    <line x1="160" y1="85" x2="160" y2="105" stroke="${C.line}" stroke-width="2"/><rect x="150" y="105" width="20" height="40" fill="none" stroke="${C.gold}" stroke-width="2"/><text x="180" y="130" fill="${C.text}">R2 = ${r2}</text>
    <line x1="160" y1="145" x2="160" y2="160" stroke="${C.line}" stroke-width="2"/><line x1="160" y1="95" x2="250" y2="95" stroke="${C.line}" stroke-width="2"/><circle cx="252" cy="95" r="3" fill="${C.blue}"/><text x="240" y="85" fill="${C.blue}" font-weight="700">Vout</text>
    <line x1="160" y1="160" x2="250" y2="160" stroke="${C.line}" stroke-width="2"/><circle cx="252" cy="160" r="3" fill="${C.blue}"/>`);

  // Resistor colour bands.
  F.resistor = cols => {
    const map = { black: "#111", brown: "#8b4513", red: "#e53935", orange: "#fb8c00", yellow: "#fdd835", green: "#43a047", blue: "#1e88e5", violet: "#8e24aa", grey: "#9e9e9e", white: "#fafafa", gold: "#d4af37", silver: "#c0c0c0" };
    const xs = [118, 146, 174, 222];
    return svg(340, 90, `<line x1="20" y1="45" x2="320" y2="45" stroke="${C.line}" stroke-width="3"/><rect x="95" y="22" width="150" height="46" rx="18" fill="#d8c39a"/>${cols.map((c, i) => `<rect x="${xs[i]}" y="22" width="14" height="46" fill="${map[c]}"/>`).join("")}`);
  };

  // Incline with block.
  F.incline = (deg, label) => {
    const W = 320, H = 170, b = 260, h = Math.tan(deg * Math.PI / 180) * b;
    const hh = Math.min(130, h), bb = hh / Math.tan(deg * Math.PI / 180);
    const x0 = 30, y0 = 150;
    const ang = Math.atan2(hh, bb);
    const mx = x0 + bb * 0.55, my = y0 - hh * 0.55;
    return svg(W, H, `<path d="M${x0} ${y0} L${x0 + bb} ${y0} L${x0 + bb} ${y0 - hh} Z" fill="#1d2230" stroke="${C.line}" stroke-width="1.5"/>
      <g transform="translate(${mx} ${my}) rotate(${-ang * 180 / Math.PI})"><rect x="-22" y="-28" width="44" height="28" fill="rgba(245,197,66,.2)" stroke="${C.gold}" stroke-width="2"/><text x="0" y="-10" text-anchor="middle" fill="${C.text}" font-weight="700">${label || "m"}</text></g>
      <path d="M${x0 + 40} ${y0} A40 40 0 0 0 ${x0 + 40 * Math.cos(ang)} ${y0 - 40 * Math.sin(ang)}" fill="none" stroke="${C.faint}"/><text x="${x0 + 48}" y="${y0 - 8}" fill="${C.text}">${deg}°</text>`);
  };
})();

// Mechanical & Aerospace trainers. Each gen() returns a fresh randomised question.
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const g = 9.81;
  // Fact-quiz helper: pick a row [question, answer, wrong1, wrong2, wrong3, explanation?]
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  ER.addTrainers("mech", [
    // ---------- statics ----------
    { id: "m-resolve", name: "Resolve a force", desc: "Split a force into x and y components.", gen() {
      const F = ri(20, 400), th = ri(10, 80), c = pick(["x", "y"]);
      const v = c === "x" ? F * Math.cos(rad(th)) : F * Math.sin(rad(th));
      return { q: `A force of <b>${F} N</b> acts at <b>${th}°</b> above the horizontal. Find its <b>${c}</b>-component.`, a: v, unit: "N", ex: `$F_${c} = F\\${c === "x" ? "cos" : "sin"}\\theta = ${F}\\times\\${c === "x" ? "cos" : "sin"}${th}° = ${sig(v)}$ N` };
    } },
    { id: "m-moment", name: "Moments about a point", desc: "Moment = force × perpendicular distance.", gen() {
      const F = ri(5, 120), d = rf(0.2, 3, 2), th = pick([90, 90, 30, 45, 60]);
      const M = F * d * Math.sin(rad(th));
      return { q: `A spanner handle is <b>${d} m</b> long. A force of <b>${F} N</b> is applied at the end at <b>${th}°</b> to the handle. What moment does it create about the nut?`, a: M, unit: "N·m", ex: `$M = Fd\\sin\\theta = ${F}\\times${d}\\times\\sin${th}° = ${sig(M)}$ N·m. Only the component perpendicular to the handle turns the nut.` };
    } },
    { id: "m-friction", name: "Friction on a slope", desc: "Will the block slide? Friction force and limiting angle.", gen() {
      const m = ri(2, 60), th = ri(10, 40), mu = rf(0.15, 0.8, 2);
      const t = pick(["normal", "limit", "angle"]);
      if (t === "angle") { const a = deg(Math.atan(mu)); return { q: `A block rests on a ramp with coefficient of static friction μ = <b>${mu}</b>. At what ramp angle does it just start to slide?`, a, unit: "°", fig: ER.fig.incline(Math.round(a), "θ?"), ex: `Sliding starts when $\\tan\\theta = \\mu$, so $\\theta = \\tan^{-1}(${mu}) = ${sig(a)}°$.` }; }
      const N = m * g * Math.cos(rad(th));
      if (t === "normal") return { q: `A <b>${m} kg</b> block sits on a <b>${th}°</b> slope. Find the normal reaction.`, a: N, unit: "N", fig: ER.fig.incline(th, m + " kg"), ex: `$N = mg\\cos\\theta = ${m}\\times9.81\\times\\cos${th}° = ${sig(N)}$ N` };
      const Fm = mu * N;
      return { q: `A <b>${m} kg</b> block on a <b>${th}°</b> slope, μ = <b>${mu}</b>. What is the maximum (limiting) friction force?`, a: Fm, unit: "N", fig: ER.fig.incline(th, m + " kg"), ex: `$F_{max} = \\mu N = \\mu mg\\cos\\theta = ${sig(Fm)}$ N. The block slides if $mg\\sin\\theta = ${sig(m * g * Math.sin(rad(th)))}$ N is bigger than this.` };
    } },
    { id: "m-units", name: "Unit conversions", desc: "Imperial and SI conversions used in aerospace.", gen() {
      const rows = [
        ["in", "mm", 25.4], ["ft", "m", 0.3048], ["lb (force)", "N", 4.448], ["psi", "kPa", 6.895], ["hp", "kW", 0.7457], ["knot", "m/s", 0.5144], ["US gal", "L", 3.785], ["in³", "cm³", 16.387], ["lb·ft", "N·m", 1.356], ["mile", "km", 1.609]];
      const r = pick(rows), x = ri(2, 500);
      const back = Math.random() < 0.3;
      if (back) return { q: `Convert <b>${fix(x * r[2], 2)} ${r[1]}</b> to <b>${r[0]}</b>.`, a: x, unit: r[0], ex: `1 ${r[0]} = ${r[2]} ${r[1]}, so divide: ${fix(x * r[2], 2)} ÷ ${r[2]} = ${x}.` };
      return { q: `Convert <b>${x} ${r[0]}</b> to <b>${r[1]}</b>.`, a: x * r[2], unit: r[1], ex: `1 ${r[0]} = ${r[2]} ${r[1]}, so ${x} × ${r[2]} = ${sig(x * r[2], 4)} ${r[1]}.` };
    } },
    // ---------- stress ----------
    { id: "m-stress", name: "Direct stress", desc: "σ = F/A for rods and bolts.", gen() {
      const d = ri(6, 40), F = ri(2, 120);
      const A = Math.PI * d * d / 4, s = F * 1000 / A;
      return { q: `A round bar of diameter <b>${d} mm</b> carries a tensile load of <b>${F} kN</b>. Find the stress.`, a: s, unit: "MPa", ex: `$A = \\pi d^2/4 = ${sig(A)}$ mm², $\\sigma = F/A = ${F * 1000}/${sig(A)} = ${sig(s)}$ MPa (N/mm²).` };
    } },
    { id: "m-strain", name: "Strain and extension", desc: "Hooke's law: ε = σ/E, δ = εL.", gen() {
      const mat = pick([["steel", 200], ["aluminium", 70], ["titanium", 110], ["copper", 120]]);
      const s = ri(20, 250), L = rs(200, 3000, 100);
      const e = s / (mat[1] * 1000), dL = e * L;
      return { q: `A ${mat[0]} bar (E = ${mat[1]} GPa) is ${L} mm long and is stressed to <b>${s} MPa</b>. How much does it stretch?`, a: dL, unit: "mm", ex: `$\\varepsilon = \\sigma/E = ${s}/${mat[1] * 1000} = ${sig(e)}$; $\\delta = \\varepsilon L = ${sig(dL)}$ mm.` };
    } },
    { id: "m-thermal", name: "Thermal expansion", desc: "δ = αLΔT and thermal stress.", gen() {
      const mat = pick([["steel", 12e-6, 200], ["aluminium", 23e-6, 70], ["brass", 19e-6, 100]]);
      const L = rf(0.5, 20, 1), dT = ri(20, 120);
      if (Math.random() < 0.5) { const d = mat[1] * L * 1000 * dT; return { q: `A ${mat[0]} rod (α = ${mat[1] * 1e6}×10⁻⁶ /°C) of length ${L} m warms by ${dT} °C. Free expansion?`, a: d, unit: "mm", ex: `$\\delta = \\alpha L \\Delta T = ${mat[1]}\\times${L * 1000}\\times${dT} = ${sig(d)}$ mm` }; }
      const s = mat[2] * 1000 * mat[1] * dT;
      return { q: `A ${mat[0]} bar (α = ${mat[1] * 1e6}×10⁻⁶ /°C, E = ${mat[2]} GPa) is fixed between rigid walls and heated by ${dT} °C. What stress develops?`, a: s, unit: "MPa", ex: `Fully restrained: $\\sigma = E\\alpha\\Delta T = ${mat[2] * 1000}\\times${mat[1]}\\times${dT} = ${sig(s)}$ MPa (compressive).` };
    } },
    { id: "m-fos", name: "Factor of safety", desc: "FoS = failure stress / working stress.", gen() {
      const t = pick(["fos", "allow", "load"]); const sy = pick([250, 275, 355, 450, 500]), n = pick([1.5, 2, 2.5, 3, 4]);
      if (t === "fos") { const w = ri(60, 200); return { q: `A part made of steel with yield strength ${sy} MPa works at ${w} MPa. Factor of safety?`, a: sy / w, ex: `FoS = ${sy}/${w} = ${fix(sy / w, 2)}` }; }
      if (t === "allow") return { q: `Yield strength ${sy} MPa, required factor of safety ${n}. Allowable stress?`, a: sy / n, unit: "MPa", ex: `${sy}/${n} = ${sig(sy / n)} MPa` };
      const A = ri(50, 500); return { q: `A tie of area ${A} mm² is steel with yield ${sy} MPa. Using FoS ${n}, what is the maximum safe load?`, a: sy / n * A / 1000, unit: "kN", ex: `Allowable = ${sy}/${n} = ${sig(sy / n)} MPa; load = ${sig(sy / n)} × ${A} = ${sig(sy / n * A / 1000)} kN.` };
    } },
    { id: "m-bending", name: "Bending stress", desc: "σ = My/I for rectangular sections.", gen() {
      const b = rs(20, 120, 10), h = rs(40, 300, 10), M = rf(0.5, 40, 1);
      const I = b * h ** 3 / 12, s = M * 1e6 * (h / 2) / I;
      return { q: `A rectangular beam ${b} mm wide and ${h} mm deep carries a bending moment of <b>${M} kN·m</b>. Maximum bending stress?`, a: s, unit: "MPa", ex: `$I = bh^3/12 = ${sig(I)}$ mm⁴, $y = h/2 = ${h / 2}$ mm, $\\sigma = My/I = ${sig(s)}$ MPa.` };
    } },
    { id: "m-secmom", name: "Second moment of area", desc: "I for rectangles, circles and tubes.", gen() {
      const t = pick(["rect", "circ", "tube"]);
      if (t === "rect") { const b = rs(10, 200, 10), h = rs(10, 300, 10); return { q: `Find I about the horizontal centroidal axis of a rectangle ${b} mm wide, ${h} mm deep.`, a: b * h ** 3 / 12, unit: "mm⁴", ex: `$I = bh^3/12 = ${sig(b * h ** 3 / 12)}$ mm⁴` }; }
      if (t === "circ") { const d = rs(10, 150, 5); const I = Math.PI * d ** 4 / 64; return { q: `Find I for a solid circular section of diameter ${d} mm.`, a: I, unit: "mm⁴", ex: `$I = \\pi d^4/64 = ${sig(I)}$ mm⁴` }; }
      const D = rs(40, 200, 10), d = D - 2 * rs(3, 15, 1); const I = Math.PI * (D ** 4 - d ** 4) / 64;
      return { q: `Find I for a tube, outside diameter ${D} mm, inside diameter ${d} mm.`, a: I, unit: "mm⁴", ex: `$I = \\pi(D^4-d^4)/64 = ${sig(I)}$ mm⁴` };
    } },
    { id: "m-torsion", name: "Shaft torsion", desc: "τ = Tr/J for solid shafts.", gen() {
      const d = rs(10, 100, 5), T = rf(0.05, 10, 2);
      const J = Math.PI * d ** 4 / 32, tau = T * 1e6 * (d / 2) / J;
      return { q: `A solid shaft of diameter ${d} mm carries a torque of <b>${T} kN·m</b>. Maximum shear stress?`, a: tau, unit: "MPa", ex: `$J = \\pi d^4/32 = ${sig(J)}$ mm⁴; $\\tau = Tr/J = 16T/(\\pi d^3) = ${sig(tau)}$ MPa.` };
    } },
    { id: "m-shaftpower", name: "Shaft power", desc: "P = Tω = 2πNT/60.", gen() {
      const N = rs(300, 6000, 50), T = ri(10, 900);
      if (Math.random() < 0.5) { const P = 2 * Math.PI * N * T / 60 / 1000; return { q: `A shaft turns at ${N} rpm with torque ${T} N·m. Power?`, a: P, unit: "kW", ex: `$P = 2\\pi NT/60 = ${sig(P)}$ kW` }; }
      const P = ri(5, 300); const TT = P * 1000 * 60 / (2 * Math.PI * N);
      return { q: `A motor delivers ${P} kW at ${N} rpm. What torque is on the shaft?`, a: TT, unit: "N·m", ex: `$T = 60P/(2\\pi N) = ${sig(TT)}$ N·m` };
    } },
    // ---------- dynamics ----------
    { id: "m-suvat", name: "SUVAT", desc: "Constant acceleration problems.", gen() {
      const u = ri(0, 30), a = rf(0.5, 6, 1), t = ri(2, 20), k = pick(["v", "s", "a"]);
      const v = u + a * t, s = u * t + 0.5 * a * t * t;
      if (k === "v") return { q: `A car starts at ${u} m/s and accelerates at ${a} m/s² for ${t} s. Final speed?`, a: v, unit: "m/s", ex: `$v = u + at = ${u} + ${a}\\times${t} = ${sig(v)}$ m/s` };
      if (k === "s") return { q: `A car starts at ${u} m/s and accelerates at ${a} m/s² for ${t} s. Distance covered?`, a: s, unit: "m", ex: `$s = ut + \\tfrac12at^2 = ${sig(s)}$ m` };
      return { q: `An aircraft accelerates from ${u} m/s to ${fix(v, 1)} m/s over ${fix(s, 1)} m of runway. Acceleration?`, a: (v * v - u * u) / (2 * s), unit: "m/s²", ex: `$v^2 = u^2 + 2as \\Rightarrow a = (v^2-u^2)/2s = ${sig((v * v - u * u) / (2 * s))}$ m/s²` };
    } },
    { id: "m-energy", name: "Energy and power", desc: "KE, PE, work and power.", gen() {
      const m = ri(1, 2000), t = pick(["ke", "pe", "pow"]);
      if (t === "ke") { const v = ri(2, 60); return { q: `Kinetic energy of a ${m} kg mass at ${v} m/s?`, a: 0.5 * m * v * v / 1000, unit: "kJ", ex: `$KE = \\tfrac12mv^2 = ${sig(0.5 * m * v * v)}$ J` }; }
      if (t === "pe") { const h = ri(2, 200); return { q: `A ${m} kg load is lifted ${h} m. Gain in potential energy?`, a: m * g * h / 1000, unit: "kJ", ex: `$PE = mgh = ${sig(m * g * h)}$ J` }; }
      const h = ri(2, 40), tt = ri(5, 120); return { q: `A crane lifts ${m} kg through ${h} m in ${tt} s. Useful power?`, a: m * g * h / tt / 1000, unit: "kW", ex: `$P = mgh/t = ${sig(m * g * h / tt)}$ W` };
    } },
    { id: "m-gears", name: "Gear trains", desc: "Gear ratios, speeds and torques.", gen() {
      const t1 = ri(12, 40), t2 = ri(30, 120), N1 = rs(500, 3000, 100);
      if (Math.random() < 0.5) return { q: `A ${t1}-tooth pinion at ${N1} rpm drives a ${t2}-tooth gear. Output speed?`, a: N1 * t1 / t2, unit: "rpm", ex: `$N_2 = N_1 t_1/t_2 = ${N1}\\times${t1}/${t2} = ${sig(N1 * t1 / t2)}$ rpm` };
      const T1 = ri(5, 100), eff = pick([1, 0.95, 0.9]);
      return { q: `A ${t1}-tooth pinion with ${T1} N·m input torque drives a ${t2}-tooth gear. Efficiency ${eff * 100}%. Output torque?`, a: T1 * t2 / t1 * eff, unit: "N·m", ex: `$T_2 = T_1 (t_2/t_1)\\eta = ${sig(T1 * t2 / t1 * eff)}$ N·m. Speed drops, torque rises.` };
    } },
    { id: "m-momentum", name: "Momentum and impulse", desc: "Collisions and F·t = Δmv.", gen() {
      const m1 = ri(1, 20), m2 = ri(1, 20), u1 = ri(2, 15);
      if (Math.random() < 0.5) { const v = m1 * u1 / (m1 + m2); return { q: `A ${m1} kg trolley at ${u1} m/s hits a stationary ${m2} kg trolley and they couple together. Common speed?`, a: v, unit: "m/s", ex: `Momentum conserved: $v = m_1u_1/(m_1+m_2) = ${sig(v)}$ m/s` }; }
      const t = rf(0.01, 0.5, 2); return { q: `A ${m1} kg mass moving at ${u1} m/s is brought to rest in ${t} s. Average force?`, a: m1 * u1 / t, unit: "N", ex: `$F = \\Delta(mv)/t = ${m1}\\times${u1}/${t} = ${sig(m1 * u1 / t)}$ N` };
    } },
    { id: "m-rotdyn", name: "Rotational dynamics", desc: "T = Iα, rotational KE.", gen() {
      const m = ri(2, 100), r = rf(0.1, 1, 2), I = 0.5 * m * r * r;
      if (Math.random() < 0.5) { const T = ri(5, 200); return { q: `A solid disc flywheel, mass ${m} kg, radius ${r} m, has a torque of ${T} N·m applied. Angular acceleration?`, a: T / I, unit: "rad/s²", ex: `$I = \\tfrac12mr^2 = ${sig(I)}$ kg·m²; $\\alpha = T/I = ${sig(T / I)}$ rad/s²` }; }
      const N = rs(500, 5000, 100), w = 2 * Math.PI * N / 60; return { q: `Rotational KE of a solid disc (${m} kg, radius ${r} m) spinning at ${N} rpm?`, a: 0.5 * I * w * w / 1000, unit: "kJ", ex: `$\\omega = ${sig(w)}$ rad/s; $KE = \\tfrac12I\\omega^2 = ${sig(0.5 * I * w * w)}$ J` };
    } },
    // ---------- thermodynamics ----------
    { id: "m-gaslaw", name: "Gas laws", desc: "pV = mRT and combined gas law.", gen() {
      const p1 = ri(100, 500), V1 = rf(0.5, 5, 1), T1 = ri(280, 350), T2 = ri(300, 700), V2 = rf(0.2, 5, 1);
      const p2 = p1 * V1 * T2 / (T1 * V2);
      return { q: `A gas at ${p1} kPa, ${V1} L and ${T1} K is changed to ${V2} L and ${T2} K. New pressure?`, a: p2, unit: "kPa", ex: `$p_2 = p_1V_1T_2/(T_1V_2) = ${sig(p2)}$ kPa. Temperatures must be in kelvin.` };
    } },
    { id: "m-carnot", name: "Carnot efficiency", desc: "Maximum efficiency η = 1 − Tc/Th.", gen() {
      const Th = ri(400, 1500), Tc = ri(10, 60);
      const e = 1 - (Tc + 273) / (Th + 273);
      return { q: `A heat engine works between ${Th} °C and ${Tc} °C. Maximum (Carnot) efficiency?`, a: e * 100, unit: "%", ex: `Use kelvin: $\\eta = 1 - ${Tc + 273}/${Th + 273} = ${sig(e * 100)}\\%$` };
    } },
    { id: "m-otto", name: "Otto cycle efficiency", desc: "η = 1 − 1/r^(γ−1) for piston engines.", gen() {
      const r = pick([6, 7, 7.5, 8, 8.5, 9, 10, 11]), gm = 1.4;
      if (Math.random() < 0.7) { const e = 1 - 1 / r ** (gm - 1); return { q: `An ideal Otto cycle engine has a compression ratio of ${r}:1 (γ = 1.4). Thermal efficiency?`, a: e * 100, unit: "%", ex: `$\\eta = 1 - r^{1-\\gamma} = 1 - ${r}^{-0.4} = ${sig(e * 100)}\\%$. The FAA handbook notes higher compression raises efficiency but also detonation risk.` }; }
      const e = rf(0.45, 0.62, 2); const rr = (1 / (1 - e)) ** (1 / 0.4);
      return { q: `What compression ratio gives an ideal Otto efficiency of ${e * 100}% (γ = 1.4)?`, a: rr, ex: `$r = (1/(1-\\eta))^{1/0.4} = ${sig(rr)}$` };
    } },
    { id: "m-cr", name: "Compression ratio", desc: "From swept and clearance volume (FAA ch.1).", gen() {
      const Vs = ri(40, 160), Vc = ri(10, 30);
      if (Math.random() < 0.5) return { q: `A cylinder has ${Vs + Vc} in³ with the piston at bottom dead centre and ${Vc} in³ at top dead centre. Compression ratio?`, a: (Vs + Vc) / Vc, ex: `CR = total volume ÷ clearance volume = ${Vs + Vc}/${Vc} = ${fix((Vs + Vc) / Vc, 2)}:1. The FAA handbook example is 140/20 = 7:1.` };
      return { q: `Swept volume ${Vs} in³, clearance volume ${Vc} in³. Compression ratio?`, a: (Vs + Vc) / Vc, ex: `CR = (swept + clearance)/clearance = ${Vs + Vc}/${Vc} = ${fix((Vs + Vc) / Vc, 2)}:1` };
    } },
    // ---------- fluids ----------
    { id: "m-pressure", name: "Hydrostatic pressure", desc: "p = ρgh, gauge and absolute.", gen() {
      const fl = pick([["water", 1000], ["sea water", 1025], ["oil", 870], ["mercury", 13600]]), h = rf(0.2, 40, 1);
      const p = fl[1] * g * h / 1000;
      if (Math.random() < 0.6) return { q: `Gauge pressure at a depth of ${h} m in ${fl[0]} (ρ = ${fl[1]} kg/m³)?`, a: p, unit: "kPa", ex: `$p = \\rho g h = ${fl[1]}\\times9.81\\times${h} = ${sig(p * 1000)}$ Pa` };
      return { q: `Absolute pressure at ${h} m depth in ${fl[0]} (ρ = ${fl[1]} kg/m³), atmospheric 101.3 kPa?`, a: p + 101.3, unit: "kPa", ex: `Absolute = atmospheric + gauge = 101.3 + ${sig(p)} = ${sig(p + 101.3)} kPa` };
    } },
    { id: "m-bernoulli", name: "Bernoulli", desc: "Pressure drop as flow speeds up.", gen() {
      const rho = pick([1.225, 1000]), v1 = rho > 2 ? rf(0.5, 3, 1) : ri(20, 80), v2 = v1 * rf(1.5, 3, 1);
      const dp = 0.5 * rho * (v2 * v2 - v1 * v1);
      return { q: `${rho > 2 ? "Water" : "Air"} (ρ = ${rho} kg/m³) speeds up from ${v1} m/s to ${fix(v2, 2)} m/s in a horizontal duct. Pressure drop?`, a: dp, unit: "Pa", ex: `$\\Delta p = \\tfrac12\\rho(v_2^2 - v_1^2) = ${sig(dp)}$ Pa. This is the venturi effect used in carburettors.` };
    } },
    { id: "m-reynolds", name: "Reynolds number", desc: "Re = ρvD/μ and laminar vs turbulent.", gen() {
      const fl = pick([["water", 1000, 1e-3], ["air", 1.2, 1.8e-5], ["oil", 900, 0.1]]);
      const v = rf(0.1, 5, 2), D = rf(0.01, 0.3, 3);
      const Re = fl[1] * v * D / fl[2];
      if (Math.random() < 0.5) return { q: `${fl[0]} (ρ = ${fl[1]}, μ = ${fl[2]} Pa·s) flows at ${v} m/s in a ${D * 1000} mm pipe. Reynolds number?`, a: Re, ex: `$Re = \\rho vD/\\mu = ${sig(Re)}$` };
      const kind = Re < 2300 ? "Laminar" : Re > 4000 ? "Turbulent" : "Transitional";
      return { q: `${fl[0]} (ρ = ${fl[1]}, μ = ${fl[2]} Pa·s) flows at ${v} m/s in a ${D * 1000} mm pipe. What is the flow regime?`, choices: ["Laminar", "Transitional", "Turbulent"], a: kind, keepOrder: true, ex: `$Re = ${sig(Re)}$. Pipe flow: laminar below ~2300, turbulent above ~4000.` };
    } },
    { id: "m-continuity", name: "Continuity", desc: "A₁v₁ = A₂v₂.", gen() {
      const d1 = rs(50, 300, 10), d2 = rs(20, d1 - 10, 5), v1 = rf(0.5, 4, 1);
      const v2 = v1 * (d1 / d2) ** 2;
      return { q: `Water flows at ${v1} m/s in a ${d1} mm pipe that narrows to ${d2} mm. Speed in the narrow part?`, a: v2, unit: "m/s", ex: `$v_2 = v_1(d_1/d_2)^2 = ${sig(v2)}$ m/s` };
    } },
    // ---------- flight ----------
    { id: "m-lift", name: "Lift equation", desc: "L = ½ρv²SC_L.", gen() {
      const rho = pick([1.225, 1.112, 0.905, 0.736]), v = ri(30, 90), S = rf(10, 40, 1), CL = rf(0.3, 1.4, 2);
      if (Math.random() < 0.6) { const L = 0.5 * rho * v * v * S * CL; return { q: `Wing area ${S} m², C<sub>L</sub> = ${CL}, air density ${rho} kg/m³, airspeed ${v} m/s. Lift?`, a: L / 1000, unit: "kN", ex: `$L = \\tfrac12\\rho v^2 S C_L = ${sig(L)}$ N` }; }
      const m = ri(600, 3000); const vs = Math.sqrt(2 * m * g / (rho * S * CL));
      return { q: `A ${m} kg aircraft has wing area ${S} m² and C<sub>L,max</sub> = ${CL}. Stall speed at ρ = ${rho} kg/m³?`, a: vs, unit: "m/s", ex: `At stall $L = W$: $v_s = \\sqrt{2W/(\\rho S C_{L,max})} = ${sig(vs)}$ m/s` };
    } },
    { id: "m-mach", name: "Mach number", desc: "M = v/a, a = √(γRT).", gen() {
      const T = ri(-56, 30), v = ri(80, 600);
      const a = Math.sqrt(1.4 * 287 * (T + 273.15));
      if (Math.random() < 0.5) return { q: `Speed of sound in air at ${T} °C?`, a, unit: "m/s", ex: `$a = \\sqrt{\\gamma R T} = \\sqrt{1.4\\times287\\times${fix(T + 273.15, 2)}} = ${sig(a)}$ m/s` };
      return { q: `An aircraft flies at ${v} m/s where the air is ${T} °C. Mach number?`, a: v / a, ex: `$a = ${sig(a)}$ m/s; $M = v/a = ${sig(v / a)}$` };
    } },
    { id: "m-loadfactor", name: "Load factor in a turn", desc: "n = 1/cos(bank).", gen() {
      const b = pick([15, 30, 45, 50, 60, 70]);
      const n = 1 / Math.cos(rad(b));
      if (Math.random() < 0.5) return { q: `Load factor in a level ${b}° banked turn?`, a: n, unit: "g", ex: `$n = 1/\\cos\\phi = ${sig(n)}$ g` };
      const vs = ri(45, 70); return { q: `An aircraft stalls at ${vs} kt wings-level. Stall speed in a level ${b}° banked turn?`, a: vs * Math.sqrt(n), unit: "kt", ex: `$v_{s,turn} = v_s\\sqrt n = ${vs}\\times\\sqrt{${sig(n)}} = ${sig(vs * Math.sqrt(n))}$ kt` };
    } },
    { id: "m-wingload", name: "Wing loading and aspect ratio", desc: "W/S and AR = b²/S.", gen() {
      const S = rf(10, 60, 1), b = rf(8, 30, 1), m = ri(500, 6000);
      if (Math.random() < 0.5) return { q: `Wing span ${b} m, wing area ${S} m². Aspect ratio?`, a: b * b / S, ex: `$AR = b^2/S = ${sig(b * b / S)}$` };
      return { q: `A ${m} kg aircraft has ${S} m² of wing. Wing loading?`, a: m * g / S, unit: "N/m²", ex: `$W/S = mg/S = ${sig(m * g / S)}$ N/m²` };
    } },
    { id: "m-prop", name: "Propeller efficiency", desc: "η = thrust power / shaft power (FAA ch.7).", gen() {
      const T = ri(1000, 8000), v = ri(30, 90), P = ri(80, 600);
      const e = T * v / (P * 1000);
      if (e > 0.95 || e < 0.3) return this.gen();
      return { q: `A propeller absorbs ${P} kW of shaft power and produces ${T} N of thrust at ${v} m/s. Propeller efficiency?`, a: e * 100, unit: "%", ex: `$\\eta = Tv/P = ${T}\\times${v}/${P * 1000} = ${sig(e * 100)}\\%$. The FAA handbook gives typical values of 50% to 87%.` };
    } },
    { id: "m-cg", name: "Weight and balance (CG)", desc: "CG = Σmoments / Σweights.", gen() {
      const items = [["Empty aircraft", ri(1400, 2000), rf(35, 40, 1)], ["Pilot and passenger", ri(300, 400), rf(36, 38, 1)], ["Fuel", ri(150, 300), rf(46, 48, 1)], ["Baggage", ri(20, 100), rf(90, 100, 1)]];
      const W = items.reduce((s, r) => s + r[1], 0), M = items.reduce((s, r) => s + r[1] * r[2], 0);
      return { q: `Find the CG (inches aft of datum):<table class="mini">${items.map(r => `<tr><td>${r[0]}</td><td>${r[1]} lb</td><td>arm ${r[2]} in</td></tr>`).join("")}</table>`, a: M / W, unit: "in", tol: { abs: 0.15 }, ex: `Total weight ${W} lb, total moment ${sig(M, 6)} lb·in, CG = ${fix(M / W, 2)} in.` };
    } },
    { id: "m-natfreq", name: "Natural frequency", desc: "f = (1/2π)√(k/m).", gen() {
      const k = ri(1, 200) * 1000, m = rf(0.5, 100, 1);
      if (Math.random() < 0.6) { const f = Math.sqrt(k / m) / (2 * Math.PI); return { q: `A ${m} kg mass sits on a spring of stiffness ${k / 1000} kN/m. Natural frequency?`, a: f, unit: "Hz", ex: `$f_n = \\frac{1}{2\\pi}\\sqrt{k/m} = ${sig(f)}$ Hz` }; }
      const d = rf(0.5, 20, 1); const f = Math.sqrt(g / (d / 1000)) / (2 * Math.PI);
      return { q: `A machine compresses its mounts by ${d} mm under its own weight. Natural frequency?`, a: f, unit: "Hz", ex: `$f_n = \\frac{1}{2\\pi}\\sqrt{g/\\delta_{st}} = ${sig(f)}$ Hz` };
    } },
    { id: "m-fatigue", name: "Fatigue and stress range", desc: "Mean stress, amplitude and stress ratio.", gen() {
      const smax = ri(100, 400), smin = ri(-200, smax - 20), k = pick(["mean", "amp", "R"]);
      const mean = (smax + smin) / 2, amp = (smax - smin) / 2;
      if (k === "mean") return { q: `Cyclic stress between ${smin} and ${smax} MPa. Mean stress?`, a: mean, unit: "MPa", tol: { abs: 0.5 }, ex: `σ<sub>m</sub> = (σ<sub>max</sub> + σ<sub>min</sub>)/2 = ${mean} MPa` };
      if (k === "amp") return { q: `Cyclic stress between ${smin} and ${smax} MPa. Stress amplitude?`, a: amp, unit: "MPa", tol: { abs: 0.5 }, ex: `σ<sub>a</sub> = (σ<sub>max</sub> − σ<sub>min</sub>)/2 = ${amp} MPa` };
      return { q: `Cyclic stress between ${smin} and ${smax} MPa. Stress ratio R?`, a: smin / smax, tol: { abs: 0.01 }, ex: `R = σ<sub>min</sub>/σ<sub>max</sub> = ${fix(smin / smax, 3)}. Fully reversed loading is R = −1.` };
    } },

    // ---------- FAA Powerplant Handbook trainers ----------
    { id: "m-plank", name: "PLANK indicated horsepower", desc: "ihp = PLANK / 33,000 (FAA ch.1).", gen() {
      const P = ri(120, 200), L = rf(0.3, 0.6, 3), A = ri(15, 40), N = rs(2000, 2800, 100), K = pick([4, 6, 8, 9]);
      const ihp = P * L * A * (N / 2) * K / 33000;
      return { q: `Find the indicated horsepower of a four-stroke engine: IMEP <b>${P} psi</b>, stroke <b>${L} ft</b>, piston area <b>${A} in²</b>, <b>${N} rpm</b>, <b>${K} cylinders</b>.`, a: ihp, unit: "hp", ex: `For a four-stroke, N = rpm/2 power strokes per minute: $ihp = PLANK/33000 = ${P}\\times${L}\\times${A}\\times${N / 2}\\times${K}/33000 = ${sig(ihp)}$ hp. (1 hp = 33,000 ft·lb/min.)` };
    } },
    { id: "m-bhp", name: "Prony brake bhp", desc: "bhp = 2π × torque × rpm / 33,000 (FAA ch.1).", gen() {
      const F = ri(100, 300), r = rf(2, 4, 2), N = rs(2000, 3200, 100);
      if (Math.random() < 0.7) { const bhp = 2 * Math.PI * F * r * N / 33000; return { q: `On a prony brake the scale reads <b>${F} lb</b> on an arm of <b>${r} ft</b> at <b>${N} rpm</b>. Brake horsepower?`, a: bhp, unit: "bhp", ex: `Torque = ${F}×${r} = ${sig(F * r)} lb·ft; $bhp = 2\\pi T N/33000 = ${sig(bhp)}$. The FAA example (200 lb, 3.18 ft, 3000 rpm) gives about 363 bhp.` }; }
      const ihp = ri(150, 400), fr = pick([0.1, 0.12, 0.15]);
      return { q: `An engine develops ${ihp} ihp and friction horsepower is ${fr * 100}% of it. Brake horsepower?`, a: ihp * (1 - fr), unit: "bhp", ex: `bhp = ihp − fhp = ${ihp} − ${sig(ihp * fr)} = ${sig(ihp * (1 - fr))}. The handbook says friction hp is typically 10–15% of ihp. Mechanical efficiency = bhp/ihp = ${(1 - fr) * 100}%.` };
    } },
    { id: "m-displacement", name: "Engine displacement", desc: "Bore, stroke and cylinders (FAA ch.1).", gen() {
      const b = pick([4.875, 5, 5.125, 5.25, 4.5, 4.375]), s = pick([3.875, 4.375, 4.5, 4.75, 3.5]), n = pick([4, 6, 9, 14]);
      const A = Math.PI * b * b / 4, D = A * s * n;
      return { q: `An engine has bore <b>${b} in</b>, stroke <b>${s} in</b> and <b>${n} cylinders</b>. Total displacement?`, a: D, unit: "in³", ex: `Piston area = π×${b}²/4 = ${sig(A, 4)} in²; one cylinder = ${sig(A * s, 4)} in³; total = ${sig(D, 4)} in³.` };
    } },
    { id: "m-afr", name: "Fuel/air mixtures", desc: "Ratios, rich vs lean (FAA ch.2).", gen() {
      const t = pick(["ratio", "fa", "kind", "kind"]);
      if (t === "ratio") { const air = ri(8, 16), fuel = 1; const lb = ri(5, 30); return { q: `An engine burns ${lb} lb of fuel per hour at a ${air}:1 air/fuel ratio by weight. How many lb of air per hour?`, a: lb * air, unit: "lb", ex: `Air = fuel × ratio = ${lb} × ${air} = ${lb * air} lb/h` }; }
      if (t === "fa") { const r = pick([8, 10, 12, 12.5, 13.3, 15, 16]); return { q: `Express an air/fuel ratio of ${r}:1 as a fuel/air ratio (decimal).`, a: 1 / r, tol: { abs: 0.0015 }, ex: `Fuel/air = 1/${r} = ${fix(1 / r, 4)}. Handbook: best power 0.0725–0.080, best economy 0.060–0.065.` }; }
      const opts = [["About 15:1", "Chemically correct (stoichiometric)"], ["About 12:1", "Maximum power (rich)"], ["Leaner than about 16:1", "Too lean to burn reliably"], ["Richer than about 8:1", "Too rich to burn reliably"]];
      const r = pick(opts);
      return { q: `According to the FAA Powerplant Handbook, an air/fuel ratio of <b>${r[0]}</b> is…`, choices: opts.map(o => o[1]), a: r[1], ex: "The handbook gives a combustible range of roughly 8:1 to 16:1, with ~12:1 for max power and ~15:1 as the chemically correct mixture." };
    } },
    { id: "m-sfc", name: "Specific fuel consumption", desc: "SFC = lb fuel / hp / h (FAA ch.1).", gen() {
      const hp = ri(150, 450), sfc = rf(0.4, 0.6, 2);
      if (Math.random() < 0.5) return { q: `An engine produces ${hp} bhp with an SFC of ${sfc} lb/hp/h. Fuel flow?`, a: hp * sfc, unit: "lb/h", ex: `Fuel flow = SFC × bhp = ${sig(hp * sfc)} lb/h. At 6 lb/US gal that is ${sig(hp * sfc / 6)} gal/h.` };
      const ff = Math.round(hp * sfc); return { q: `An engine burns ${ff} lb/h producing ${hp} bhp. SFC?`, a: ff / hp, unit: "lb/hp/h", tol: { abs: 0.005 }, ex: `SFC = ${ff}/${hp} = ${fix(ff / hp, 3)} lb/hp/h. Lower is more economical.` };
    } },
    { id: "m-venturi", name: "Carburettor venturi", desc: "Venturi speed-up and carb icing facts (FAA ch.2).", gen() {
      if (Math.random() < 0.5) { const d1 = rs(50, 80, 2), d2 = rs(25, 44, 1), v1 = ri(20, 50); const v2 = v1 * (d1 / d2) ** 2; return { q: `Air enters a carburettor at ${v1} m/s through a ${d1} mm bore and passes a ${d2} mm venturi throat. Throat speed?`, a: v2, unit: "m/s", ex: `$v_2 = v_1(d_1/d_2)^2 = ${sig(v2)}$ m/s. Higher speed means lower pressure, which draws fuel from the discharge nozzle.` }; }
      return quiz([
        ["Fuel evaporation ice can form in a carburettor at outside air temperatures up to about…", "100 °F", "32 °F", "50 °F", "212 °F", "Refrigeration from fuel vaporising can drop the temperature by up to ~70 °F."],
        ["Throttle (expansion) ice seldom forms above an air temperature of about…", "38 °F", "60 °F", "100 °F", "10 °F"],
        ["Impact ice forms when the air temperature is…", "Below 32 °F", "Above 100 °F", "Exactly 59 °F", "Above 70 °F"],
        ["What does the venturi in a float carburettor do?", "Creates a pressure drop that meters fuel", "Stores fuel at a constant level", "Heats the intake air", "Raises manifold pressure above ambient"],
        ["The float chamber in a float-type carburettor keeps…", "A constant fuel level slightly below the discharge nozzle", "Fuel under high pump pressure", "Air at ram pressure", "The mixture lean at idle"],
      ])();
    } },
    { id: "m-sparks", name: "Ignition maths", desc: "Sparks per second and magneto facts (FAA ch.4).", gen() {
      if (Math.random() < 0.55) {
        const cyl = pick([4, 6, 8, 9]), rpm = rs(1800, 2800, 100), dual = Math.random() < 0.5;
        const s = cyl * rpm / 2 / 60 * (dual ? 2 : 1);
        return { q: `A ${cyl}-cylinder four-stroke engine runs at ${rpm} rpm. How many sparks per second does ${dual ? "the whole dual ignition system (two plugs per cylinder)" : "one magneto"} deliver?`, a: s, unit: "sparks/s", ex: `Each cylinder fires once every 2 revolutions: ${cyl} × ${rpm}/2 ÷ 60 = ${sig(cyl * rpm / 120)}/s${dual ? ", ×2 for two plugs = " + sig(s) : ""}. The handbook notes a plug in a 2100 rpm engine fires about 17 times a second.` };
      }
      return quiz([
        ["The three circuits of a high-tension magneto are…", "Magnetic, primary electrical, secondary electrical", "Battery, starter, alternator", "Primary, booster, ground", "Rotor, stator, condenser"],
        ["The magneto 'E-gap' is the position where the rotor is a few degrees past…", "The neutral position", "Top dead centre", "Full advance", "The condenser"],
        ["Grounding the magneto primary circuit with the ignition switch…", "Stops the magneto producing sparks", "Increases spark voltage", "Starts the engine", "Charges the battery"],
        ["Why do aircraft engines have dual ignition?", "Reliability and better combustion from two flame fronts", "To halve fuel use", "To remove the need for a starter", "Because one plug cannot fire above 1000 rpm"],
        ["The condenser across the breaker points…", "Reduces arcing and speeds the field collapse", "Stores fuel", "Steps up voltage to 20,000 V", "Grounds the P-lead"],
        ["A spark plug may see combustion temperatures of about…", "3,000 °F", "300 °F", "30,000 °F", "800 °F"],
      ])();
    } },
    { id: "m-heat", name: "Engine heat and lubrication", desc: "Heat balance and oil system (FAA ch.6).", gen() {
      if (Math.random() < 0.5) {
        const P = ri(100, 400), e = pick([0.25, 0.28, 0.3, 0.33]);
        const fuel = P / e;
        return { q: `An engine delivers ${P} hp of brake power at a thermal efficiency of ${e * 100}%. How much power is wasted as heat?`, a: fuel - P, unit: "hp", ex: `Fuel power = ${P}/${e} = ${sig(fuel)} hp, so waste = ${sig(fuel - P)} hp. The handbook says 60–70% of fuel energy is lost, mainly through exhaust and cooling.` };
      }
      return quiz([
        ["The oil system can carry away up to what share of the engine's waste heat?", "About 50%", "About 5%", "About 95%", "None, oil only lubricates"],
        ["Which property describes an oil's resistance to flow?", "Viscosity", "Flash point", "Pour point", "Density"],
        ["In a dry-sump engine the oil is stored…", "In a separate tank", "In the crankcase", "In the propeller hub", "In the carburettor"],
        ["The oil cooler bypass (thermostatic) valve…", "Sends cold oil around the cooler until it warms", "Dumps oil overboard", "Raises oil pressure at idle", "Feeds oil to the propeller governor only"],
        ["A scavenge pump in a dry-sump system…", "Returns oil from the engine to the tank", "Feeds oil to the bearings at high pressure", "Pumps fuel", "Cools the cylinders"],
        ["Cylinder head temperature is mainly controlled by…", "Cowl flaps and airflow", "The magneto", "The fuel strainer", "Propeller pitch only"],
      ])();
    } },
    { id: "m-geopitch", name: "Geometric pitch", desc: "GP = 2πr·tan(blade angle) at 75% radius (FAA ch.7).", gen() {
      const R = rf(30, 45, 1), ang = rf(12, 30, 1);
      const r = 0.75 * R, GP = 2 * Math.PI * r * Math.tan(rad(ang));
      if (Math.random() < 0.6) return { q: `A propeller has a radius of ${R} in. The blade angle at 75% radius is ${ang}°. Geometric pitch?`, a: GP, unit: "in", ex: `r = 0.75 × ${R} = ${sig(r)} in; $GP = 2\\pi r\\tan\\beta = ${sig(GP)}$ in. This is how far the prop would advance in one turn with no slip.` };
      const slipPct = ri(10, 30), EP = GP * (1 - slipPct / 100);
      return { q: `A propeller has a geometric pitch of ${fix(GP, 1)} in and an effective pitch of ${fix(EP, 1)} in. Slip?`, a: slipPct, unit: "%", tol: { abs: 0.6 }, ex: `Slip = (GP − EP)/GP = ${slipPct}%.` };
    } },
    { id: "m-firequiz", name: "Fire protection", desc: "Detection and extinguishing (FAA ch.10).", gen: quiz([
      ["Which agent is used in most transport aircraft engine fire bottles?", "Halon 1301", "Water", "Dry chemical", "Foam"],
      ["A CO₂ extinguisher discharges at around…", "−110 °F", "0 °F", "32 °F", "212 °F"],
      ["Part 25 (transport) engine fire extinguishing usually provides…", "A two-shot system", "A one-shot system", "No system", "Only a hand extinguisher"],
      ["Part 23 aircraft engine fire extinguishing usually provides…", "A one-shot system", "A three-shot system", "A water spray", "Continuous Halon flow"],
      ["A thermal switch fire detector works by…", "Closing a circuit when a set temperature is reached", "Measuring smoke density", "Detecting UV light", "Counting engine rpm"],
      ["A continuous-loop detector differs from spot detectors because it…", "Covers a whole zone along its length", "Only works on the ground", "Needs no power", "Detects fuel leaks"],
      ["Class B fires involve…", "Flammable liquids", "Ordinary combustibles", "Electrical equipment", "Metals"],
      ["On a fire bottle discharge indicator, a missing yellow disc means the bottle was…", "Discharged normally by the crew", "Discharged by overheat (thermal)", "Never filled", "Over-pressurised by the crew"],
      ["On a fire bottle discharge indicator, a missing red disc means the bottle was…", "Discharged by overheat (thermal)", "Discharged normally by the crew", "Serviced recently", "Fitted upside down"],
    ]) },
  ]);
})();

// Civil & Structural trainers.
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const g = 9.81;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const beam = o => ER.fig.beam(o);

  ER.addTrainers("civil", [
    // ---------- loads ----------
    { id: "c-ulsload", name: "ULS load combination", desc: "1.35G + 1.5Q (Eurocode).", gen() {
      const G = rf(2, 40, 1), Q = rf(1, 25, 1), k = pick(["uls", "uls", "sls"]);
      if (k === "sls") return { q: `A beam carries G<sub>k</sub> = ${G} kN/m and Q<sub>k</sub> = ${Q} kN/m. Characteristic SLS load?`, a: G + Q, unit: "kN/m", ex: `SLS uses factors of 1.0: ${G} + ${Q} = ${fix(G + Q, 2)} kN/m` };
      return { q: `A beam carries G<sub>k</sub> = ${G} kN/m and Q<sub>k</sub> = ${Q} kN/m. Design ULS load?`, a: 1.35 * G + 1.5 * Q, unit: "kN/m", ex: `$1.35G_k + 1.5Q_k = 1.35\\times${G} + 1.5\\times${Q} = ${sig(1.35 * G + 1.5 * Q)}$ kN/m` };
    } },
    { id: "c-udl", name: "Area load to line load", desc: "Tributary width × area load.", gen() {
      const q = pick([1.5, 2.5, 3, 4, 5, 7.5]), b = rf(2, 7, 1), dead = rf(3, 7, 1);
      if (Math.random() < 0.5) return { q: `A floor beam supports a strip of slab ${b} m wide (tributary width). Imposed load ${q} kN/m². Line load on the beam?`, a: q * b, unit: "kN/m", ex: `$w = q\\times b = ${q}\\times${b} = ${sig(q * b)}$ kN/m` };
      return { q: `Beams at ${b} m centres support a slab with dead load ${dead} kN/m² and imposed load ${q} kN/m². Design ULS line load on an internal beam?`, a: (1.35 * dead + 1.5 * q) * b, unit: "kN/m", ex: `ULS area load = 1.35×${dead} + 1.5×${q} = ${sig(1.35 * dead + 1.5 * q)} kN/m²; × ${b} m = ${sig((1.35 * dead + 1.5 * q) * b)} kN/m` };
    } },
    { id: "c-selfweight", name: "Self-weight", desc: "Volume × unit weight.", gen() {
      const m = pick([["reinforced concrete", 25], ["steel", 78.5], ["timber", 5], ["masonry", 20]]);
      if (m[1] === 78.5) { const A = ri(40, 200) * 100; return { q: `A steel section has a cross-sectional area of ${A} mm². Self-weight per metre (γ = 78.5 kN/m³)?`, a: A / 1e6 * 78.5, unit: "kN/m", ex: `${A} mm² = ${A / 1e6} m²; × 78.5 = ${sig(A / 1e6 * 78.5)} kN/m` }; }
      const b = rs(200, 600, 50), h = rs(250, 900, 50);
      return { q: `A ${m[0]} beam is ${b} mm wide and ${h} mm deep (γ = ${m[1]} kN/m³). Self-weight per metre?`, a: b * h / 1e6 * m[1], unit: "kN/m", ex: `${b / 1000} × ${h / 1000} × ${m[1]} = ${sig(b * h / 1e6 * m[1])} kN/m` };
    } },
    { id: "c-wind", name: "Wind pressure", desc: "q = ½ρv².", gen() {
      const v = ri(15, 50), cp = pick([0.8, -0.5, -0.7, 1]);
      const q = 0.5 * 1.226 * v * v;
      if (Math.random() < 0.5) return { q: `Dynamic wind pressure for a wind speed of ${v} m/s (ρ = 1.226 kg/m³)?`, a: q / 1000, unit: "kN/m²", ex: `$q = \\tfrac12\\rho v^2 = ${sig(q)}$ N/m² = ${sig(q / 1000)} kN/m²` };
      const A = ri(10, 200); return { q: `Wind at ${v} m/s acts on a wall of ${A} m² with pressure coefficient c<sub>p</sub> = ${cp}. Force on the wall?`, a: Math.abs(q * cp * A / 1000), unit: "kN", ex: `$F = q c_p A = ${sig(q)}\\times${cp}\\times${A} = ${sig(q * cp * A / 1000)}$ kN (${cp < 0 ? "suction" : "pressure"}). Give the size.` };
    } },
    // ---------- reactions ----------
    { id: "c-reactions", name: "Reactions: UDL + point load", desc: "Simply supported beam reactions.", gen() {
      const L = ri(4, 12), w = ri(2, 20), P = ri(5, 60), a = rf(1, L - 1, 1), side = pick(["A", "B"]);
      const RB = (w * L * L / 2 + P * a) / L, RA = w * L + P - RB;
      return { q: `A simply supported beam AB, span ${L} m, carries a UDL of ${w} kN/m over its whole length and a point load of ${P} kN at ${a} m from A. Find R<sub>${side}</sub>.`, a: side === "A" ? RA : RB, unit: "kN", fig: beam({ L, type: "ss", loads: [{ w, a: 0, b: L }, { P, x: a }] }), ex: `Moments about A: $R_B = (wL^2/2 + Pa)/L = ${sig(RB)}$ kN. $R_A = wL + P - R_B = ${sig(RA)}$ kN.` };
    } },
    { id: "c-pointreact", name: "Reactions: point loads", desc: "Moments about a support.", gen() {
      const L = ri(4, 10), P1 = ri(5, 50), x1 = rf(0.5, L / 2, 1), P2 = ri(5, 50), x2 = rf(L / 2 + 0.5, L - 0.5, 1);
      const RB = (P1 * x1 + P2 * x2) / L, RA = P1 + P2 - RB, side = pick(["A", "B"]);
      return { q: `Beam AB, span ${L} m, simply supported. Loads: ${P1} kN at ${x1} m and ${P2} kN at ${x2} m from A. Find R<sub>${side}</sub>.`, a: side === "A" ? RA : RB, unit: "kN", fig: beam({ L, type: "ss", loads: [{ P: P1, x: x1 }, { P: P2, x: x2 }] }), ex: `$R_B = (${P1}\\times${x1} + ${P2}\\times${x2})/${L} = ${sig(RB)}$ kN; $R_A = ${P1 + P2} - R_B = ${sig(RA)}$ kN` };
    } },
    { id: "c-determinacy", name: "Determinacy", desc: "Determinate, indeterminate or mechanism?", gen() {
      if (Math.random() < 0.5) {
        const j = ri(4, 12), r = pick([3, 3, 4]), m = 2 * j - r + pick([-1, 0, 0, 1, 2]);
        const d = m + r - 2 * j;
        const ans = d === 0 ? "Determinate" : d > 0 ? `Indeterminate (degree ${d})` : "Mechanism (unstable)";
        return { q: `A plane pin-jointed truss has ${m} members, ${j} joints and ${r} reaction components. It is…`, choices: ["Determinate", `Indeterminate (degree ${Math.max(1, d)})`, "Mechanism (unstable)"], a: ans, keepOrder: true, ex: `m + r = ${m + r}, 2j = ${2 * j}. ${d === 0 ? "Equal: determinate." : d > 0 ? "Extra " + d + ": indeterminate." : "Too few: mechanism."}` };
      }
      const cases = [["Simply supported beam (pin + roller)", 0], ["Propped cantilever (fixed + roller)", 1], ["Fixed–fixed beam", 3], ["Two-span continuous beam (pin + 2 rollers)", 1], ["Cantilever (one fixed end)", 0], ["Three-span continuous beam (pin + 3 rollers)", 2]];
      const c = pick(cases);
      return { q: `Degree of static indeterminacy of a ${c[0].toLowerCase()}?`, a: c[1], tol: { abs: 0 }, ex: `For beams: degree = reactions − 3. ${c[0]} → ${c[1] + 3} reactions → ${c[1]}.` };
    } },
    { id: "c-overhang", name: "Overhanging beam", desc: "Reactions with an overhang.", gen() {
      const b = ri(4, 8), L = b + ri(1, 3), P = ri(10, 50), w = ri(2, 15);
      const RB = (w * L * L / 2 + P * L) / b, RA = w * L + P - RB, side = pick(["A", "B"]);
      return { q: `Beam with a pin at A (x = 0) and roller at B (x = ${b} m) overhangs to C (x = ${L} m). UDL ${w} kN/m over the full ${L} m and a point load of ${P} kN at the tip C. Find R<sub>${side}</sub>.`, a: side === "A" ? RA : RB, unit: "kN", fig: beam({ L, type: "overhang", b, loads: [{ w, a: 0, b: L }, { P, x: L }] }), ex: `Moments about A: $R_B = (wL^2/2 + PL)/${b} = ${sig(RB)}$ kN; $R_A = wL + P - R_B = ${sig(RA)}$ kN${RA < 0 ? " (negative: A is pulled down, so it needs a hold-down)" : ""}.` };
    } },
    // ---------- SF and BM ----------
    { id: "c-mmax", name: "Maximum bending moment", desc: "wL²/8 and PL/4 and friends.", gen() {
      const L = ri(3, 12), k = pick(["udl", "pt", "both"]);
      const w = ri(2, 30), P = ri(5, 80);
      if (k === "udl") return { q: `Simply supported beam, span ${L} m, UDL ${w} kN/m. Maximum bending moment?`, a: w * L * L / 8, unit: "kN·m", fig: beam({ L, type: "ss", loads: [{ w, a: 0, b: L }] }), ex: `$M = wL^2/8 = ${sig(w * L * L / 8)}$ kN·m at midspan` };
      if (k === "pt") return { q: `Simply supported beam, span ${L} m, point load ${P} kN at midspan. Maximum bending moment?`, a: P * L / 4, unit: "kN·m", fig: beam({ L, type: "ss", loads: [{ P, x: L / 2 }] }), ex: `$M = PL/4 = ${sig(P * L / 4)}$ kN·m` };
      return { q: `Simply supported beam, span ${L} m, UDL ${w} kN/m plus a ${P} kN point load at midspan. Maximum bending moment?`, a: w * L * L / 8 + P * L / 4, unit: "kN·m", fig: beam({ L, type: "ss", loads: [{ w, a: 0, b: L }, { P, x: L / 2 }] }), ex: `Both peak at midspan, so add: $wL^2/8 + PL/4 = ${sig(w * L * L / 8 + P * L / 4)}$ kN·m` };
    } },
    { id: "c-sfpoint", name: "Shear force at a point", desc: "Sum of forces to one side.", gen() {
      const L = ri(5, 12), w = ri(2, 20), x = rf(0.5, L - 0.5, 1);
      const V = w * L / 2 - w * x;
      return { q: `Simply supported beam, span ${L} m, UDL ${w} kN/m. Shear force at x = ${x} m from the left support (upward on the left = positive)?`, a: V, unit: "kN", tol: { abs: Math.max(0.1, Math.abs(V) * 0.02) }, fig: beam({ L, type: "ss", loads: [{ w, a: 0, b: L }] }), ex: `$V = R_A - wx = ${sig(w * L / 2)} - ${w}\\times${x} = ${sig(V)}$ kN` };
    } },
    { id: "c-bmat", name: "Bending moment at a point", desc: "Moments of forces to one side.", gen() {
      const L = ri(5, 12), w = ri(2, 20), x = rf(0.5, L - 0.5, 1);
      const M = w * L / 2 * x - w * x * x / 2;
      return { q: `Simply supported beam, span ${L} m, UDL ${w} kN/m. Bending moment at x = ${x} m from the left support?`, a: M, unit: "kN·m", fig: beam({ L, type: "ss", loads: [{ w, a: 0, b: L }] }), ex: `$M = R_Ax - wx^2/2 = ${sig(w * L / 2)}\\times${x} - ${w}\\times${x}^2/2 = ${sig(M)}$ kN·m` };
    } },
    { id: "c-cantilever", name: "Cantilever moments", desc: "Fixed-end moment and shear.", gen() {
      const L = rf(1, 5, 1), P = ri(2, 40), w = ri(1, 15), k = pick(["P", "w", "both"]);
      const M = k === "P" ? P * L : k === "w" ? w * L * L / 2 : P * L + w * L * L / 2;
      const loads = k === "P" ? [{ P, x: L }] : k === "w" ? [{ w, a: 0, b: L }] : [{ w, a: 0, b: L }, { P, x: L }];
      return { q: `A cantilever ${L} m long carries ${k === "P" ? `a point load of ${P} kN at the free end` : k === "w" ? `a UDL of ${w} kN/m` : `a UDL of ${w} kN/m and a ${P} kN point load at the tip`}. Moment at the fixed support?`, a: M, unit: "kN·m", fig: beam({ L, type: "cant", loads }), ex: `${k !== "w" ? "PL = " + sig(P * L) : ""}${k === "both" ? " + " : ""}${k !== "P" ? "wL²/2 = " + sig(w * L * L / 2) : ""} → ${sig(M)} kN·m (hogging)` };
    } },
    { id: "c-contraflexure", name: "Point of contraflexure", desc: "Where the moment changes sign.", gen() {
      const b = ri(4, 8), c = rf(1, 3, 1), L = b + c, w = ri(5, 20);
      // pin at 0, roller at b, UDL over full length; find x in (0,b) where M=0 (x>0)
      const RA = w * L - (w * L * L / 2) / b;
      const x = 2 * RA / w;
      if (!(x > 0.2 && x < b - 0.1)) return this.gen();
      return { q: `Beam: pin at A (x = 0), roller at B (x = ${b} m), overhang to ${L} m. UDL ${w} kN/m over the whole length. Where between A and B is the point of contraflexure?`, a: x, unit: "m", fig: beam({ L, type: "overhang", b, loads: [{ w, a: 0, b: L }] }), ex: `$R_A = wL - wL^2/(2b) = ${sig(RA)}$ kN. $M(x) = R_Ax - wx^2/2 = 0 \\Rightarrow x = 2R_A/w = ${sig(x)}$ m.` };
    } },
    // ---------- trusses ----------
    { id: "c-joint", name: "Method of joints", desc: "Forces at a loaded apex joint.", gen() {
      const th = pick([30, 45, 60]), P = ri(10, 100);
      const F = P / (2 * Math.sin(rad(th)));
      return { q: `A symmetric two-member truss apex carries a vertical load of ${P} kN. Each member is inclined at ${th}° to the horizontal. Force in each member?`, a: F, unit: "kN", ex: `Vertical equilibrium at the joint: $2F\\sin\\theta = P \\Rightarrow F = ${sig(F)}$ kN (compression).` };
    } },
    { id: "c-section", name: "Method of sections", desc: "Chord force in a Pratt/Warren truss.", gen() {
      const n = pick([4, 6]), a = rf(2, 4, 1), h = rf(1.5, 4, 1), P = ri(5, 40);
      // n panels, load P at each internal bottom node; find bottom chord force at midspan
      const L = n * a, R = P * (n - 1) / 2;
      const xm = L / 2;
      let M = R * xm; for (let i = 1; i < n / 2; i++) M -= P * (xm - i * a);
      const F = M / h;
      return { q: `A ${n}-panel parallel-chord truss (panel width ${a} m, depth ${h} m) carries ${P} kN at each internal bottom joint. Force in the bottom chord at midspan?`, a: F, unit: "kN", ex: `Reactions = ${sig(R)} kN each. Cut at midspan, take moments about the top joint: M = ${sig(M)} kN·m; $F = M/h = ${sig(F)}$ kN (tension).` };
    } },
    { id: "c-zeroforce", name: "Zero-force members", desc: "Spot members carrying no load.", gen: quiz([
      ["At an unloaded joint where two non-collinear members meet, both members carry…", "Zero force", "Equal tension", "Equal compression", "Half the load each"],
      ["At an unloaded joint with three members, two collinear, the third member carries…", "Zero force", "The same as the collinear ones", "Twice the load", "Only bending"],
      ["Why include zero-force members in a truss?", "Bracing against buckling and other load cases", "To add weight", "They carry the dead load", "They are a mistake"],
      ["A loaded joint has two non-collinear members only. Can either be zero-force?", "No, both must carry load", "Yes, always", "Only the horizontal one", "Only if the load is vertical"],
    ]) },
    // ---------- deflection ----------
    { id: "c-deflect", name: "Midspan deflection (UDL)", desc: "δ = 5wL⁴/384EI.", gen() {
      const L = ri(4, 10), w = ri(5, 30), E = 210, I = ri(50, 500) * 1e6;
      const d = 5 * w * (L * 1000) ** 4 / (384 * E * 1000 * I);
      return { q: `Steel beam (E = 210 GPa, I = ${I / 1e6}×10⁶ mm⁴), simply supported span ${L} m, UDL ${w} kN/m. Midspan deflection?`, a: d, unit: "mm", ex: `$\\delta = 5wL^4/(384EI)$, with w in N/mm and L in mm: ${sig(d)} mm. Limit L/360 = ${sig(L * 1000 / 360)} mm.` };
    } },
    { id: "c-defpoint", name: "Midspan deflection (point load)", desc: "δ = PL³/48EI.", gen() {
      const L = ri(3, 10), P = ri(5, 80), E = 210, I = ri(30, 400) * 1e6;
      const d = P * 1000 * (L * 1000) ** 3 / (48 * E * 1000 * I);
      return { q: `Steel beam (E = 210 GPa, I = ${I / 1e6}×10⁶ mm⁴), span ${L} m, ${P} kN at midspan. Deflection?`, a: d, unit: "mm", ex: `$\\delta = PL^3/(48EI) = ${sig(d)}$ mm` };
    } },
    { id: "c-cantdef", name: "Cantilever tip deflection", desc: "PL³/3EI and wL⁴/8EI.", gen() {
      const L = rf(1, 4, 1), E = 210, I = ri(10, 200) * 1e6, k = pick(["P", "w"]);
      const P = ri(2, 30), w = ri(1, 10);
      const d = k === "P" ? P * 1000 * (L * 1000) ** 3 / (3 * E * 1000 * I) : w * (L * 1000) ** 4 / (8 * E * 1000 * I);
      return { q: `Steel cantilever (E = 210 GPa, I = ${I / 1e6}×10⁶ mm⁴), length ${L} m, ${k === "P" ? P + " kN at the tip" : "UDL " + w + " kN/m"}. Tip deflection?`, a: d, unit: "mm", ex: `$\\delta = ${k === "P" ? "PL^3/(3EI)" : "wL^4/(8EI)"} = ${sig(d)}$ mm` };
    } },
    { id: "c-span-depth", name: "Span/depth and limits", desc: "Deflection limits and preliminary sizing.", gen() {
      const L = rf(3, 12, 1), k = pick(["lim", "depth"]);
      if (k === "lim") { const r = pick([200, 250, 360]); return { q: `What is the allowable deflection of a ${L} m span under a limit of span/${r}?`, a: L * 1000 / r, unit: "mm", ex: `${L * 1000}/${r} = ${sig(L * 1000 / r)} mm` }; }
      const r = pick([[20, "simply supported RC beam"], [7, "RC cantilever"], [26, "continuous RC beam"], [18, "steel beam (rule of thumb)"]]);
      return { q: `Using a span/depth ratio of ${r[0]} for a ${r[1]}, what effective depth is needed for a ${L} m span?`, a: L * 1000 / r[0], unit: "mm", ex: `d = ${L * 1000}/${r[0]} = ${sig(L * 1000 / r[0])} mm` };
    } },
    // ---------- design ----------
    { id: "c-euler", name: "Euler buckling", desc: "P_cr = π²EI/L_e².", gen() {
      const L = rf(2, 8, 1), I = ri(5, 100) * 1e6, end = pick([["pinned–pinned", 1], ["fixed–free", 2], ["fixed–pinned", 0.7], ["fixed–fixed", 0.5]]);
      const Le = end[1] * L * 1000, P = Math.PI ** 2 * 210000 * I / Le ** 2 / 1000;
      return { q: `A steel column (E = 210 GPa, I = ${I / 1e6}×10⁶ mm⁴), ${L} m long, ${end[0]}. Euler buckling load?`, a: P, unit: "kN", ex: `L<sub>e</sub> = ${end[1]}L = ${sig(Le)} mm; $P_{cr} = \\pi^2EI/L_e^2 = ${sig(P)}$ kN` };
    } },
    { id: "c-slender", name: "Slenderness ratio", desc: "λ = L_e / r, r = √(I/A).", gen() {
      const I = ri(5, 200) * 1e6, A = ri(30, 200) * 100, L = rf(2, 8, 1), k = pick([1, 0.7, 2, 0.5]);
      const r = Math.sqrt(I / A), lam = k * L * 1000 / r;
      return { q: `Column: I = ${I / 1e6}×10⁶ mm⁴, A = ${A} mm², length ${L} m, effective length factor ${k}. Slenderness ratio?`, a: lam, ex: `r = √(I/A) = ${sig(r)} mm; λ = ${k}×${L * 1000}/${sig(r)} = ${sig(lam)}` };
    } },
    { id: "c-rcbeam", name: "RC beam: steel area", desc: "A_s = M / (0.87 f_yk z).", gen() {
      const M = ri(50, 400), d = rs(300, 700, 25), z = 0.9 * d;
      const As = M * 1e6 / (0.87 * 500 * z);
      return { q: `An RC beam has effective depth ${d} mm and design moment ${M} kN·m. Take z = 0.9d and f<sub>yk</sub> = 500 MPa. Required tension steel area?`, a: As, unit: "mm²", ex: `$A_s = M/(0.87f_{yk}z) = ${M}\\times10^6/(0.87\\times500\\times${sig(z)}) = ${sig(As)}$ mm²` };
    } },
    { id: "c-steelbend", name: "Steel bending resistance", desc: "M = W_pl f_y / γ_M0.", gen() {
      const W = ri(200, 3000) * 1000, fy = pick([275, 355]);
      if (Math.random() < 0.5) return { q: `A Class 1 steel beam has W<sub>pl</sub> = ${W / 1000}×10³ mm³ and is grade S${fy}. Bending resistance (γ<sub>M0</sub> = 1.0)?`, a: W * fy / 1e6, unit: "kN·m", ex: `$M_{c,Rd} = W_{pl}f_y/\\gamma_{M0} = ${sig(W * fy / 1e6)}$ kN·m` };
      const M = ri(50, 800); return { q: `A beam must resist ${M} kN·m. Minimum W<sub>pl</sub> for grade S${fy} (γ<sub>M0</sub> = 1.0)?`, a: M * 1e6 / fy / 1000, unit: "×10³ mm³", ex: `W<sub>pl</sub> = M/f<sub>y</sub> = ${sig(M * 1e6 / fy)} mm³ = ${sig(M * 1e3 / fy)}×10³ mm³` };
    } },
    { id: "c-cover", name: "Cover and effective depth", desc: "d = h − cover − link − bar/2.", gen() {
      const h = rs(300, 800, 25), c = pick([25, 30, 35, 40, 50]), link = pick([8, 10]), bar = pick([16, 20, 25, 32]);
      return { q: `RC beam: overall depth ${h} mm, nominal cover ${c} mm, ${link} mm links, ${bar} mm main bars. Effective depth d?`, a: h - c - link - bar / 2, unit: "mm", tol: { abs: 0.5 }, ex: `d = ${h} − ${c} − ${link} − ${bar}/2 = ${h - c - link - bar / 2} mm` };
    } },
    // ---------- geotech ----------
    { id: "c-bearing", name: "Bearing pressure", desc: "q = N/A vs allowable.", gen() {
      const N = ri(200, 2000), B = rf(1, 3, 1), Lf = rf(1, 3, 1);
      const q = N / (B * Lf);
      if (Math.random() < 0.6) return { q: `A pad footing ${B} m × ${Lf} m carries a column load of ${N} kN (including footing weight). Bearing pressure?`, a: q, unit: "kPa", ex: `q = N/A = ${N}/${sig(B * Lf)} = ${sig(q)} kPa` };
      const qa = pick([100, 150, 200, 300]); const s = Math.sqrt(N / qa);
      return { q: `A column load of ${N} kN sits on soil with allowable bearing pressure ${qa} kPa. Minimum side of a square pad?`, a: s, unit: "m", ex: `A = ${N}/${qa} = ${sig(N / qa)} m²; side = √A = ${sig(s)} m` };
    } },
    { id: "c-effstress", name: "Effective stress", desc: "σ' = σ − u.", gen() {
      const gd = rf(16, 19, 1), gs = rf(19, 21, 1), wt = rf(0.5, 3, 1), z = rf(wt + 1, 12, 1);
      const sig_ = gd * wt + gs * (z - wt), u = 9.81 * (z - wt);
      return { q: `Soil: γ = ${gd} kN/m³ above the water table, γ<sub>sat</sub> = ${gs} kN/m³ below. Water table at ${wt} m depth. Effective vertical stress at ${z} m?`, a: sig_ - u, unit: "kPa", ex: `σ = ${gd}×${wt} + ${gs}×${fix(z - wt, 1)} = ${sig(sig_)} kPa; u = 9.81×${fix(z - wt, 1)} = ${sig(u)} kPa; σ' = ${sig(sig_ - u)} kPa` };
    } },
    { id: "c-rankine", name: "Rankine earth pressure", desc: "K_a, K_p and wall thrust.", gen() {
      const phi = pick([25, 28, 30, 32, 35, 38]), gam = pick([17, 18, 19, 20]), H = rf(2, 6, 1);
      const Ka = (1 - Math.sin(rad(phi))) / (1 + Math.sin(rad(phi)));
      const k = pick(["Ka", "Kp", "P"]);
      if (k === "Ka") return { q: `Rankine active coefficient K<sub>a</sub> for φ' = ${phi}°?`, a: Ka, tol: { abs: 0.005 }, ex: `$K_a = (1-\\sin\\phi)/(1+\\sin\\phi) = ${fix(Ka, 3)}$` };
      if (k === "Kp") return { q: `Rankine passive coefficient K<sub>p</sub> for φ' = ${phi}°?`, a: 1 / Ka, ex: `$K_p = 1/K_a = ${fix(1 / Ka, 3)}$` };
      return { q: `A ${H} m high retaining wall holds dry soil (γ = ${gam} kN/m³, φ' = ${phi}°). Total active thrust per metre run?`, a: 0.5 * Ka * gam * H * H, unit: "kN/m", ex: `K<sub>a</sub> = ${fix(Ka, 3)}; $P_a = \\tfrac12K_a\\gamma H^2 = ${sig(0.5 * Ka * gam * H * H)}$ kN/m, acting at H/3 = ${fix(H / 3, 2)} m above the base` };
    } },
    { id: "c-footing", name: "Strip footing width", desc: "Load per metre ÷ allowable pressure.", gen() {
      const w = ri(50, 400), qa = pick([75, 100, 150, 200, 250]);
      return { q: `A wall delivers ${w} kN per metre run onto soil with allowable bearing pressure ${qa} kPa. Minimum strip footing width?`, a: w / qa, unit: "m", ex: `B = ${w}/${qa} = ${sig(w / qa)} m` };
    } },
    // ---------- highways and drainage ----------
    { id: "c-manning", name: "Manning's equation", desc: "V = (1/n)R^(2/3)S^(1/2).", gen() {
      const n = pick([0.013, 0.015, 0.025, 0.035]), S = pick([0.001, 0.002, 0.005, 0.01]);
      if (Math.random() < 0.5) { const D = rs(0.3, 1.5, 0.15); const R = D / 4, V = Math.pow(R, 2 / 3) * Math.sqrt(S) / n; return { q: `A circular pipe of diameter ${fix(D, 2)} m flows full. n = ${n}, slope ${S}. Velocity?`, a: V, unit: "m/s", ex: `R = D/4 = ${fix(R, 4)} m; $V = \\frac1n R^{2/3}S^{1/2} = ${sig(V)}$ m/s` }; }
      const b = rf(1, 4, 1), y = rf(0.3, 1.5, 1); const A = b * y, P = b + 2 * y, R = A / P, V = Math.pow(R, 2 / 3) * Math.sqrt(S) / n;
      return { q: `A rectangular channel ${b} m wide flows ${y} m deep. n = ${n}, slope ${S}. Discharge?`, a: A * V, unit: "m³/s", ex: `A = ${sig(A)} m², P = ${sig(P)} m, R = ${sig(R)} m, V = ${sig(V)} m/s, Q = AV = ${sig(A * V)} m³/s` };
    } },
    { id: "c-rational", name: "Rational method", desc: "Q = CiA/360.", gen() {
      const C = pick([0.3, 0.5, 0.7, 0.85, 0.9]), i = ri(20, 100), A = rf(0.5, 20, 1);
      return { q: `Catchment area ${A} ha, runoff coefficient ${C}, rainfall intensity ${i} mm/h. Peak runoff?`, a: C * i * A / 360, unit: "m³/s", ex: `$Q = CiA/360 = ${C}\\times${i}\\times${A}/360 = ${sig(C * i * A / 360)}$ m³/s` };
    } },
    { id: "c-gradient", name: "Gradients", desc: "Percent, 1 in n, rise and run.", gen() {
      const k = pick(["pct", "rise", "1in"]);
      if (k === "pct") { const r = ri(1, 30), run = rs(50, 500, 10); return { q: `A road rises ${r} m over a horizontal distance of ${run} m. Gradient in %?`, a: r / run * 100, unit: "%", ex: `${r}/${run} × 100 = ${sig(r / run * 100)}%` }; }
      if (k === "rise") { const p = rf(1, 8, 1), run = rs(100, 1000, 50); return { q: `A ${p}% gradient runs for ${run} m horizontally. Rise?`, a: p / 100 * run, unit: "m", ex: `${p}/100 × ${run} = ${sig(p * run / 100)} m` }; }
      const n = pick([10, 12, 15, 20, 25, 40]); return { q: `Express a gradient of 1 in ${n} as a percentage.`, a: 100 / n, unit: "%", ex: `100/${n} = ${sig(100 / n)}%` };
    } },
    { id: "c-superelev", name: "Curves and superelevation", desc: "e + f = V²/127R.", gen() {
      const V = pick([50, 60, 70, 80, 100, 120]), f = pick([0.12, 0.14, 0.15]), e = pick([0.05, 0.06, 0.07]);
      if (Math.random() < 0.5) { const R = V * V / (127 * (e + f)); return { q: `Design speed ${V} km/h, superelevation ${e}, side friction ${f}. Minimum curve radius?`, a: R, unit: "m", ex: `$R = V^2/(127(e+f)) = ${sig(R)}$ m` }; }
      const R = rs(150, 800, 50); const ee = V * V / (127 * R) - f;
      return { q: `A ${R} m radius curve, design speed ${V} km/h, side friction ${f}. Superelevation needed (as a decimal)?`, a: ee, tol: { abs: 0.003 }, ex: `e = V²/(127R) − f = ${fix(V * V / (127 * R), 4)} − ${f} = ${fix(ee, 4)}${ee < 0 ? " (negative: friction alone is enough)" : ""}` };
    } },
    { id: "c-stopping", name: "Stopping sight distance", desc: "vt + v²/2gf.", gen() {
      const V = pick([50, 60, 70, 80, 100, 120]), t = pick([1.5, 2, 2.5]), f = pick([0.25, 0.3, 0.35]);
      const v = V / 3.6, s = v * t + v * v / (2 * g * f);
      return { q: `Design speed ${V} km/h, reaction time ${t} s, braking friction ${f}. Stopping sight distance?`, a: s, unit: "m", ex: `v = ${fix(v, 2)} m/s; reaction ${sig(v * t)} m + braking ${sig(v * v / (2 * g * f))} m = ${sig(s)} m` };
    } },
    // ---------- surveying and BIM ----------
    { id: "c-levelling", name: "Levelling", desc: "Height of collimation method.", gen() {
      const RL = rf(20, 80, 3), BS = rf(0.8, 2.5, 3), FS = rf(0.5, 3.5, 3);
      return { q: `A benchmark has RL ${RL} m. Backsight on it = ${BS} m. Foresight on point P = ${FS} m. Reduced level of P?`, a: RL + BS - FS, unit: "m", tol: { abs: 0.002 }, ex: `HPC = RL + BS = ${fix(RL + BS, 3)} m; RL<sub>P</sub> = HPC − FS = ${fix(RL + BS - FS, 3)} m` };
    } },
    { id: "c-coords", name: "Coordinates from bearing", desc: "ΔE = d sin θ, ΔN = d cos θ.", gen() {
      const E0 = ri(1000, 5000), N0 = ri(1000, 5000), b = ri(5, 355), d = rf(20, 300, 2), c = pick(["E", "N"]);
      const v = c === "E" ? E0 + d * Math.sin(rad(b)) : N0 + d * Math.cos(rad(b));
      return { q: `From station A (E ${E0}, N ${N0}) a point B is ${d} m away on a whole-circle bearing of ${b}°. ${c === "E" ? "Easting" : "Northing"} of B?`, a: v, unit: "m", tol: { abs: 0.05 }, ex: `Δ${c} = d ${c === "E" ? "sin" : "cos"}θ = ${fix(v - (c === "E" ? E0 : N0), 3)} m → ${fix(v, 3)} m` };
    } },
    { id: "c-bimquiz", name: "BIM essentials", desc: "Levels, ISO 19650, IFC, CDE, clash detection.", gen: quiz([
      ["Which open file format is used to exchange BIM models between software?", "IFC", "DWG", "STL", "PDF"],
      ["In the ISO 19650 Common Data Environment, files move from WIP to…", "Shared, then Published, then Archived", "Deleted", "Printed", "Archived, then Shared"],
      ["UK BIM Level 2 means…", "Federated discipline models sharing data in common formats", "Paper drawings", "One single model edited live by all", "2D CAD only"],
      ["4D BIM adds…", "Time / construction sequencing", "Cost", "Facilities management", "Sustainability"],
      ["5D BIM adds…", "Cost", "Time", "Colour", "Clash detection"],
      ["Clash detection finds…", "Elements from different disciplines occupying the same space", "Spelling mistakes", "Load combinations", "Survey errors only"],
      ["COBie is mainly used to hand over…", "Asset data for facilities management", "Rebar schedules", "Wind loads", "Rendered images"],
      ["The BIM Execution Plan (BEP) explains…", "How the team will deliver the information requirements", "The building's structural design", "Site safety rules", "The bill of quantities"],
      ["A federated model is…", "Several discipline models combined for coordination", "A model with no data", "A 2D drawing set", "A cost plan"],
    ]) },

    // ---------- Rajan, Intermediate Structural Analysis and Design ----------
    { id: "c-unitload", name: "Unit load method (truss)", desc: "δ = Σ nNL/AE (Rajan ch.4).", gen() {
      const E = 200, rows = [];
      const nm = ri(2, 4);
      for (let i = 0; i < nm; i++) rows.push({ N: ri(-80, 120), n: pick([-1, -0.75, -0.5, 0.5, 0.625, 0.75, 1, 1.25]), L: rf(2, 6, 1), A: pick([1000, 1500, 2000, 2500]) });
      const d = rows.reduce((s, r) => s + r.n * r.N * 1000 * r.L * 1000 / (r.A * E * 1000), 0);
      return { q: `Use the unit load method to find a joint deflection. E = ${E} GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr>${rows.map(r => `<tr><td>${r.N}</td><td>${r.n}</td><td>${r.L}</td><td>${r.A}</td></tr>`).join("")}</table>Deflection in mm?`, a: d, unit: "mm", tol: { abs: Math.max(0.02, Math.abs(d) * 0.02) }, ex: `δ = Σ nNL/(AE). Terms: ${rows.map(r => fix(r.n * r.N * 1000 * r.L * 1000 / (r.A * E * 1000), 3)).join(" + ")} = ${fix(d, 3)} mm. A negative answer means opposite to the unit load.` };
    } },
    { id: "c-slopedef", name: "Slope-deflection and stiffness", desc: "4EI/L, 2EI/L and fixed-end moments (Rajan §5.2).", gen() {
      const L = ri(4, 10), w = ri(5, 30), P = ri(10, 80), k = pick(["fem-w", "fem-p", "stiff", "carry"]);
      if (k === "fem-w") return { q: `Fixed-end moment at each end of a fixed–fixed beam, span ${L} m, UDL ${w} kN/m?`, a: w * L * L / 12, unit: "kN·m", ex: `FEM = wL²/12 = ${sig(w * L * L / 12)} kN·m. These are the starting moments in slope-deflection and moment distribution.` };
      if (k === "fem-p") return { q: `Fixed-end moment at each end of a fixed–fixed beam, span ${L} m, central point load ${P} kN?`, a: P * L / 8, unit: "kN·m", ex: `FEM = PL/8 = ${sig(P * L / 8)} kN·m` };
      if (k === "stiff") { const EI = ri(10, 80) * 1000; const th = rf(0.001, 0.01, 4); return { q: `In slope-deflection, the near-end moment from a rotation θ<sub>A</sub> (far end fixed, no sway) is 4EIθ/L. EI = ${EI} kN·m², L = ${L} m, θ<sub>A</sub> = ${th} rad. Near-end moment?`, a: 4 * EI * th / L, unit: "kN·m", ex: `M = 4EIθ/L = ${sig(4 * EI * th / L)} kN·m. The far end gets half of this (2EIθ/L), the carry-over.` }; }
      return quiz([
        ["The carry-over factor to a fixed far end is…", "1/2", "1", "0", "3/4"],
        ["Rotational stiffness of a member with the far end pinned is…", "3EI/L", "4EI/L", "2EI/L", "6EI/L²"],
        ["Rotational stiffness of a member with the far end fixed is…", "4EI/L", "3EI/L", "EI/L", "12EI/L³"],
        ["Slope-deflection treats structures as…", "Kinematically indeterminate (displacements unknown)", "Statically determinate", "Mechanisms", "Pin-jointed only"],
      ])();
    } },
    { id: "c-trussk", name: "Truss element stiffness", desc: "k = AE/L and direction cosines (Rajan ch.6).", gen() {
      const A = pick([500, 1000, 1500, 2000, 3000]), E = pick([200, 70]), L = rf(1, 6, 1), k = pick(["k", "c", "term"]);
      const kk = A * E * 1000 / (L * 1000); // N/mm = kN/m
      if (k === "k") return { q: `Axial stiffness AE/L of a truss member: A = ${A} mm², E = ${E} GPa, L = ${L} m?`, a: kk, unit: "kN/m", ex: `AE/L = ${A}×${E * 1000}/${L * 1000} = ${sig(kk)} N/mm = ${sig(kk)} kN/m` };
      const dx = ri(1, 6), dy = ri(-5, 6) || 2, Lm = Math.hypot(dx, dy);
      if (k === "c") return { q: `A truss member goes from (0, 0) to (${dx}, ${dy}) m. Direction cosine c = cos θ?`, a: dx / Lm, tol: { abs: 0.005 }, ex: `L = ${fix(Lm, 3)} m; c = Δx/L = ${fix(dx / Lm, 4)}, s = Δy/L = ${fix(dy / Lm, 4)}` };
      const c = dx / Lm, s = dy / Lm, K = A * E / (Lm * 1000) * 1000;
      return { q: `Member from (0, 0) to (${dx}, ${dy}) m, A = ${A} mm², E = ${E} GPa. Find the k<sub>11</sub> term (AE/L)·c² of the global element stiffness matrix.`, a: K * c * c, unit: "kN/m", ex: `AE/L = ${sig(K)} kN/m, c² = ${fix(c * c, 4)}, so k<sub>11</sub> = ${sig(K * c * c)} kN/m` };
    } },
    { id: "c-lrfd", name: "LRFD and codes", desc: "Load combos and the code for each material (Rajan ch.3).", gen() {
      if (Math.random() < 0.5) {
        const D = ri(5, 50), L = ri(5, 50);
        const c1 = 1.4 * D, c2 = 1.2 * D + 1.6 * L;
        return { q: `ASCE 7 LRFD: dead load D = ${D} kN/m, live load L = ${L} kN/m (no roof, snow or rain). Governing factored load (max of 1.4D and 1.2D + 1.6L)?`, a: Math.max(c1, c2), unit: "kN/m", ex: `1.4D = ${sig(c1)}; 1.2D + 1.6L = ${sig(c2)}. Governing = ${sig(Math.max(c1, c2))} kN/m.` };
      }
      return quiz([
        ["Which US code covers structural concrete?", "ACI 318", "AISC 360", "NDS", "TMS 402"],
        ["Which US specification covers structural steel?", "AISC 360", "ACI 318", "AASHTO LRFD", "NDS"],
        ["Which US standard sets minimum design loads?", "ASCE 7", "ACI 318", "AISC 360", "IFC"],
        ["Which US code covers timber (wood) design?", "NDS", "ACI 318", "TMS 402", "AASHTO"],
        ["Which code is used for highway bridges in the US?", "AASHTO LRFD", "IBC", "NDS", "TMS 402"],
        ["In LRFD the resistance factor φ is…", "Less than 1, reducing nominal strength", "Greater than 1", "Always exactly 1", "Applied to loads"],
        ["Rajan's modelling advice: before trusting software output you should…", "Check reactions and deflections by hand or with simple models", "Accept it if there are no error messages", "Double every load", "Ignore units"],
      ])();
    } },
  ]);
})();

// Electrical & Electronics trainers.
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
  const rE12 = (lo = 1, hi = 5) => pick(E12) * Math.pow(10, ri(lo, hi) - 1);
  const ohm = r => r >= 1e6 ? sig(r / 1e6) + " MΩ" : r >= 1e3 ? sig(r / 1e3) + " kΩ" : sig(r) + " Ω";
  const COL = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"];
  const bin = (n, w) => n.toString(2).padStart(w || 1, "0");

  ER.addTrainers("elec", [
    // ---------- basics ----------
    { id: "e-ohm", name: "Ohm's law", desc: "V = IR, any way round.", gen() {
      const R = rE12(1, 4), I = rf(0.001, 2, 3), V = I * R, k = pick(["V", "I", "R"]);
      if (V > 1000) return this.gen();
      if (k === "V") return { q: `A current of ${sig(I * 1000)} mA flows through ${ohm(R)}. Voltage across it?`, a: V, unit: "V", ex: `V = IR = ${sig(I)} × ${R} = ${sig(V)} V` };
      if (k === "I") return { q: `${fix(V, 2)} V is applied across ${ohm(R)}. Current in mA?`, a: +fix(V, 2) / R * 1000, unit: "mA", ex: `I = V/R = ${sig(+fix(V, 2) / R * 1000)} mA` };
      return { q: `${fix(V, 2)} V drives ${sig(I * 1000)} mA through a resistor. Resistance?`, a: +fix(V, 2) / I, unit: "Ω", ex: `R = V/I = ${sig(+fix(V, 2) / I)} Ω. You can type k for kilo-ohms, e.g. 4.7k.` };
    } },
    { id: "e-power", name: "Power", desc: "P = VI = I²R = V²/R.", gen() {
      const R = rE12(1, 4), V = pick([3.3, 5, 9, 12, 24, 48, 230]), k = pick(["v2r", "i2r", "vi"]);
      if (k === "v2r") return { q: `Power dissipated by ${ohm(R)} with ${V} V across it?`, a: V * V / R * 1000, unit: "mW", ex: `P = V²/R = ${sig(V * V / R * 1000)} mW` };
      const I = rf(0.01, 3, 2);
      if (k === "i2r") return { q: `${I} A flows through ${ohm(R)}. Power?`, a: I * I * R, unit: "W", ex: `P = I²R = ${sig(I * I * R)} W` };
      return { q: `A ${V} V device draws ${I} A. Power?`, a: V * I, unit: "W", ex: `P = VI = ${sig(V * I)} W` };
    } },
    { id: "e-resistivity", name: "Resistivity", desc: "R = ρL/A.", gen() {
      const m = pick([["copper", 1.72e-8], ["aluminium", 2.82e-8], ["nichrome", 1.1e-6]]), L = rf(1, 200, 1), A = pick([0.5, 0.75, 1, 1.5, 2.5, 4, 6]);
      const R = m[1] * L / (A * 1e-6);
      return { q: `Resistance of ${L} m of ${m[0]} wire (ρ = ${m[1]} Ω·m) with cross-section ${A} mm²?`, a: R, unit: "Ω", ex: `R = ρL/A = ${m[1]}×${L}/${A}×10⁻⁶ = ${sig(R)} Ω` };
    } },
    { id: "e-colour", name: "Resistor colour code", desc: "Read 4-band resistors.", gen() {
      const d1 = ri(1, 9), d2 = ri(0, 9), m = ri(0, 5), tol = pick([["gold", "5%"], ["silver", "10%"], ["brown", "1%"]]);
      const R = (d1 * 10 + d2) * 10 ** m;
      return { q: `Value of this resistor? (${COL[d1]}, ${COL[d2]}, ${COL[m]}, ${tol[0]})`, fig: ER.fig.resistor([COL[d1], COL[d2], COL[m], tol[0]]), a: R, unit: "Ω", ex: `${d1}${d2} × 10^${m} = ${ohm(R)} ±${tol[1]}. Type k or M for kilo/mega, e.g. 4.7k.` };
    } },
    { id: "e-energycost", name: "Energy cost", desc: "kWh × price.", gen() {
      const P = pick([60, 100, 500, 1000, 2000, 3000]), h = ri(1, 12), d = ri(1, 30), p = rf(0.15, 0.35, 2);
      const kWh = P / 1000 * h * d;
      return { q: `A ${P} W appliance runs ${h} h a day for ${d} days. Electricity costs £${p}/kWh. Cost in £?`, a: kWh * p, unit: "£", tol: { abs: 0.02 }, ex: `${P / 1000} kW × ${h * d} h = ${sig(kWh)} kWh; × £${p} = £${fix(kWh * p, 2)}` };
    } },
    // ---------- networks ----------
    { id: "e-series", name: "Series resistors", desc: "Total resistance and current.", gen() {
      const n = ri(2, 4), rs_ = Array.from({ length: n }, () => rE12(1, 4)), T = rs_.reduce((a, b) => a + b, 0);
      if (Math.random() < 0.5) return { q: `Total resistance of ${rs_.map(ohm).join(", ")} in series?`, a: T, unit: "Ω", ex: `Add them: ${sig(T)} Ω` };
      const V = pick([5, 9, 12, 24]); return { q: `${rs_.map(ohm).join(", ")} in series across ${V} V. Current in mA?`, a: V / T * 1000, unit: "mA", ex: `R = ${ohm(T)}; I = ${V}/${sig(T)} = ${sig(V / T * 1000)} mA` };
    } },
    { id: "e-parallel", name: "Parallel resistors", desc: "1/R = Σ1/Rᵢ.", gen() {
      const n = ri(2, 3), r = Array.from({ length: n }, () => rE12(2, 4)), T = 1 / r.reduce((a, b) => a + 1 / b, 0);
      return { q: `Equivalent resistance of ${r.map(ohm).join(", ")} in parallel?`, a: T, unit: "Ω", ex: `1/R = ${r.map(x => "1/" + x).join(" + ")} → R = ${ohm(T)}. Always less than the smallest.` };
    } },
    { id: "e-divider", name: "Voltage divider", desc: "Vout = Vin·R2/(R1+R2).", gen() {
      const Vin = pick([3.3, 5, 9, 12, 15, 24]), R1 = rE12(2, 4), R2 = rE12(2, 4);
      const Vo = Vin * R2 / (R1 + R2);
      return { q: `Find V<sub>out</sub>.`, fig: ER.fig.divider(Vin + " V", ohm(R1), ohm(R2)), a: Vo, unit: "V", ex: `$V_{out} = V_{in}R_2/(R_1+R_2) = ${Vin}\\times${R2}/${R1 + R2} = ${sig(Vo)}$ V` };
    } },
    { id: "e-thevenin", name: "Thévenin equivalent", desc: "V_th and R_th of a divider.", gen() {
      const Vin = pick([5, 10, 12, 24]), R1 = rE12(2, 4), R2 = rE12(2, 4), RL = rE12(2, 4);
      const Vth = Vin * R2 / (R1 + R2), Rth = R1 * R2 / (R1 + R2), k = pick(["V", "R", "L"]);
      if (k === "V") return { q: `A ${Vin} V source feeds R1 = ${ohm(R1)} in series with R2 = ${ohm(R2)}. Thévenin voltage across R2?`, a: Vth, unit: "V", ex: `V<sub>th</sub> = open-circuit voltage = ${sig(Vth)} V` };
      if (k === "R") return { q: `A ${Vin} V source feeds R1 = ${ohm(R1)} in series with R2 = ${ohm(R2)}. Thévenin resistance seen across R2?`, a: Rth, unit: "Ω", ex: `Short the source: R1 ∥ R2 = ${ohm(Rth)}` };
      return { q: `A ${Vin} V source feeds R1 = ${ohm(R1)} then R2 = ${ohm(R2)}. A load of ${ohm(RL)} is connected across R2. Load voltage?`, a: Vth * RL / (Rth + RL), unit: "V", ex: `V<sub>th</sub> = ${sig(Vth)} V, R<sub>th</sub> = ${ohm(Rth)}; V<sub>L</sub> = V<sub>th</sub>R<sub>L</sub>/(R<sub>th</sub>+R<sub>L</sub>) = ${sig(Vth * RL / (Rth + RL))} V` };
    } },
    { id: "e-kcl", name: "Kirchhoff's laws", desc: "KCL at a node, KVL round a loop.", gen() {
      if (Math.random() < 0.5) { const ins = [ri(1, 20), ri(1, 20)], outs = [ri(1, 10)]; const x = ins[0] + ins[1] - outs[0]; if (x <= 0) return this.gen(); return { q: `Currents of ${ins[0]} mA and ${ins[1]} mA flow into a node; ${outs[0]} mA flows out along one branch. Current in the remaining branch (leaving)?`, a: x, unit: "mA", tol: { abs: 0.01 }, ex: `KCL: Σin = Σout → ${ins[0]} + ${ins[1]} = ${outs[0]} + I → I = ${x} mA` }; }
      const Vs = pick([9, 12, 24]), d1 = rf(1, 4, 1), d2 = rf(1, 4, 1); return { q: `A ${Vs} V loop has three loads. Two drop ${d1} V and ${d2} V. Drop across the third?`, a: Vs - d1 - d2, unit: "V", tol: { abs: 0.01 }, ex: `KVL: ${Vs} = ${d1} + ${d2} + V → V = ${fix(Vs - d1 - d2, 2)} V` };
    } },
    { id: "e-wheatstone", name: "Wheatstone bridge", desc: "Balance condition R1/R2 = R3/Rx.", gen() {
      const R1 = rE12(2, 3), R2 = rE12(2, 3), R3 = rE12(2, 3), Rx = R2 * R3 / R1;
      return { q: `A Wheatstone bridge balances with R1 = ${ohm(R1)}, R2 = ${ohm(R2)} and R3 = ${ohm(R3)} (R1/R2 = R3/Rx). Unknown Rx?`, a: Rx, unit: "Ω", ex: `Rx = R2·R3/R1 = ${ohm(Rx)}. At balance the galvanometer reads zero.` };
    } },
    // ---------- transients ----------
    { id: "e-rc", name: "RC charging", desc: "τ = RC, V = V₀(1 − e^(−t/τ)).", gen() {
      const R = rE12(3, 5), C = pick([1, 2.2, 4.7, 10, 22, 47, 100]) * 1e-6, tau = R * C, k = pick(["tau", "v"]);
      if (k === "tau") return { q: `Time constant of ${ohm(R)} with ${sig(C * 1e6)} µF?`, a: tau * 1000, unit: "ms", ex: `τ = RC = ${sig(tau * 1000)} ms. 5τ ≈ fully charged.` };
      const V0 = pick([5, 9, 12]), n = pick([0.5, 1, 2, 3]); const v = V0 * (1 - Math.exp(-n));
      return { q: `A capacitor charges from 0 through ${ohm(R)} towards ${V0} V (τ = ${sig(tau * 1000)} ms). Voltage after ${sig(n * tau * 1000)} ms?`, a: v, unit: "V", ex: `t/τ = ${n}; V = ${V0}(1 − e^(−${n})) = ${sig(v)} V` };
    } },
    { id: "e-capseries", name: "Capacitors in series/parallel", desc: "Opposite of resistors.", gen() {
      const C1 = pick([1, 2.2, 4.7, 10, 22, 47]), C2 = pick([1, 2.2, 4.7, 10, 22, 47]);
      if (Math.random() < 0.5) return { q: `${C1} µF and ${C2} µF in series. Total capacitance?`, a: C1 * C2 / (C1 + C2), unit: "µF", ex: `C = C₁C₂/(C₁+C₂) = ${sig(C1 * C2 / (C1 + C2))} µF` };
      return { q: `${C1} µF and ${C2} µF in parallel. Total capacitance?`, a: C1 + C2, unit: "µF", ex: `Parallel capacitors add: ${sig(C1 + C2)} µF` };
    } },
    { id: "e-capenergy", name: "Capacitor energy and charge", desc: "Q = CV, E = ½CV².", gen() {
      const C = pick([10, 100, 470, 1000, 2200, 4700]), V = pick([5, 12, 25, 50, 400]);
      if (Math.random() < 0.5) return { q: `Energy stored in ${C} µF at ${V} V?`, a: 0.5 * C * 1e-6 * V * V, unit: "J", ex: `E = ½CV² = ${sig(0.5 * C * 1e-6 * V * V)} J` };
      return { q: `Charge stored on ${C} µF at ${V} V?`, a: C * V / 1000, unit: "mC", ex: `Q = CV = ${sig(C * V / 1000)} mC` };
    } },
    { id: "e-rlc", name: "RL time constant", desc: "τ = L/R and inductor energy.", gen() {
      const L = pick([10, 47, 100, 220, 470]) * 1e-3, R = rE12(1, 3);
      if (Math.random() < 0.5) return { q: `Time constant of ${sig(L * 1000)} mH in series with ${ohm(R)}?`, a: L / R * 1000, unit: "ms", ex: `τ = L/R = ${sig(L / R * 1000)} ms` };
      const I = rf(0.1, 3, 1); return { q: `Energy stored in ${sig(L * 1000)} mH carrying ${I} A?`, a: 0.5 * L * I * I * 1000, unit: "mJ", ex: `E = ½LI² = ${sig(0.5 * L * I * I * 1000)} mJ` };
    } },
    // ---------- AC ----------
    { id: "e-rms", name: "RMS and peak", desc: "V_rms = V_pk/√2.", gen() {
      const k = pick(["rms", "pk", "pp"]), V = pick([110, 120, 230, 240, 12, 24, 325, 170]);
      if (k === "rms") return { q: `A sine wave has a peak of ${V} V. RMS value?`, a: V / Math.SQRT2, unit: "V", ex: `V<sub>rms</sub> = V<sub>pk</sub>/√2 = ${sig(V / Math.SQRT2)} V` };
      if (k === "pk") return { q: `UK/EU-style mains of ${V} V rms. Peak voltage?`, a: V * Math.SQRT2, unit: "V", ex: `V<sub>pk</sub> = √2 × ${V} = ${sig(V * Math.SQRT2)} V` };
      return { q: `${V} V rms sine wave. Peak-to-peak voltage?`, a: 2 * V * Math.SQRT2, unit: "V", ex: `V<sub>pp</sub> = 2√2 V<sub>rms</sub> = ${sig(2 * V * Math.SQRT2)} V` };
    } },
    { id: "e-reactance", name: "Reactance", desc: "X_L = 2πfL, X_C = 1/2πfC.", gen() {
      const f = pick([50, 60, 400, 1000, 10000]);
      if (Math.random() < 0.5) { const L = pick([1, 10, 47, 100, 470]) * 1e-3; return { q: `Reactance of ${sig(L * 1000)} mH at ${f} Hz?`, a: 2 * Math.PI * f * L, unit: "Ω", ex: `X<sub>L</sub> = 2πfL = ${sig(2 * Math.PI * f * L)} Ω` }; }
      const C = pick([0.1, 1, 4.7, 10, 47, 100]) * 1e-6; return { q: `Reactance of ${sig(C * 1e6)} µF at ${f} Hz?`, a: 1 / (2 * Math.PI * f * C), unit: "Ω", ex: `X<sub>C</sub> = 1/(2πfC) = ${sig(1 / (2 * Math.PI * f * C))} Ω` };
    } },
    { id: "e-impedance", name: "Impedance", desc: "Z = √(R² + X²) and phase.", gen() {
      const R = ri(10, 500), X = ri(10, 500);
      if (Math.random() < 0.6) return { q: `Series circuit: R = ${R} Ω, net reactance X = ${X} Ω. Impedance magnitude?`, a: Math.hypot(R, X), unit: "Ω", ex: `|Z| = √(R² + X²) = ${sig(Math.hypot(R, X))} Ω` };
      return { q: `Series circuit: R = ${R} Ω, X = ${X} Ω. Phase angle?`, a: deg(Math.atan2(X, R)), unit: "°", ex: `φ = tan⁻¹(X/R) = ${sig(deg(Math.atan2(X, R)))}°` };
    } },
    { id: "e-resonance", name: "Resonance", desc: "f₀ = 1/(2π√LC).", gen() {
      const L = pick([1, 10, 47, 100, 220]) * 1e-3, C = pick([10, 47, 100, 470, 1000]) * 1e-9;
      const f = 1 / (2 * Math.PI * Math.sqrt(L * C));
      return { q: `Resonant frequency of ${sig(L * 1000)} mH with ${sig(C * 1e9)} nF?`, a: f / 1000, unit: "kHz", ex: `$f_0 = 1/(2\\pi\\sqrt{LC}) = ${sig(f)}$ Hz` };
    } },
    { id: "e-pf", name: "Power factor", desc: "P = VI cos φ, S, Q.", gen() {
      const V = pick([230, 240, 400, 120]), I = rf(1, 30, 1), pf = pick([0.6, 0.7, 0.8, 0.85, 0.9, 0.95]), k = pick(["P", "S", "Q"]);
      const S = V * I, P = S * pf, Q = S * Math.sin(Math.acos(pf));
      if (k === "P") return { q: `A load draws ${I} A at ${V} V with power factor ${pf}. Real power?`, a: P / 1000, unit: "kW", ex: `P = VI cos φ = ${sig(P)} W` };
      if (k === "S") return { q: `A load draws ${I} A at ${V} V. Apparent power?`, a: S / 1000, unit: "kVA", ex: `S = VI = ${sig(S)} VA` };
      return { q: `A load draws ${I} A at ${V} V with power factor ${pf}. Reactive power?`, a: Q / 1000, unit: "kvar", ex: `Q = VI sin φ = ${sig(Q)} var` };
    } },
    { id: "e-filter", name: "RC filter cutoff", desc: "f_c = 1/2πRC.", gen() {
      const R = rE12(2, 5), C = pick([1, 10, 22, 47, 100, 470]) * 1e-9;
      const f = 1 / (2 * Math.PI * R * C);
      return { q: `An RC ${pick(["low", "high"])}-pass filter uses ${ohm(R)} and ${sig(C * 1e9)} nF. Cut-off frequency?`, a: f, unit: "Hz", ex: `f<sub>c</sub> = 1/(2πRC) = ${sig(f)} Hz. Output is −3 dB (70.7%) there.` };
    } },
    // ---------- machines ----------
    { id: "e-transformer", name: "Transformers", desc: "Vs/Vp = Ns/Np.", gen() {
      const Np = ri(100, 2000), Ns = ri(20, 1000), Vp = pick([230, 240, 400, 11000, 120]), k = pick(["V", "I"]);
      if (k === "V") return { q: `A transformer has ${Np} primary turns and ${Ns} secondary turns. Primary ${Vp} V. Secondary voltage?`, a: Vp * Ns / Np, unit: "V", ex: `V<sub>s</sub> = V<sub>p</sub>N<sub>s</sub>/N<sub>p</sub> = ${sig(Vp * Ns / Np)} V` };
      const Is = rf(0.5, 20, 1); return { q: `Ideal transformer, ${Np}:${Ns} turns. Secondary current ${Is} A. Primary current?`, a: Is * Ns / Np, unit: "A", ex: `Power in = power out, so I<sub>p</sub> = I<sub>s</sub>N<sub>s</sub>/N<sub>p</sub> = ${sig(Is * Ns / Np)} A` };
    } },
    { id: "e-3phase", name: "Three-phase", desc: "√3 relationships.", gen() {
      const VL = pick([400, 415, 208, 480, 11000]), I = rf(5, 100, 1), pf = pick([0.8, 0.85, 0.9, 1]), k = pick(["ph", "P"]);
      if (k === "ph") return { q: `A star-connected supply has a line voltage of ${VL} V. Phase voltage?`, a: VL / Math.sqrt(3), unit: "V", ex: `V<sub>ph</sub> = V<sub>L</sub>/√3 = ${sig(VL / Math.sqrt(3))} V` };
      return { q: `A balanced three-phase load: line voltage ${VL} V, line current ${I} A, power factor ${pf}. Total power?`, a: Math.sqrt(3) * VL * I * pf / 1000, unit: "kW", ex: `P = √3 V<sub>L</sub>I<sub>L</sub>cos φ = ${sig(Math.sqrt(3) * VL * I * pf / 1000)} kW` };
    } },
    { id: "e-syncspeed", name: "Motor speed and slip", desc: "N_s = 120f/p.", gen() {
      const f = pick([50, 60]), p = pick([2, 4, 6, 8]), Ns = 120 * f / p;
      if (Math.random() < 0.5) return { q: `Synchronous speed of a ${p}-pole motor on ${f} Hz?`, a: Ns, unit: "rpm", ex: `N<sub>s</sub> = 120f/p = ${Ns} rpm` };
      const s = rf(2, 6, 1); const N = Ns * (1 - s / 100);
      return { q: `A ${p}-pole induction motor on ${f} Hz runs at ${fix(N, 0)} rpm. Slip?`, a: (Ns - Math.round(N)) / Ns * 100, unit: "%", ex: `N<sub>s</sub> = ${Ns} rpm; slip = (N<sub>s</sub> − N)/N<sub>s</sub> = ${sig((Ns - Math.round(N)) / Ns * 100)}%` };
    } },
    { id: "e-motorpower", name: "Motor efficiency", desc: "Input, output and losses.", gen() {
      const Pout = rf(0.5, 50, 1), eff = pick([0.75, 0.8, 0.85, 0.9, 0.93]);
      if (Math.random() < 0.5) return { q: `A ${Pout} kW (output) motor is ${eff * 100}% efficient. Electrical input power?`, a: Pout / eff, unit: "kW", ex: `P<sub>in</sub> = P<sub>out</sub>/η = ${sig(Pout / eff)} kW` };
      const V = pick([230, 400]); return { q: `A single-phase ${V} V motor (unity power factor) delivers ${Pout} kW at ${eff * 100}% efficiency. Current drawn?`, a: Pout * 1000 / eff / V, unit: "A", ex: `I = P<sub>in</sub>/V = ${sig(Pout * 1000 / eff)}/${V} = ${sig(Pout * 1000 / eff / V)} A` };
    } },
    // ---------- semiconductors ----------
    { id: "e-led", name: "LED resistor", desc: "R = (Vs − Vf)/If.", gen() {
      const led = pick([["red", 2], ["green", 2.2], ["yellow", 2.1], ["blue", 3.1], ["white", 3.2]]), Vs = pick([5, 9, 12, 3.3 + 1.7]), If = pick([10, 15, 20]);
      const R = (Vs - led[1]) / (If / 1000);
      return { q: `A ${led[0]} LED (V<sub>f</sub> = ${led[1]} V) runs at ${If} mA from ${Vs} V. Series resistor?`, a: R, unit: "Ω", ex: `R = (${Vs} − ${led[1]})/${If / 1000} = ${sig(R)} Ω. Pick the next E12 value up.` };
    } },
    { id: "e-rectifier", name: "Rectifiers", desc: "Peak DC and ripple.", gen() {
      const Vrms = pick([6, 9, 12, 15, 18, 24]), br = Math.random() < 0.5;
      const Vp = Vrms * Math.SQRT2 - (br ? 1.4 : 0.7);
      if (Math.random() < 0.6) return { q: `A ${Vrms} V rms transformer feeds a ${br ? "bridge" : "half-wave"} rectifier with silicon diodes and a smoothing capacitor. Approximate peak DC output?`, a: Vp, unit: "V", ex: `V<sub>pk</sub> = √2×${Vrms} − ${br ? "2×0.7" : "0.7"} = ${sig(Vp)} V` };
      const I = rf(0.1, 2, 1), C = pick([1000, 2200, 4700]), f = br ? 100 : 50;
      return { q: `A ${br ? "full-wave (bridge)" : "half-wave"} rectifier on 50 Hz mains supplies ${I} A into ${C} µF. Approximate peak-to-peak ripple?`, a: I / (f * C * 1e-6), unit: "V", ex: `V<sub>r</sub> ≈ I/(fC), f = ${f} Hz ripple frequency: ${sig(I / (f * C * 1e-6))} V` };
    } },
    { id: "e-zener", name: "Zener regulator", desc: "Series resistor and currents.", gen() {
      const Vs = pick([9, 12, 15, 24]), Vz = pick([3.3, 5.1, 6.2]), IL = ri(5, 40), Iz = pick([5, 10]);
      const R = (Vs - Vz) / ((IL + Iz) / 1000);
      return { q: `A ${Vz} V Zener regulator runs from ${Vs} V and must supply ${IL} mA to the load with ${Iz} mA through the Zener. Series resistor?`, a: R, unit: "Ω", ex: `R = (V<sub>s</sub> − V<sub>z</sub>)/(I<sub>L</sub> + I<sub>z</sub>) = ${sig(Vs - Vz)}/${(IL + Iz) / 1000} = ${sig(R)} Ω` };
    } },
    { id: "e-bjt", name: "BJT switch", desc: "I_C = βI_B, base resistor.", gen() {
      const beta = pick([50, 100, 150, 200]), k = pick(["ic", "rb"]);
      if (k === "ic") { const Ib = rf(0.01, 0.5, 2); return { q: `A BJT with β = ${beta} has ${Ib} mA base current (active region). Collector current?`, a: beta * Ib, unit: "mA", ex: `I<sub>C</sub> = βI<sub>B</sub> = ${sig(beta * Ib)} mA` }; }
      const Ic = ri(20, 500), Vin = pick([3.3, 5]), od = 2; const Ib = Ic / beta * od; const Rb = (Vin - 0.7) / (Ib / 1000);
      return { q: `A ${Vin} V microcontroller pin switches a ${Ic} mA load through an NPN (β = ${beta}, V<sub>BE</sub> = 0.7 V). Using 2× overdrive for saturation, base resistor?`, a: Rb, unit: "Ω", ex: `I<sub>B</sub> = 2×${Ic}/${beta} = ${sig(Ib)} mA; R<sub>B</sub> = (${Vin} − 0.7)/I<sub>B</sub> = ${sig(Rb)} Ω` };
    } },
    { id: "e-opamp", name: "Op-amp gain", desc: "Inverting and non-inverting.", gen() {
      const Rf = rE12(3, 5), Rin = rE12(2, 4), inv = Math.random() < 0.5, Vin = rf(0.05, 1, 2);
      const G = inv ? -Rf / Rin : 1 + Rf / Rin;
      if (Math.abs(G * Vin) > 14) return this.gen();
      return { q: `${inv ? "Inverting" : "Non-inverting"} amplifier: R<sub>f</sub> = ${ohm(Rf)}, R<sub>${inv ? "in" : "g"}</sub> = ${ohm(Rin)}, V<sub>in</sub> = ${Vin} V. Output voltage?`, a: G * Vin, unit: "V", ex: `Gain = ${inv ? "−R<sub>f</sub>/R<sub>in</sub>" : "1 + R<sub>f</sub>/R<sub>g</sub>"} = ${sig(G)}; V<sub>out</sub> = ${sig(G * Vin)} V` };
    } },
    // ---------- digital ----------
    { id: "e-binary", name: "Binary ⇄ decimal", desc: "Convert both ways.", gen() {
      const n = ri(1, 255);
      if (Math.random() < 0.5) return { q: `Convert binary <b>${bin(n, 8)}</b> to decimal.`, a: n, tol: { abs: 0 }, ex: `Add the place values: ${bin(n, 8).split("").map((b, i) => b === "1" ? 2 ** (7 - i) : null).filter(x => x != null).join(" + ")} = ${n}` };
      return { q: `Convert <b>${n}</b> to 8-bit binary.`, accept: [bin(n, 8), bin(n)], ex: `${n} = ${bin(n, 8)}` };
    } },
    { id: "e-hex", name: "Hexadecimal", desc: "Hex ⇄ decimal ⇄ binary.", gen() {
      const n = ri(16, 4095), h = n.toString(16).toUpperCase(), k = pick(["h2d", "d2h", "b2h"]);
      if (k === "h2d") return { q: `Convert hex <b>0x${h}</b> to decimal.`, a: n, tol: { abs: 0 }, ex: `${h.split("").map((c, i) => c + "×16^" + (h.length - 1 - i)).join(" + ")} = ${n}` };
      if (k === "d2h") return { q: `Convert <b>${n}</b> to hexadecimal.`, accept: [h, "0x" + h], ex: `${n} = 0x${h}` };
      const m = ri(1, 255), hh = m.toString(16).toUpperCase(); return { q: `Convert binary <b>${bin(m, 8)}</b> to hex.`, accept: [hh, "0x" + hh, hh.padStart(2, "0"), "0x" + hh.padStart(2, "0")], ex: `Split into nibbles: ${bin(m, 8).slice(0, 4)} ${bin(m, 8).slice(4)} → ${hh.padStart(2, "0")}` };
    } },
    { id: "e-gates", name: "Logic gates", desc: "Gate outputs for given inputs.", gen() {
      const G = { AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b, XNOR: (a, b) => 1 - (a ^ b) };
      const g1 = pick(Object.keys(G)), a = ri(0, 1), b = ri(0, 1);
      if (Math.random() < 0.6) return { q: `A = ${a}, B = ${b}. Output of a <b>${g1}</b> gate?`, choices: ["0", "1"], a: String(G[g1](a, b)), keepOrder: true, ex: `${g1}(${a}, ${b}) = ${G[g1](a, b)}` };
      const out = [0, 1, 2, 3].map(i => G[g1](i >> 1, i & 1)).join("");
      return { q: `Which gate has the truth-table output column <b>${out}</b> for AB = 00, 01, 10, 11?`, choices: Object.keys(G).filter(k => [0, 1, 2, 3].map(i => G[k](i >> 1, i & 1)).join("") !== out || k === g1).slice(0, 6), a: g1, ex: `${g1}: ${out}` };
    } },
    { id: "e-boolean", name: "Boolean algebra", desc: "Simplify expressions.", gen: quiz([
      ["Simplify A + AB", "A", "B", "AB", "A + B", "Absorption: A(1 + B) = A"],
      ["Simplify A·(A + B)", "A", "B", "A + B", "AB", "Absorption"],
      ["Simplify A + A'B", "A + B", "A", "AB", "B", "A + A'B = A + B"],
      ["De Morgan: (AB)' =", "A' + B'", "A'B'", "A + B", "(A + B)'"],
      ["De Morgan: (A + B)' =", "A'B'", "A' + B'", "AB", "A + B"],
      ["Simplify A·A'", "0", "1", "A", "A'"],
      ["Simplify A + A'", "1", "0", "A", "A'"],
      ["Simplify AB + AB'", "A", "B", "1", "AB"],
      ["A NAND gate followed by a NOT gate behaves as…", "AND", "OR", "NOR", "XOR"],
      ["Which gate is 'universal' (can build any logic)?", "NAND", "XOR", "AND", "OR"],
    ]) },
    { id: "e-adc", name: "ADC resolution", desc: "LSB = Vref/2ⁿ and code values.", gen() {
      const n = pick([8, 10, 12, 16]), Vref = pick([3.3, 5, 2.5, 1.8]), k = pick(["lsb", "code", "volt"]);
      const lsb = Vref / 2 ** n;
      if (k === "lsb") return { q: `Resolution (1 LSB) of a ${n}-bit ADC with a ${Vref} V reference?`, a: lsb * 1000, unit: "mV", ex: `${Vref}/2^${n} = ${sig(lsb * 1000)} mV` };
      const V = rf(0.1, Vref - 0.1, 2);
      if (k === "code") return { q: `A ${n}-bit ADC (${Vref} V reference) measures ${V} V. Output code (rounded down)?`, a: Math.floor(V / lsb), tol: { abs: 1 }, ex: `code = floor(V/LSB) = floor(${V}/${sig(lsb)}) = ${Math.floor(V / lsb)}` };
      const c = ri(1, 2 ** n - 1); return { q: `A ${n}-bit ADC (${Vref} V reference) reads code ${c}. Input voltage?`, a: c * lsb, unit: "V", ex: `V = code × LSB = ${c} × ${sig(lsb)} = ${sig(c * lsb)} V` };
    } },
    { id: "e-twos", name: "Two's complement", desc: "Signed 8-bit numbers.", gen() {
      const n = ri(-128, 127), b = bin(n & 0xff, 8);
      if (Math.random() < 0.5) return { q: `Interpret 8-bit two's complement <b>${b}</b> as a signed decimal.`, a: n, tol: { abs: 0 }, ex: `${b[0] === "1" ? "MSB is 1 so it's negative: invert and add 1 → " + ((~n + 1) & 0xff) + ", so " + n : "MSB is 0 so it's just " + n}` };
      return { q: `Write <b>${n}</b> as 8-bit two's complement.`, accept: [b], ex: `${n < 0 ? "Write " + -n + " = " + bin(-n, 8) + ", invert, add 1 → " + b : n + " = " + b}` };
    } },
    // ---------- PCB and wiring ----------
    { id: "e-trace", name: "PCB trace width", desc: "IPC-2221 external traces.", gen() {
      const I = rf(0.5, 5, 1), dT = pick([10, 20, 30]), oz = pick([1, 2]);
      const A = Math.pow(I / (0.048 * Math.pow(dT, 0.44)), 1 / 0.725);
      const w = A / (1.378 * oz);
      return { q: `IPC-2221 external trace: ${I} A, ${dT} °C rise, ${oz} oz copper (${1.378 * oz} mil thick). Minimum trace width?`, a: w, unit: "mil", tol: { rel: 0.03 }, ex: `$A = (I/(0.048\\Delta T^{0.44}))^{1/0.725} = ${sig(A)}$ mil²; width = A/thickness = ${sig(w)} mil (${sig(w * 0.0254)} mm)` };
    } },
    { id: "e-cabledrop", name: "Cable voltage drop", desc: "V = I·ρ·2L/A.", gen() {
      const I = rf(1, 30, 1), L = ri(5, 60), A = pick([1, 1.5, 2.5, 4, 6]), V = pick([12, 24, 230]);
      const R = 1.72e-8 * 2 * L / (A * 1e-6), dV = I * R;
      if (Math.random() < 0.6) return { q: `${I} A flows along a ${L} m run (out and back) of ${A} mm² copper cable (ρ = 1.72×10⁻⁸ Ω·m). Voltage drop?`, a: dV, unit: "V", ex: `R = ρ(2L)/A = ${sig(R)} Ω; V = IR = ${sig(dV)} V` };
      return { q: `${I} A flows along a ${L} m run (out and back) of ${A} mm² copper cable from a ${V} V supply. Voltage drop as % of supply?`, a: dV / V * 100, unit: "%", ex: `V<sub>drop</sub> = ${sig(dV)} V = ${sig(dV / V * 100)}% of ${V} V` };
    } },
    { id: "e-pcbquiz", name: "PCB design", desc: "Layers, vias, Gerbers, DFM.", gen: quiz([
      ["Which files are sent to a PCB fab for copper, mask and silkscreen layers?", "Gerber files", "STEP files", "SPICE netlists", "BOM only"],
      ["A via that connects outer layers through the whole board is a…", "Through-hole via", "Blind via", "Buried via", "Microvia"],
      ["Why add a ground plane?", "Low-impedance return path and less noise", "To make the board heavier", "To replace all traces", "For silkscreen"],
      ["Decoupling capacitors should be placed…", "As close as possible to the IC power pins", "Anywhere on the board", "Near the connector only", "Under the silkscreen"],
      ["DRC in PCB software checks…", "Spacing, widths and other manufacturing rules", "The BOM price", "Firmware bugs", "Enclosure fit"],
      ["The solder mask…", "Covers copper so solder only goes on pads", "Is the copper layer", "Adds component labels", "Is a drill file"],
      ["What does the silkscreen layer show?", "Reference designators and outlines", "Copper traces", "Drill holes", "Ground plane"],
      ["Differential pairs (like USB) should be routed…", "Together, matched in length", "As far apart as possible", "On different boards", "With many vias each"],
      ["Thermal relief on a pad connected to a plane helps…", "Soldering by limiting heat sinking", "Increase current capacity", "Reduce cost", "Shielding"],
    ]) },
    { id: "e-symbols", name: "Schematic symbols & conventions", desc: "Recognise parts and reference designators.", gen: quiz([
      ["Reference designator 'R' is a…", "Resistor", "Relay", "Rectifier", "Regulator"],
      ["Reference designator 'C' is a…", "Capacitor", "Connector", "Coil", "Crystal"],
      ["Reference designator 'Q' is a…", "Transistor", "Crystal", "Fuse", "Switch"],
      ["Reference designator 'U' is usually an…", "Integrated circuit", "Inductor", "LED", "Battery"],
      ["Reference designator 'D' is a…", "Diode", "Display", "Driver", "DC supply"],
      ["Reference designator 'L' is an…", "Inductor", "LED", "Lamp", "Logic gate"],
      ["Reference designator 'J' or 'P' is a…", "Connector", "Jumper wire only", "Junction transistor", "Power supply"],
      ["On a schematic, a dot where wires cross means…", "They are connected", "They cross without connecting", "A test point", "A ground"],
      ["A schematic shows…", "Electrical connections, not physical layout", "Exact board positions", "Cable lengths", "Enclosure dimensions"],
      ["A wiring diagram (harness drawing) shows…", "Physical routing, connectors, wire colours and gauges", "Only logic functions", "Transistor internals", "PCB layers"],
    ]) },

    // ---------- Lessons in Electric Circuits trainers ----------
    { id: "e-shock", name: "Shock and body current", desc: "I = V/R through the body (LEC ch.3).", gen() {
      if (Math.random() < 0.55) {
        const V = pick([12, 24, 48, 120, 230, 400]), R = pick([[500, "wet, broken skin"], [1000, "wet hands"], [5000, "damp skin"], [100000, "dry skin"]]);
        const I = V / R[0] * 1000;
        const eff = I < 1.1 ? "Below perception" : I < 9 ? "Felt, but muscle control kept" : I < 16 ? "Painful, may still let go" : I < 100 ? "Can't let go / breathing difficulty" : "Possible fibrillation";
        return { q: `Someone touches ${V} V AC (60 Hz) with a body resistance of ~${R[0].toLocaleString()} Ω (${R[1]}). Current through the body?`, a: I, unit: "mA", ex: `I = V/R = ${V}/${R[0]} = ${sig(I)} mA → ${eff}. From the book's table (men, 60 Hz): can't let go ≈ 16 mA, fibrillation ≈ 100 mA.` };
      }
      return quiz([
        ["Per LEC's table, at 60 Hz AC the 'can't let go' current for men is about…", "16 mA", "1 mA", "76 mA", "500 mA"],
        ["Per LEC's table, possible heart fibrillation at 60 Hz (3 s) for men is about…", "100 mA", "16 mA", "1 A", "5 mA"],
        ["Which is most dangerous for the same current?", "Low-frequency AC (mains)", "DC", "10 kHz AC", "They are identical"],
        ["What actually causes injury in an electric shock?", "Current through the body", "Voltage alone", "Resistance", "Power factor"],
        ["Before working on a circuit, after isolating and locking out you should…", "Prove it dead with a tested meter", "Touch it quickly to check", "Assume it is dead", "Cut the cable"],
        ["An RCD / GFCI trips on…", "A small earth-leakage current imbalance", "Overvoltage only", "High temperature", "Low frequency"],
        ["Why are capacitors dangerous after power-off?", "They can stay charged", "They become inductors", "They leak acid", "They don't, they are safe"],
        ["A rescuer should first…", "Break the circuit before touching the victim", "Pull the victim away by hand", "Pour water on them", "Call for help while holding them"],
      ])();
    } },
    { id: "e-420", name: "4–20 mA loops", desc: "Scale process signals (LEC ch.9).", gen() {
      const lo = pick([0, 0, 20, -50]), span = pick([100, 200, 250, 500, 10]), unit = pick(["°C", "psi", "%", "bar", "L/min"]), k = pick(["toI", "toPV", "toV"]);
      const pv = rf(lo, lo + span, 1), I = 4 + 16 * (pv - lo) / span;
      if (k === "toI") return { q: `A transmitter is ranged ${lo} to ${lo + span} ${unit} = 4 to 20 mA. Loop current at ${pv} ${unit}?`, a: I, unit: "mA", tol: { abs: 0.02 }, ex: `I = 4 + 16 × (${pv} − ${lo})/${span} = ${fix(I, 3)} mA` };
      const Ig = rf(4, 20, 2), PV = lo + (Ig - 4) / 16 * span;
      if (k === "toPV") return { q: `A transmitter is ranged ${lo} to ${lo + span} ${unit} = 4 to 20 mA. The loop reads ${Ig} mA. Process value?`, a: PV, unit, tol: { abs: span * 0.003 }, ex: `PV = ${lo} + (${Ig} − 4)/16 × ${span} = ${sig(PV, 4)} ${unit}` };
      return { q: `A 250 Ω resistor converts a 4–20 mA signal to volts. Voltage at ${Ig} mA?`, a: Ig * 0.25, unit: "V", ex: `V = IR = ${Ig} mA × 250 Ω = ${fix(Ig * 0.25, 3)} V (so 4–20 mA → 1–5 V)` };
    } },
    { id: "e-batteries", name: "Batteries and cells", desc: "Series/parallel, Ah and runtime (LEC ch.11).", gen() {
      const cellV = pick([1.2, 1.5, 2, 3.7]), cellAh = pick([2, 2.5, 3, 10, 20]), s = ri(1, 6), p = ri(1, 4), k = pick(["V", "Ah", "t", "Wh"]);
      if (k === "V") return { q: `${s} cells of ${cellV} V each in series, ${p} such strings in parallel. Pack voltage?`, a: s * cellV, unit: "V", ex: `Series adds voltage: ${s} × ${cellV} = ${sig(s * cellV)} V. Parallel strings don't change voltage.` };
      if (k === "Ah") return { q: `${s} cells (${cellV} V, ${cellAh} Ah each) in series, ${p} strings in parallel. Pack capacity?`, a: p * cellAh, unit: "Ah", ex: `Parallel adds capacity: ${p} × ${cellAh} = ${p * cellAh} Ah` };
      if (k === "Wh") return { q: `Energy in a ${s}S${p}P pack of ${cellV} V, ${cellAh} Ah cells?`, a: s * cellV * p * cellAh, unit: "Wh", ex: `${sig(s * cellV)} V × ${p * cellAh} Ah = ${sig(s * cellV * p * cellAh)} Wh` };
      const Ah = cellAh * p, I = rf(0.2, 5, 1);
      return { q: `Ideally, how long will a ${Ah} Ah battery supply ${I} A?`, a: Ah / I, unit: "h", ex: `t = Ah/I = ${sig(Ah / I)} h. LEC warns that high discharge rates give less than the rated capacity.` };
    } },
    { id: "e-awg", name: "Wire gauge (AWG)", desc: "Diameter, area and the 3-gauge rule (LEC ch.12).", gen() {
      const n = ri(0, 30), d = 0.127 * Math.pow(92, (36 - n) / 39), A = Math.PI * d * d / 4, k = pick(["d", "rule", "cmp"]);
      if (k === "d") return { q: `Diameter of AWG ${n} wire? (d = 0.127 × 92^((36 − n)/39) mm)`, a: d, unit: "mm", ex: `d = ${fix(d, 3)} mm, area = ${sig(A)} mm²` };
      if (k === "rule") { const step = pick([3, 6, 10]); const ratio = step === 3 ? 2 : step === 6 ? 4 : 10; return { q: `Going ${step} gauges thinner (AWG number up by ${step}) multiplies the resistance per metre by about…`, a: ratio, tol: { rel: 0.06 }, ex: `Every 3 gauges ≈ half the area (×2 resistance); every 10 gauges ≈ ÷10 area. So ${step} gauges ≈ ×${ratio}.` }; }
      const m = ri(0, 30); if (m === n) return this.gen();
      return { q: `Which is thicker: AWG ${n} or AWG ${m}?`, choices: ["AWG " + n, "AWG " + m], a: "AWG " + Math.min(n, m), ex: "In AWG a smaller number means a thicker wire." };
    } },
  ]);
})();

// Robotics & Prototyping trainers.
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const g = 9.81;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const fk2 = (L1, L2, t1, t2) => [L1 * Math.cos(rad(t1)) + L2 * Math.cos(rad(t1 + t2)), L1 * Math.sin(rad(t1)) + L2 * Math.sin(rad(t1 + t2))];

  ER.addTrainers("robo", [
    // ---------- anatomy ----------
    { id: "r-grubler", name: "Grübler's formula", desc: "dof = m(N − 1 − J) + Σfᵢ.", gen() {
      const cases = [
        ["planar four-bar linkage", 3, 4, [1, 1, 1, 1], 1], ["planar slider-crank", 3, 4, [1, 1, 1, 1], 1], ["planar five-bar linkage", 3, 5, [1, 1, 1, 1, 1], 2],
        ["Stephenson six-bar linkage", 3, 6, [1, 1, 1, 1, 1, 1, 1], 1], ["planar 3R serial arm", 3, 4, [1, 1, 1], 3], ["spatial 6R serial arm", 6, 7, [1, 1, 1, 1, 1, 1], 6],
        ["Stewart platform (6 × UPS legs)", 6, 14, [2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 3, 3, 3, 3, 3, 3], 6], ["planar 3RRR parallel robot", 3, 8, [1, 1, 1, 1, 1, 1, 1, 1, 1], 3],
      ];
      const c = pick(cases); const J = c[3].length, sumf = c[3].reduce((a, b) => a + b, 0);
      return { q: `A ${c[0]}: ${c[1] === 3 ? "planar (m = 3)" : "spatial (m = 6)"}, N = ${c[2]} links including ground, J = ${J} joints with Σf<sub>i</sub> = ${sumf}. Degrees of freedom?`, a: c[4], tol: { abs: 0 }, ex: `dof = ${c[1]}(${c[2]} − 1 − ${J}) + ${sumf} = ${c[1] * (c[2] - 1 - J) + sumf}` };
    } },
    { id: "r-dofquiz", name: "Joints and DoF", desc: "Freedoms of common joints and bodies.", gen: quiz([
      ["How many degrees of freedom does a revolute (R) joint have?", "1", "2", "3", "0"],
      ["How many degrees of freedom does a prismatic (P) joint have?", "1", "2", "3", "6"],
      ["How many degrees of freedom does a spherical (S) joint have?", "3", "1", "2", "6"],
      ["How many degrees of freedom does a universal (U) joint have?", "2", "1", "3", "4"],
      ["How many degrees of freedom does a cylindrical (C) joint have?", "2", "1", "3", "0"],
      ["A rigid body moving freely in space has how many DoF?", "6", "3", "4", "12"],
      ["A rigid body moving in a plane has how many DoF?", "3", "2", "6", "1"],
      ["A helical (screw) joint has how many DoF?", "1", "2", "3", "0"],
      ["A SCARA robot typically has joints…", "RRPR (3 vertical-axis R + 1 P)", "6R", "PPP", "RPP"],
      ["A Cartesian (gantry) robot uses…", "Three prismatic joints", "Three revolute joints", "A spherical wrist only", "Cables"],
    ]) },
    { id: "r-workspace", name: "Workspace", desc: "Reach limits of a 2-link arm.", gen() {
      const L1 = rf(0.2, 1, 2), L2 = rf(0.1, L1, 2), k = pick(["out", "in", "area", "test"]);
      if (k === "out") return { q: `A planar 2R arm has L1 = ${L1} m and L2 = ${L2} m (full joint range). Outer workspace radius?`, a: L1 + L2, unit: "m", fig: ER.fig.arm([L1, L2], [40, 50]), ex: `Fully stretched: L1 + L2 = ${fix(L1 + L2, 3)} m` };
      if (k === "in") return { q: `A planar 2R arm has L1 = ${L1} m and L2 = ${L2} m (full joint range). Inner workspace radius (the hole)?`, a: Math.abs(L1 - L2), unit: "m", tol: { abs: 0.002 }, ex: `Fully folded: |L1 − L2| = ${fix(Math.abs(L1 - L2), 3)} m` };
      if (k === "area") return { q: `A planar 2R arm (L1 = ${L1} m, L2 = ${L2} m, full range). Workspace area?`, a: Math.PI * ((L1 + L2) ** 2 - (L1 - L2) ** 2), unit: "m²", ex: `Annulus: π((L1+L2)² − (L1−L2)²) = 4πL1L2 = ${sig(4 * Math.PI * L1 * L2)} m²` };
      const x = rf(-1.5, 1.5, 2), y = rf(0, 1.5, 2), r = Math.hypot(x, y), ok = r <= L1 + L2 && r >= Math.abs(L1 - L2);
      return { q: `Can a 2R arm with L1 = ${L1} m and L2 = ${L2} m reach the point (${x}, ${y}) m?`, choices: ["Yes", "No"], a: ok ? "Yes" : "No", keepOrder: true, fig: ER.fig.arm([L1, L2], [60, -40], { target: [x, y] }), ex: `Distance = ${fix(r, 3)} m; reachable band is ${fix(Math.abs(L1 - L2), 3)} to ${fix(L1 + L2, 3)} m.` };
    } },
    // ---------- frames ----------
    { id: "r-rot2d", name: "2D rotation", desc: "Rotate a point by θ.", gen() {
      const x = ri(-5, 5) || 3, y = ri(-5, 5), th = pick([30, 45, 60, 90, 120, 135, 150, 180, -30, -45, -90]), c = pick(["x", "y"]);
      const xr = x * Math.cos(rad(th)) - y * Math.sin(rad(th)), yr = x * Math.sin(rad(th)) + y * Math.cos(rad(th));
      return { q: `Rotate the point (${x}, ${y}) by ${th}° about the origin (anticlockwise positive). New ${c}?`, a: c === "x" ? xr : yr, tol: { abs: 0.01 }, ex: `x' = x cos θ − y sin θ = ${fix(xr, 3)}; y' = x sin θ + y cos θ = ${fix(yr, 3)}` };
    } },
    { id: "r-homog", name: "Homogeneous transforms", desc: "Rotate then translate a point.", gen() {
      const th = pick([0, 30, 45, 60, 90, 180, -90]), tx = ri(-5, 5), ty = ri(-5, 5), px = ri(-3, 3), py = ri(-3, 3), c = pick(["x", "y"]);
      const X = px * Math.cos(rad(th)) - py * Math.sin(rad(th)) + tx, Y = px * Math.sin(rad(th)) + py * Math.cos(rad(th)) + ty;
      return { q: `Frame {B} is rotated ${th}° relative to {A} and its origin is at (${tx}, ${ty}) in {A}. A point is at (${px}, ${py}) in {B}. Its ${c}-coordinate in {A}?`, a: c === "x" ? X : Y, tol: { abs: 0.01 }, ex: `p<sub>A</sub> = R p<sub>B</sub> + t = (${fix(X, 3)}, ${fix(Y, 3)})` };
    } },
    { id: "r-rotcompose", name: "Composing rotations", desc: "Angles add in 2D; matrix facts.", gen() {
      if (Math.random() < 0.5) { const a = ri(-180, 180), b = ri(-180, 180); let s = ((a + b) % 360 + 540) % 360 - 180; return { q: `Rotate by ${a}° then by ${b}° about the same axis. Net rotation, in (−180°, 180°]?`, a: s === -180 ? 180 : s, tol: { abs: 0.5 }, ex: `Planar rotations add: ${a} + ${b} = ${a + b}° → ${s === -180 ? 180 : s}°` }; }
      return quiz([
        ["The inverse of a rotation matrix R is…", "Its transpose Rᵀ", "−R", "R²", "Its determinant"],
        ["The determinant of a rotation matrix is…", "+1", "0", "−1", "Any value"],
        ["In 3D, rotations in general…", "Do not commute (order matters)", "Always commute", "Add like vectors", "Are scalars"],
        ["A homogeneous transform in 3D is a matrix of size…", "4 × 4", "3 × 3", "6 × 6", "2 × 2"],
        ["SO(3) is the group of…", "3D rotation matrices", "3D translations", "Homogeneous transforms", "Twists"],
        ["SE(3) is the group of…", "Rigid-body motions (rotation + translation)", "Rotations only", "Velocities", "Forces"],
      ])();
    } },
    // ---------- kinematics ----------
    { id: "r-fk2", name: "Forward kinematics (2R)", desc: "End-effector position from joint angles.", gen() {
      const L1 = rf(0.2, 1, 2), L2 = rf(0.1, 0.8, 2), t1 = ri(-30, 120), t2 = ri(-120, 120), c = pick(["x", "y"]);
      const [x, y] = fk2(L1, L2, t1, t2);
      return { q: `Planar 2R arm: L1 = ${L1} m, L2 = ${L2} m, θ1 = ${t1}°, θ2 = ${t2}° (θ2 relative to link 1). End-effector ${c}?`, a: c === "x" ? x : y, unit: "m", tol: { abs: 0.005 }, fig: ER.fig.arm([L1, L2], [t1, t2]), ex: `x = L1cosθ1 + L2cos(θ1+θ2) = ${fix(x, 4)}; y = L1sinθ1 + L2sin(θ1+θ2) = ${fix(y, 4)}` };
    } },
    { id: "r-ik2", name: "Inverse kinematics (2R)", desc: "Elbow angle from target position.", gen() {
      const L1 = rf(0.3, 1, 2), L2 = rf(0.2, 0.8, 2), t1 = ri(0, 90), t2 = ri(20, 150);
      const [x, y] = fk2(L1, L2, t1, t2);
      const c2 = (x * x + y * y - L1 * L1 - L2 * L2) / (2 * L1 * L2);
      const th2 = deg(Math.acos(Math.max(-1, Math.min(1, c2))));
      if (Math.random() < 0.6) return { q: `Planar 2R arm (L1 = ${L1} m, L2 = ${L2} m) must reach (${fix(x, 3)}, ${fix(y, 3)}) m. Elbow angle θ2 (elbow-down, positive)?`, a: th2, unit: "°", tol: { abs: 0.6 }, fig: ER.fig.arm([L1, L2], [t1, t2], { target: [x, y] }), ex: `cos θ2 = (x² + y² − L1² − L2²)/(2L1L2) = ${fix(c2, 4)} → θ2 = ${fix(th2, 2)}°` };
      const th1 = deg(Math.atan2(y, x) - Math.atan2(L2 * Math.sin(rad(th2)), L1 + L2 * Math.cos(rad(th2))));
      return { q: `Planar 2R arm (L1 = ${L1} m, L2 = ${L2} m) reaches (${fix(x, 3)}, ${fix(y, 3)}) m with θ2 = ${fix(th2, 2)}°. Shoulder angle θ1?`, a: th1, unit: "°", tol: { abs: 0.6 }, fig: ER.fig.arm([L1, L2], [t1, t2], { target: [x, y] }), ex: `θ1 = atan2(y, x) − atan2(L2 sin θ2, L1 + L2 cos θ2) = ${fix(th1, 2)}°` };
    } },
    { id: "r-fk3", name: "Forward kinematics (3R)", desc: "Add a wrist link and find orientation.", gen() {
      const L = [rf(0.3, 0.8, 2), rf(0.2, 0.6, 2), rf(0.05, 0.2, 2)], t = [ri(0, 90), ri(-90, 90), ri(-90, 90)], c = pick(["x", "y", "phi"]);
      let x = 0, y = 0, a = 0; L.forEach((l, i) => { a += t[i]; x += l * Math.cos(rad(a)); y += l * Math.sin(rad(a)); });
      const val = c === "x" ? x : c === "y" ? y : a;
      return { q: `Planar 3R arm: L = (${L.join(", ")}) m, θ = (${t.join("°, ")}°). ${c === "phi" ? "End-effector orientation φ" : "End-effector " + c}?`, a: val, unit: c === "phi" ? "°" : "m", tol: { abs: c === "phi" ? 0.5 : 0.005 }, fig: ER.fig.arm(L, t), ex: `φ = θ1 + θ2 + θ3 = ${a}°; x = ${fix(x, 4)} m, y = ${fix(y, 4)} m` };
    } },
    { id: "r-reach", name: "Reach and singularities", desc: "When does a 2R arm lose a DoF?", gen: quiz([
      ["A planar 2R arm is singular when θ2 equals…", "0° or 180°", "90°", "45°", "Any angle"],
      ["At a singularity the Jacobian…", "Loses rank (det = 0 for square J)", "Becomes the identity", "Doubles in size", "Is undefined at all angles"],
      ["Near a singularity, small end-effector motions need…", "Very large joint velocities", "Zero joint velocity", "Smaller links", "Lower gearing"],
      ["A 'wrist singularity' in a 6-axis arm happens when…", "Two wrist axes line up", "The base rotates", "The gripper opens", "Power is lost"],
      ["How many IK solutions does a planar 2R arm usually have for a reachable interior point?", "2 (elbow up and elbow down)", "1", "Infinite", "4"],
      ["A redundant robot has…", "More joints than task DoF needed", "Fewer joints than needed", "No joints", "Only prismatic joints"],
    ]) },
    { id: "r-jacobian", name: "Jacobian velocities", desc: "ẋ = J θ̇ for a 2R arm.", gen() {
      const L1 = rf(0.3, 1, 2), L2 = rf(0.2, 0.8, 2), t1 = ri(0, 90), t2 = ri(-120, 120), w1 = rf(-1, 1, 2), w2 = rf(-1, 1, 2), c = pick(["x", "y", "det"]);
      const s1 = Math.sin(rad(t1)), c1 = Math.cos(rad(t1)), s12 = Math.sin(rad(t1 + t2)), c12 = Math.cos(rad(t1 + t2));
      const J = [[-L1 * s1 - L2 * s12, -L2 * s12], [L1 * c1 + L2 * c12, L2 * c12]];
      if (c === "det") return { q: `2R arm: L1 = ${L1} m, L2 = ${L2} m, θ2 = ${t2}°. det J?`, a: L1 * L2 * Math.sin(rad(t2)), tol: { abs: 0.002 }, ex: `det J = L1L2 sin θ2 = ${fix(L1 * L2 * Math.sin(rad(t2)), 4)}. Zero at θ2 = 0° or 180° (singular).` };
      const v = c === "x" ? J[0][0] * w1 + J[0][1] * w2 : J[1][0] * w1 + J[1][1] * w2;
      return { q: `2R arm: L1 = ${L1} m, L2 = ${L2} m, θ1 = ${t1}°, θ2 = ${t2}°, θ̇1 = ${w1} rad/s, θ̇2 = ${w2} rad/s. End-effector velocity ${c}̇?`, a: v, unit: "m/s", tol: { abs: 0.003 }, ex: `J = [[${fix(J[0][0], 3)}, ${fix(J[0][1], 3)}], [${fix(J[1][0], 3)}, ${fix(J[1][1], 3)}]]; ${c}̇ = ${fix(v, 4)} m/s` };
    } },
    { id: "r-torque", name: "Joint torque (gravity)", desc: "Holding torque for an arm and payload.", gen() {
      const L = rf(0.2, 1.2, 2), m = rf(0.2, 5, 1), ml = rf(0.2, 4, 1), th = pick([0, 30, 45, 60]);
      return { q: `A single link of length ${L} m and mass ${ml} kg (uniform) holds a ${m} kg payload at its tip, at ${th}° above horizontal. Shoulder holding torque?`, a: (ml * g * L / 2 + m * g * L) * Math.cos(rad(th)), unit: "N·m", ex: `T = (m<sub>link</sub>g·L/2 + m<sub>payload</sub>g·L) cos θ = ${sig((ml * g * L / 2 + m * g * L) * Math.cos(rad(th)))} N·m. Worst case is horizontal (θ = 0).` };
    } },
    { id: "r-statics", name: "Static forces: τ = Jᵀ F", desc: "Joint torques to push with a force.", gen() {
      const L1 = rf(0.3, 1, 2), L2 = rf(0.2, 0.8, 2), t1 = ri(0, 90), t2 = ri(-120, 120), Fx = ri(-20, 20), Fy = ri(-20, 20), j = pick([1, 2]);
      const s1 = Math.sin(rad(t1)), c1 = Math.cos(rad(t1)), s12 = Math.sin(rad(t1 + t2)), c12 = Math.cos(rad(t1 + t2));
      const J = [[-L1 * s1 - L2 * s12, -L2 * s12], [L1 * c1 + L2 * c12, L2 * c12]];
      const tau = j === 1 ? J[0][0] * Fx + J[1][0] * Fy : J[0][1] * Fx + J[1][1] * Fy;
      return { q: `2R arm (L1 = ${L1} m, L2 = ${L2} m, θ1 = ${t1}°, θ2 = ${t2}°) pushes on the environment with F = (${Fx}, ${Fy}) N. Torque at joint ${j}?`, a: tau, unit: "N·m", tol: { abs: 0.05 }, ex: `τ = Jᵀ F → τ<sub>${j}</sub> = ${fix(tau, 3)} N·m` };
    } },
    // ---------- actuators ----------
    { id: "r-gearmotor", name: "Gearmotor sizing", desc: "Ratio, speed, torque and power.", gen() {
      const N = rs(3000, 12000, 500), T = rf(0.02, 0.5, 2), ratio = pick([10, 20, 30, 50, 100, 150, 298]), eff = pick([0.6, 0.7, 0.8, 0.9]), k = pick(["N", "T", "P"]);
      if (k === "N") return { q: `A ${N} rpm motor drives a ${ratio}:1 gearbox. Output speed?`, a: N / ratio, unit: "rpm", ex: `${N}/${ratio} = ${sig(N / ratio)} rpm` };
      if (k === "T") return { q: `A motor gives ${T} N·m into a ${ratio}:1 gearbox, efficiency ${eff * 100}%. Output torque?`, a: T * ratio * eff, unit: "N·m", ex: `T<sub>out</sub> = T × ratio × η = ${sig(T * ratio * eff)} N·m` };
      return { q: `Mechanical output power of a motor giving ${T} N·m at ${N} rpm?`, a: T * 2 * Math.PI * N / 60, unit: "W", ex: `P = Tω = ${T} × ${sig(2 * Math.PI * N / 60)} = ${sig(T * 2 * Math.PI * N / 60)} W` };
    } },
    { id: "r-stepper", name: "Stepper motors", desc: "Steps, microsteps and speed.", gen() {
      const step = pick([1.8, 0.9, 7.5, 15]), micro = pick([1, 2, 4, 8, 16, 32]), k = pick(["spr", "rpm", "res"]);
      const spr = 360 / step * micro;
      if (k === "spr") return { q: `A ${step}° stepper with 1/${micro} microstepping. Microsteps per revolution?`, a: spr, tol: { abs: 0 }, ex: `360/${step} × ${micro} = ${spr}` };
      const f = rs(200, 20000, 100); if (k === "rpm") return { q: `A ${step}° stepper at 1/${micro} microstepping gets ${f} step pulses per second. Speed?`, a: f / spr * 60, unit: "rpm", ex: `${f}/${spr} rev/s × 60 = ${sig(f / spr * 60)} rpm` };
      const lead = pick([2, 8, 5]); return { q: `A ${step}° stepper (1/${micro} microstepping) drives a lead screw with ${lead} mm lead. Linear resolution per microstep?`, a: lead / spr * 1000, unit: "µm", ex: `${lead} mm / ${spr} = ${sig(lead / spr * 1000)} µm` };
    } },
    { id: "r-pwm", name: "PWM and servos", desc: "Duty cycle, average voltage, servo pulses.", gen() {
      const k = pick(["avg", "duty", "servo"]);
      if (k === "avg") { const V = pick([5, 6, 12, 24]), d = ri(5, 95); return { q: `A ${V} V PWM signal at ${d}% duty cycle. Average voltage?`, a: V * d / 100, unit: "V", ex: `V<sub>avg</sub> = D × V = ${sig(V * d / 100)} V` }; }
      if (k === "duty") { const f = pick([50, 500, 1000, 20000]), on = rf(0.05, 0.95, 2) / f * 1000; return { q: `A ${f} Hz PWM signal is high for ${sig(on, 3)} ms per cycle. Duty cycle?`, a: on / (1000 / f) * 100, unit: "%", ex: `Period = ${sig(1000 / f)} ms; D = ${sig(on, 3)}/${sig(1000 / f)} = ${sig(on / (1000 / f) * 100)}%` }; }
      const ang = ri(0, 180); return { q: `A hobby servo maps 1.0 ms → 0° and 2.0 ms → 180°. Pulse width for ${ang}°?`, a: 1 + ang / 180, unit: "ms", tol: { abs: 0.005 }, ex: `1 + ${ang}/180 = ${fix(1 + ang / 180, 3)} ms, repeated every 20 ms (50 Hz)` };
    } },
    { id: "r-leadscrew", name: "Lead screws", desc: "Lead, speed and thrust.", gen() {
      const p = pick([1, 2, 4, 5, 8]), starts = pick([1, 2, 4]), lead = p * starts, k = pick(["lead", "v", "F"]);
      if (k === "lead") return { q: `A lead screw has ${p} mm pitch and ${starts} start${starts > 1 ? "s" : ""}. Lead?`, a: lead, unit: "mm", ex: `Lead = pitch × starts = ${lead} mm per revolution` };
      const N = rs(60, 1200, 60); if (k === "v") return { q: `A ${lead} mm lead screw turns at ${N} rpm. Linear speed?`, a: lead * N / 60, unit: "mm/s", ex: `${lead} × ${N}/60 = ${sig(lead * N / 60)} mm/s` };
      const T = rf(0.1, 2, 2), eff = pick([0.3, 0.4, 0.9]); return { q: `A ${lead} mm lead screw (efficiency ${eff * 100}%) gets ${T} N·m of torque. Thrust?`, a: 2 * Math.PI * T * eff / (lead / 1000), unit: "N", ex: `F = 2πTη/lead = ${sig(2 * Math.PI * T * eff / (lead / 1000))} N. Ball screws ≈ 90%, plain lead screws 30–40%.` };
    } },
    { id: "r-wheel", name: "Wheels and drive", desc: "Speed from rpm and wheel diameter; traction.", gen() {
      const d = pick([40, 60, 65, 80, 100, 150]), N = rs(30, 600, 10), k = pick(["v", "rpm", "T"]);
      if (k === "v") return { q: `A ${d} mm wheel spins at ${N} rpm. Robot speed?`, a: Math.PI * d / 1000 * N / 60, unit: "m/s", ex: `v = πdN/60 = ${sig(Math.PI * d / 1000 * N / 60)} m/s` };
      const v = rf(0.2, 2, 1); if (k === "rpm") return { q: `What wheel speed gives ${v} m/s with ${d} mm wheels?`, a: v / (Math.PI * d / 1000) * 60, unit: "rpm", ex: `N = 60v/(πd) = ${sig(v / (Math.PI * d / 1000) * 60)} rpm` };
      const m = rf(1, 20, 1), a = rf(0.2, 2, 1), n = pick([2, 4]); return { q: `A ${m} kg robot with ${n} driven ${d} mm wheels must accelerate at ${a} m/s². Torque per wheel (ignore friction)?`, a: m * a * d / 2000 / n, unit: "N·m", ex: `F = ma = ${sig(m * a)} N; per wheel ${sig(m * a / n)} N × r (${d / 2000} m) = ${sig(m * a * d / 2000 / n)} N·m` };
    } },
    { id: "r-battery", name: "Robot battery life", desc: "Runtime from capacity and current.", gen() {
      const Ah = pick([1, 2.2, 3, 5, 10]), I = rf(0.3, 8, 1), V = pick([7.4, 11.1, 14.8, 12]), k = pick(["t", "Wh", "dod"]);
      if (k === "t") return { q: `A ${Ah} Ah battery supplies ${I} A on average. Ideal runtime?`, a: Ah / I * 60, unit: "min", ex: `t = Ah/I = ${sig(Ah / I)} h = ${sig(Ah / I * 60)} min` };
      if (k === "Wh") return { q: `Energy in a ${V} V ${Ah} Ah LiPo?`, a: V * Ah, unit: "Wh", ex: `E = VAh = ${sig(V * Ah)} Wh` };
      const dod = pick([0.8, 0.7]); return { q: `A ${Ah} Ah pack should only be used to ${dod * 100}% depth of discharge. Runtime at ${I} A?`, a: Ah * dod / I * 60, unit: "min", ex: `${Ah} × ${dod}/${I} h = ${sig(Ah * dod / I * 60)} min` };
    } },
    // ---------- sensors ----------
    { id: "r-encoder", name: "Encoders", desc: "Counts, angle and speed.", gen() {
      const cpr = pick([12, 48, 100, 360, 500, 1024, 2048]), quad = Math.random() < 0.6, n = quad ? cpr * 4 : cpr, k = pick(["res", "ang", "rpm"]);
      if (k === "res") return { q: `An encoder has ${cpr} lines (CPR)${quad ? ", read in 4× quadrature" : ""}. Angular resolution?`, a: 360 / n, unit: "°", ex: `${quad ? "4 × " + cpr + " = " + n + " counts/rev; " : ""}360/${n} = ${sig(360 / n)}°` };
      const c = ri(10, 50000); if (k === "ang") return { q: `${n} counts per revolution. The encoder has counted ${c}. Shaft angle turned?`, a: c / n * 360, unit: "°", ex: `${c}/${n} × 360 = ${sig(c / n * 360)}°` };
      const dt = pick([0.01, 0.02, 0.05, 0.1]), dc = ri(5, 2000); return { q: `${n} counts/rev. ${dc} counts arrive in ${dt * 1000} ms. Speed?`, a: dc / n / dt * 60, unit: "rpm", ex: `${dc}/${n} rev in ${dt} s → ${sig(dc / n / dt * 60)} rpm` };
    } },
    { id: "r-ultrasonic", name: "Ultrasonic ranging", desc: "d = v·t/2.", gen() {
      const T = ri(0, 35), v = 331.3 + 0.606 * T;
      if (Math.random() < 0.6) { const t = rf(0.2, 25, 2); return { q: `An ultrasonic echo returns after ${t} ms. Air at ${T} °C (v ≈ 331.3 + 0.606T m/s). Distance to the object?`, a: v * t / 1000 / 2 * 100, unit: "cm", ex: `v = ${sig(v)} m/s; d = vt/2 = ${sig(v * t / 2000 * 100)} cm (halve because it's a round trip)` }; }
      const d = rf(5, 400, 1); return { q: `Echo time for an object ${d} cm away, air at ${T} °C?`, a: 2 * d / 100 / v * 1000, unit: "ms", ex: `t = 2d/v = ${sig(2 * d / 100 / v * 1000)} ms` };
    } },
    { id: "r-sensorquiz", name: "Pick the sensor", desc: "Which sensor suits the job?", gen: quiz([
      ["Measure joint angle with absolute position at power-up:", "Absolute encoder", "Incremental encoder", "Ultrasonic sensor", "Strain gauge"],
      ["Detect a wall 2 m away cheaply:", "Ultrasonic or IR time-of-flight", "Thermocouple", "Load cell", "Hall effect switch"],
      ["Measure the robot's tilt and rotation rate:", "IMU (accelerometer + gyro)", "Potentiometer", "Limit switch", "Photoresistor"],
      ["Measure gripper force:", "Load cell / force-sensitive resistor", "Encoder", "GPS", "Ultrasonic sensor"],
      ["Home an axis at the end of travel:", "Limit switch", "Thermistor", "Microphone", "Camera"],
      ["Build a 2D map of a room:", "LiDAR", "Thermocouple", "Tachometer", "Reed switch"],
      ["Follow a black line on the floor:", "IR reflectance sensors", "Load cell", "GPS", "Barometer"],
      ["Measure motor current:", "Shunt resistor or Hall current sensor", "Encoder", "IMU", "Strain gauge"],
      ["Gyroscopes alone drift over time because…", "Integrating rate noise accumulates error", "They measure position", "They need GPS", "They are magnetic"],
    ]) },
    { id: "r-adcsensor", name: "Analogue sensors", desc: "Scale ADC readings to physical values.", gen() {
      const n = pick([10, 12]), Vref = pick([3.3, 5]), k = pick(["pot", "tmp", "div"]);
      if (k === "pot") { const c = ri(0, 2 ** n - 1); const ang = pick([270, 300]); return { q: `A ${ang}° potentiometer is read by a ${n}-bit ADC (0–${Vref} V full range). Reading = ${c}. Angle?`, a: c / (2 ** n - 1) * ang, unit: "°", tol: { abs: 0.5 }, ex: `${c}/${2 ** n - 1} × ${ang} = ${fix(c / (2 ** n - 1) * ang, 1)}°` }; }
      if (k === "tmp") { const T = rf(-10, 80, 1), V = 0.5 + 0.01 * T; const c = Math.round(V / Vref * (2 ** n - 1)); return { q: `A TMP36 outputs 0.5 V at 0 °C plus 10 mV/°C. A ${n}-bit ADC (${Vref} V reference) reads ${c}. Temperature?`, a: (c / (2 ** n - 1) * Vref - 0.5) / 0.01, unit: "°C", tol: { abs: 0.6 }, ex: `V = ${c}/${2 ** n - 1} × ${Vref} = ${fix(c / (2 ** n - 1) * Vref, 4)} V; T = (V − 0.5)/0.01 = ${fix((c / (2 ** n - 1) * Vref - 0.5) / 0.01, 1)} °C` }; }
      const Rf = pick([1000, 4700, 10000]), Rs = pick([2000, 5000, 10000, 20000, 50000]); const V = Vref * Rs / (Rs + Rf);
      return { q: `An LDR (now ${Rs / 1000} kΩ) is the lower leg of a divider with a ${Rf / 1000} kΩ fixed resistor on top, from ${Vref} V. Voltage at the ADC pin?`, a: V, unit: "V", ex: `V = ${Vref} × ${Rs}/(${Rs} + ${Rf}) = ${sig(V)} V` };
    } },
    // ---------- control ----------
    { id: "r-pid", name: "PID control", desc: "Compute the controller output; tuning effects.", gen() {
      if (Math.random() < 0.55) {
        const Kp = rf(0.5, 5, 1), Ki = rf(0, 2, 1), Kd = rf(0, 1, 2), e = rf(-10, 10, 1), ie = rf(-20, 20, 1), de = rf(-5, 5, 1);
        const u = Kp * e + Ki * ie + Kd * de;
        return { q: `PID: K<sub>p</sub> = ${Kp}, K<sub>i</sub> = ${Ki}, K<sub>d</sub> = ${Kd}. Error e = ${e}, integral ∫e = ${ie}, derivative ė = ${de}. Controller output?`, a: u, tol: { abs: 0.02 }, ex: `u = K<sub>p</sub>e + K<sub>i</sub>∫e + K<sub>d</sub>ė = ${fix(Kp * e, 3)} + ${fix(Ki * ie, 3)} + ${fix(Kd * de, 3)} = ${fix(u, 3)}` };
      }
      return quiz([
        ["Increasing K<sub>p</sub> usually…", "Speeds up response but adds overshoot", "Removes steady-state error completely", "Slows the system", "Has no effect"],
        ["The integral term mainly…", "Removes steady-state error", "Damps oscillation", "Reduces noise", "Speeds up sensors"],
        ["The derivative term mainly…", "Adds damping and reduces overshoot", "Removes steady-state error", "Increases noise immunity", "Sets the setpoint"],
        ["Integral windup happens when…", "The integral grows while the actuator is saturated", "K<sub>d</sub> is too small", "The sensor is too fast", "The setpoint is zero"],
        ["A practical fix for derivative noise is…", "Low-pass filter the derivative", "Raise K<sub>d</sub>", "Remove the sensor", "Use a bigger motor"],
        ["Feedforward control…", "Acts on the known setpoint or disturbance before error appears", "Uses only the error", "Is the same as integral action", "Needs no model"],
      ])();
    } },
    { id: "r-diffdrive", name: "Differential drive", desc: "v and ω from wheel speeds.", gen() {
      const vl = rf(-0.5, 1, 2), vr = rf(-0.5, 1, 2), b = pick([0.15, 0.2, 0.25, 0.3, 0.4]), k = pick(["v", "w", "R"]);
      if (k === "v") return { q: `Diff-drive robot: left wheel ${vl} m/s, right wheel ${vr} m/s, track width ${b} m. Forward speed?`, a: (vl + vr) / 2, unit: "m/s", tol: { abs: 0.003 }, ex: `v = (v<sub>R</sub> + v<sub>L</sub>)/2 = ${fix((vl + vr) / 2, 3)} m/s` };
      if (k === "w") return { q: `Diff-drive robot: left wheel ${vl} m/s, right wheel ${vr} m/s, track width ${b} m. Turn rate?`, a: (vr - vl) / b, unit: "rad/s", tol: { abs: 0.01 }, ex: `ω = (v<sub>R</sub> − v<sub>L</sub>)/b = ${fix((vr - vl) / b, 3)} rad/s (positive = anticlockwise)` };
      const R = rf(0.3, 3, 1), w = rf(0.2, 2, 1); return { q: `A diff-drive robot (track ${b} m) drives a circle of radius ${R} m at ${w} rad/s. Outer (right, turning left) wheel speed?`, a: w * (R + b / 2), unit: "m/s", ex: `v<sub>R</sub> = ω(R + b/2) = ${sig(w * (R + b / 2))} m/s` };
    } },
    { id: "r-odometry", name: "Odometry", desc: "Update pose from wheel distances.", gen() {
      const b = pick([0.2, 0.25, 0.3]), dl = rf(0.05, 0.5, 3), dr = rf(0.05, 0.5, 3), th0 = pick([0, 30, 45, 90]), c = pick(["x", "y", "th"]);
      const ds = (dl + dr) / 2, dth = (dr - dl) / b;
      const thm = rad(th0) + dth / 2, X = ds * Math.cos(thm), Y = ds * Math.sin(thm), TH = th0 + deg(dth);
      return { q: `Robot at (0, 0) facing ${th0}°. Track width ${b} m. Left wheel moves ${dl} m, right wheel ${dr} m. New ${c === "th" ? "heading θ (°)" : c}? (use the midpoint heading)`, a: c === "x" ? X : c === "y" ? Y : TH, unit: c === "th" ? "°" : "m", tol: { abs: c === "th" ? 0.3 : 0.003 }, ex: `Δs = ${fix(ds, 4)} m, Δθ = ${fix(deg(dth), 2)}°; x = Δs cos(θ + Δθ/2) = ${fix(X, 4)}, y = ${fix(Y, 4)}, θ = ${fix(TH, 2)}°` };
    } },
    { id: "r-motionprofile", name: "Trapezoidal motion profile", desc: "Accelerate, cruise, decelerate.", gen() {
      const vmax = rf(0.2, 2, 1), a = rf(0.5, 4, 1), D = rf(1, 10, 1);
      const ta = vmax / a, da = 0.5 * a * ta * ta;
      if (2 * da >= D) { const tri = 2 * Math.sqrt(D / a); return { q: `Move ${D} m with max speed ${vmax} m/s and acceleration ${a} m/s² (starting and ending at rest). Minimum move time?`, a: tri, unit: "s", ex: `It never reaches v<sub>max</sub> (triangular profile): t = 2√(D/a) = ${sig(tri)} s` }; }
      const t = 2 * ta + (D - 2 * da) / vmax;
      return { q: `Move ${D} m with max speed ${vmax} m/s and acceleration ${a} m/s² (starting and ending at rest). Total move time?`, a: t, unit: "s", ex: `Accel time ${sig(ta)} s covering ${sig(da)} m (same to stop); cruise ${sig(D - 2 * da)} m at ${vmax} m/s = ${sig((D - 2 * da) / vmax)} s. Total ${sig(t)} s.` };
    } },
    // ---------- prototyping ----------
    { id: "r-print", name: "3D printing choices", desc: "Materials, settings and processes.", gen: quiz([
      ["Which FDM material is easiest to print and good for quick prototypes?", "PLA", "Nylon", "Polycarbonate", "PEEK"],
      ["Which material is flexible (for tyres, grips)?", "TPU", "PLA", "ABS", "PETG"],
      ["Which material resists heat better than PLA and is common for robot parts?", "PETG or ABS", "Wax", "PVA", "Paper"],
      ["FDM parts are weakest…", "Between layers (along Z)", "Along the extrusion lines", "In compression", "In the infill"],
      ["Which process gives the finest detail for small parts?", "Resin (SLA/MSLA)", "FDM", "Laser cutting", "CNC routing"],
      ["SLS printing (nylon powder) needs no…", "Support structures", "Heat", "Powder", "Lasers"],
      ["Overhangs steeper than about ___ from vertical usually need support in FDM.", "45°", "5°", "80°", "0°"],
      ["Adding more perimeters (walls) usually…", "Increases strength more than extra infill", "Weakens the part", "Has no effect", "Only changes colour"],
      ["What does a brim help with?", "Bed adhesion and warping", "Overhangs", "Stringing", "Layer lines"],
      ["PVA filament is used as…", "Water-soluble support", "Structural parts", "Flexible tyres", "Conductive traces"],
    ]) },
    { id: "r-printtime", name: "Print time and cost", desc: "Estimate time, mass and material cost.", gen() {
      const V = ri(5, 200), infill = pick([0.15, 0.2, 0.3, 0.5]), shell = pick([0.3, 0.4]), dens = 1.24, k = pick(["mass", "cost", "time"]);
      const eff = shell + (1 - shell) * infill, m = V * eff * dens;
      if (k === "mass") return { q: `A ${V} cm³ PLA part (ρ = 1.24 g/cm³) prints with walls taking ${shell * 100}% of the volume and ${infill * 100}% infill in the rest. Approximate mass?`, a: m, unit: "g", ex: `Effective fill = ${shell} + ${1 - shell}×${infill} = ${fix(eff, 3)}; m = ${V} × ${fix(eff, 3)} × 1.24 = ${sig(m)} g` };
      const p = pick([18, 20, 25, 30]); if (k === "cost") return { q: `A part uses ${fix(m, 0)} g of filament costing £${p}/kg. Material cost (£)?`, a: +fix(m, 0) * p / 1000, unit: "£", tol: { abs: 0.02 }, ex: `${fix(m, 0)}/1000 × ${p} = £${fix(+fix(m, 0) * p / 1000, 2)}` };
      const rate = pick([8, 10, 12, 15]); return { q: `A printer extrudes about ${rate} mm³/s on average. How long to print ${fix(V * eff, 1)} cm³ of plastic?`, a: V * eff * 1000 / rate / 60, unit: "min", ex: `${fix(V * eff * 1000, 0)} mm³ / ${rate} = ${sig(V * eff * 1000 / rate)} s = ${sig(V * eff * 1000 / rate / 60)} min` };
    } },
    { id: "r-clearance", name: "Fits and clearances", desc: "Hole sizes for printed and laser-cut parts.", gen() {
      const k = pick(["hole", "press", "shaft"]);
      if (k === "hole") { const d = pick([3, 4, 5, 6, 8, 10]), c = pick([0.2, 0.3, 0.4]); return { q: `For an FDM print, design a sliding-fit hole for a ${d} mm pin with ${c} mm diametral clearance. Hole diameter?`, a: d + c, unit: "mm", tol: { abs: 0.01 }, ex: `${d} + ${c} = ${fix(d + c, 2)} mm. Printers usually make holes slightly small, so test a coupon first.` }; }
      if (k === "press") { const d = pick([3, 5, 8, 22]), i = pick([0.05, 0.1, 0.15]); return { q: `A ${d} mm bearing/pin needs a ${i} mm interference press fit. Hole diameter?`, a: d - i, unit: "mm", tol: { abs: 0.005 }, ex: `${d} − ${i} = ${fix(d - i, 3)} mm` }; }
      const kerf = pick([0.1, 0.15, 0.2, 0.3]), w = pick([3, 4, 6]); return { q: `A laser cutter has a ${kerf} mm kerf. To get a slot that is exactly ${w} mm wide, what width should you draw (cut on the line, centred)?`, a: w - kerf, unit: "mm", tol: { abs: 0.005 }, ex: `The beam removes kerf/2 each side, so draw ${w} − ${kerf} = ${fix(w - kerf, 3)} mm.` };
    } },
    { id: "r-filament", name: "Filament length", desc: "Mass ⇄ length for 1.75 / 2.85 mm filament.", gen() {
      const d = pick([1.75, 2.85]), rho = pick([[1.24, "PLA"], [1.04, "ABS"], [1.27, "PETG"]]), A = Math.PI * d * d / 4;
      if (Math.random() < 0.5) { const m = ri(10, 1000); return { q: `How many metres of ${d} mm ${rho[1]} (ρ = ${rho[0]} g/cm³) is ${m} g?`, a: m / rho[0] / (A / 100) / 100, unit: "m", ex: `Area = ${sig(A)} mm² = ${sig(A / 100)} cm²; volume = ${sig(m / rho[0])} cm³; length = ${sig(m / rho[0] / (A / 100) / 100)} m` }; }
      const L = ri(1, 300); return { q: `Mass of ${L} m of ${d} mm ${rho[1]} (ρ = ${rho[0]} g/cm³)?`, a: L * 100 * A / 100 * rho[0], unit: "g", ex: `V = ${L * 100} cm × ${sig(A / 100)} cm² = ${sig(L * A)} cm³; m = ${sig(L * A * rho[0])} g` };
    } },
    { id: "r-lasercut", name: "Laser cutting", desc: "Cut time and materials.", gen() {
      if (Math.random() < 0.5) { const L = ri(200, 5000), v = pick([5, 10, 15, 20, 30]); return { q: `A design has ${L} mm of cut path. The cutter moves at ${v} mm/s while cutting. Cut time?`, a: L / v / 60, unit: "min", ex: `${L}/${v} = ${sig(L / v)} s = ${sig(L / v / 60)} min (plus travel moves)` }; }
      return quiz([
        ["Which material must never be laser cut (releases chlorine gas)?", "PVC", "Acrylic", "Plywood", "MDF"],
        ["Which material gives polished edges when laser cut?", "Cast acrylic", "PVC", "Polycarbonate", "Fibreglass"],
        ["Finger joints and tab-and-slot designs are popular because…", "Flat parts lock together into 3D shapes", "They need no design", "They avoid kerf", "They are waterproof"],
        ["Raster engraving differs from vector cutting because it…", "Scans back and forth to mark an area", "Cuts right through", "Uses a drill", "Only works on metal"],
      ])();
    } },
    { id: "r-protoquiz", name: "Prototyping process", desc: "Iteration, DFM and electronics prototyping.", gen: quiz([
      ["The main point of a rapid prototype is to…", "Learn fast and test an idea cheaply", "Be the final product", "Look perfect", "Avoid testing"],
      ["A breadboard is best for…", "Quick, solderless circuit testing", "Final products", "High-current motor drives", "RF circuits"],
      ["DFM stands for…", "Design for manufacture", "Digital fabrication method", "Direct force measurement", "Drawing file management"],
      ["Which is the cheapest way to test a mechanism's motion before printing?", "Cardboard / CAD motion study", "Injection moulding", "CNC aluminium", "Ordering PCBs"],
      ["Why add a flyback diode across a DC motor or relay coil?", "To clamp the voltage spike when it switches off", "To make it spin faster", "To reverse it", "To measure current"],
      ["A common shared ground between a microcontroller and motor driver is needed so that…", "Logic signals have the same reference", "Motors run backwards", "Batteries last longer", "PWM frequency doubles"],
      ["Threaded heat-set inserts in 3D prints…", "Give durable metal threads in plastic", "Replace all screws", "Are for glue", "Melt the part"],
      ["A 'looks-like' prototype differs from a 'works-like' prototype because it…", "Shows appearance, not function", "Is fully functional", "Is cheaper to run", "Has electronics"],
    ]) },

    // ---------- Modern Robotics (Lynch & Park) trainers ----------
    { id: "r-timescale", name: "Time scaling", desc: "Cubic and trapezoidal s(t) (MR ch.9).", gen() {
      const T = rf(1, 6, 1), k = pick(["s", "vmax", "amax", "dist"]);
      if (k === "s") { const t = rf(0.1, T - 0.1, 2), s = 3 * (t / T) ** 2 - 2 * (t / T) ** 3; return { q: `Cubic time scaling s(t) = 3(t/T)² − 2(t/T)³ with T = ${T} s. s at t = ${t} s?`, a: s, tol: { abs: 0.003 }, ex: `t/T = ${fix(t / T, 4)}; s = ${fix(s, 4)}` }; }
      if (k === "vmax") return { q: `Cubic time scaling over T = ${T} s (rest to rest). Peak ṡ?`, a: 1.5 / T, unit: "1/s", ex: `ṡ<sub>max</sub> = 3/(2T) = ${sig(1.5 / T)} at t = T/2` };
      if (k === "amax") return { q: `Cubic time scaling over T = ${T} s. Peak |s̈| (at the start and end)?`, a: 6 / (T * T), unit: "1/s²", ex: `s̈ = 6/T² − 12t/T³; |s̈|<sub>max</sub> = 6/T² = ${sig(6 / (T * T))}` };
      const D = rf(0.2, 2, 2); return { q: `A straight-line move of ${D} m uses cubic time scaling over ${T} s. Peak Cartesian speed?`, a: D * 1.5 / T, unit: "m/s", ex: `v<sub>max</sub> = D × 3/(2T) = ${sig(D * 1.5 / T)} m/s` };
    } },
    { id: "r-manip", name: "Manipulability", desc: "√det(JJᵀ) for a 2R arm (MR ch.5).", gen() {
      const L1 = rf(0.3, 1, 2), L2 = rf(0.2, 0.8, 2), t2 = ri(-170, 170);
      if (Math.random() < 0.6) return { q: `For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = ${L1} m, L2 = ${L2} m, θ2 = ${t2}°. w?`, a: L1 * L2 * Math.abs(Math.sin(rad(t2))), tol: { abs: 0.002 }, ex: `w = ${L1}×${L2}×|sin ${t2}°| = ${fix(L1 * L2 * Math.abs(Math.sin(rad(t2))), 4)}. Maximum at θ2 = ±90°, zero at 0° or 180°.` };
      return quiz([
        ["A manipulability ellipsoid that is nearly a circle means…", "The arm moves equally easily in all directions", "The arm is at a singularity", "The arm is unpowered", "Joint limits are hit"],
        ["A flat (degenerate) manipulability ellipsoid means…", "The arm is near a singularity", "Perfect isotropy", "Maximum payload in all directions", "The Jacobian is the identity"],
        ["The force ellipsoid is long in directions where the velocity ellipsoid is…", "Short", "Also long", "Circular", "Undefined"],
        ["For a 2R arm, manipulability is maximised when θ2 =", "±90°", "0°", "180°", "45°"],
      ])();
    } },
    { id: "r-holonomic", name: "Wheeled robot types", desc: "Holonomic vs nonholonomic (MR ch.13).", gen: quiz([
      ["Which robot can move sideways instantly?", "Mecanum-wheel (omnidirectional) robot", "Differential drive", "Car-like robot", "Unicycle"],
      ["A differential-drive robot is…", "Nonholonomic: it can't slide sideways", "Holonomic", "Unable to turn on the spot", "A legged robot"],
      ["Can a car-like robot reach any position and heading in an open plane?", "Yes, by manoeuvring (like parallel parking)", "No, never", "Only forwards", "Only with omni wheels"],
      ["How many independent velocities does an omnidirectional planar chassis have?", "3 (ẋ, ẏ, φ̇)", "2", "1", "6"],
      ["Mecanum wheel rollers are mounted at…", "45° to the wheel axis", "90° to the wheel axis", "0°", "Random angles"],
      ["A nonholonomic constraint restricts…", "Velocities, not reachable positions", "Positions directly", "Mass", "Battery life"],
      ["A unicycle model has inputs…", "Forward speed and turning rate", "Three wheel speeds", "Joint torques", "Steering angle only"],
    ]) },
    { id: "r-friccone", name: "Friction cones and grasping", desc: "Half-angle tan⁻¹μ, force closure (MR ch.12).", gen() {
      const mu = rf(0.1, 1.2, 2), k = pick(["ang", "ok", "mu"]);
      if (k === "ang") return { q: `A contact has friction coefficient μ = ${mu}. Friction cone half-angle?`, a: deg(Math.atan(mu)), unit: "°", ex: `α = tan⁻¹μ = ${sig(deg(Math.atan(mu)))}°` };
      if (k === "mu") { const a = ri(5, 45); return { q: `A two-finger grasp needs a friction cone half-angle of at least ${a}° to force-close. Minimum μ?`, a: Math.tan(rad(a)), tol: { abs: 0.005 }, ex: `μ = tan ${a}° = ${fix(Math.tan(rad(a)), 3)}` }; }
      const a = ri(5, 50), ok = deg(Math.atan(mu)) >= a;
      return { q: `Two fingers squeeze an object. The line between the contacts makes ${a}° with each contact normal. With μ = ${mu}, can the grasp hold by friction (force closure)?`, choices: ["Yes", "No"], a: ok ? "Yes" : "No", keepOrder: true, ex: `Cone half-angle = ${fix(deg(Math.atan(mu)), 1)}°. Force closure needs the contact line inside both cones: ${ok ? "it is" : "it isn't"}.` };
    } },
  ]);
})();

// CAD trainers.
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  ER.addTrainers("cad", [
    { id: "k-modeltype", name: "Modelling approaches", desc: "Parametric, direct, surface, mesh.", gen: quiz([
      ["Which approach stores a feature history driven by dimensions?", "Parametric (history-based)", "Direct modelling", "Mesh modelling", "Raster drawing"],
      ["Which approach pushes and pulls faces with no history tree?", "Direct modelling", "Parametric", "Generative design", "2D drafting"],
      ["Which representation is made of triangles only?", "Mesh (e.g. STL)", "B-rep solid", "NURBS surface", "Sketch"],
      ["Car body panels and consumer products with flowing shapes are usually built with…", "Surface (NURBS) modelling", "Mesh modelling", "2D drafting only", "Spreadsheets"],
      ["A B-rep solid model describes a part by…", "Its bounding faces, edges and vertices", "Pixels", "Triangles only", "Point clouds"],
      ["Generative design means…", "Software proposes shapes from loads, constraints and goals", "Drawing freehand", "Scanning an object", "Copying a part"],
      ["The main advantage of parametric modelling is…", "Changing a dimension updates the whole model predictably", "No planning needed", "Smallest file size", "It works without sketches"],
    ]) },
    { id: "k-units", name: "Units and precision", desc: "mm, inches and model units.", gen() {
      const k = pick(["in2mm", "mm2in", "scale"]);
      if (k === "in2mm") { const x = pick([0.125, 0.25, 0.375, 0.5, 0.75, 1, 1.5, 2.5, 3.25]); return { q: `A drawing gives ${x} in. In millimetres?`, a: x * 25.4, unit: "mm", ex: `${x} × 25.4 = ${sig(x * 25.4, 4)} mm` }; }
      if (k === "mm2in") { const x = pick([3, 5, 6, 8, 10, 12, 20, 50, 100]); return { q: `Convert ${x} mm to inches.`, a: x / 25.4, unit: "in", tol: { abs: 0.002 }, ex: `${x}/25.4 = ${fix(x / 25.4, 4)} in` }; }
      const s = pick([10, 25.4, 1000]), v = ri(2, 120); return { q: `A part modelled in the wrong units comes out ${s === 25.4 ? "25.4" : s} times too big. A hole that should be ${v} mm measures how much in the bad model?`, a: v * s, unit: "mm", ex: `${v} × ${s} = ${sig(v * s)} mm. Always check document units before you start (mm vs inches vs metres).` };
    } },
    { id: "k-sketchdof", name: "Sketch degrees of freedom", desc: "Count DoF left in a 2D sketch.", gen() {
      const ents = [["line", 4], ["circle", 3], ["point", 2], ["arc", 5]];
      const items = Array.from({ length: ri(1, 3) }, () => pick(ents));
      const cons = [["horizontal", 1], ["vertical", 1], ["length dimension", 1], ["radius dimension", 1], ["coincident (point on point)", 2], ["fix/anchor a point", 2], ["tangent", 1], ["equal", 1]];
      const used = Array.from({ length: ri(1, 4) }, () => pick(cons));
      const dof = items.reduce((a, b) => a + b[1], 0) - used.reduce((a, b) => a + b[1], 0);
      if (dof < 0) return this.gen();
      return { q: `A 2D sketch has: ${items.map(i => "a " + i[0]).join(", ")}. Constraints added: ${used.map(c => c[0]).join(", ")}. Assuming every constraint removes its usual DoF and none conflict, how many DoF remain?`, a: dof, tol: { abs: 0 }, ex: `Entity DoF: line 4, circle 3, point 2, arc 5 → ${items.reduce((a, b) => a + b[1], 0)}. Removed: ${used.map(c => c[1]).join(" + ")} = ${used.reduce((a, b) => a + b[1], 0)}. Left: ${dof}. A fully defined sketch has 0.` };
    } },
    { id: "k-constraint", name: "Pick the constraint", desc: "Which relation captures the intent?", gen: quiz([
      ["Keep two lines at 90° to each other:", "Perpendicular", "Parallel", "Coincident", "Tangent"],
      ["Make two holes always the same size:", "Equal", "Concentric", "Collinear", "Fix"],
      ["Keep a line smoothly joined to an arc:", "Tangent", "Perpendicular", "Midpoint", "Horizontal"],
      ["Centre two circles on the same point:", "Concentric", "Equal", "Tangent", "Symmetric"],
      ["Mirror two features about a centreline:", "Symmetric", "Parallel", "Collinear", "Coradial"],
      ["Put a point exactly in the middle of a line:", "Midpoint", "Coincident", "Fix", "Equal"],
      ["Lock a sketch entity in place:", "Fix (anchor)", "Horizontal", "Tangent", "Equal"],
      ["Keep two edges on the same infinite line:", "Collinear", "Parallel", "Equal", "Concentric"],
      ["A black (SOLIDWORKS) sketch means…", "Fully defined", "Under defined", "Over defined", "Broken"],
      ["A blue (SOLIDWORKS) sketch means…", "Under defined", "Fully defined", "Over defined", "Construction geometry"],
      ["Red/yellow sketch geometry usually means…", "Over defined or conflicting", "Fully defined", "Construction", "Hidden"],
    ]) },
    { id: "k-circlegeom", name: "Sketch geometry maths", desc: "Bolt circles, polygons and chords.", gen() {
      const k = pick(["pcd", "hex", "chord"]);
      if (k === "pcd") { const D = rs(40, 200, 10), n = pick([3, 4, 5, 6, 8]), c = pick(["x", "y"]); const i = ri(1, n - 1); const a = 360 / n * i; const v = c === "x" ? D / 2 * Math.cos(rad(a)) : D / 2 * Math.sin(rad(a)); return { q: `${n} holes are equally spaced on a ${D} mm pitch circle centred at the origin; hole 1 is at 0°. ${c}-coordinate of hole ${i + 1} (anticlockwise)?`, a: v, unit: "mm", tol: { abs: 0.02 }, ex: `Angle = ${fix(a, 2)}°; ${c} = r ${c === "x" ? "cos" : "sin"}θ = ${fix(v, 3)} mm` }; }
      if (k === "hex") { const af = pick([8, 10, 13, 17, 19, 24]); return { q: `A hexagon is ${af} mm across the flats. Distance across the corners?`, a: af / Math.cos(rad(30)), unit: "mm", ex: `Across corners = AF / cos 30° = ${fix(af / Math.cos(rad(30)), 3)} mm (used for the bolt head polygon in the NJIT hex bolt chapter)` }; }
      const R = rs(20, 100, 5), th = pick([30, 45, 60, 90, 120]); return { q: `Chord length of an arc of radius ${R} mm subtending ${th}°?`, a: 2 * R * Math.sin(rad(th / 2)), unit: "mm", ex: `c = 2R sin(θ/2) = ${fix(2 * R * Math.sin(rad(th / 2)), 3)} mm` };
    } },
    { id: "k-extrude", name: "Extrude volume", desc: "Area × depth, minus cuts.", gen() {
      const L = rs(20, 150, 5), W = rs(10, 100, 5), H = rs(5, 50, 5), n = ri(0, 4), d = pick([4, 5, 6, 8, 10]);
      const V = L * W * H - n * Math.PI * d * d / 4 * H;
      return { q: `A ${L} × ${W} mm rectangle is extruded ${H} mm${n ? `, then ${n} through-hole${n > 1 ? "s" : ""} of Ø${d} mm ${n > 1 ? "are" : "is"} cut` : ""}. Volume?`, a: V / 1000, unit: "cm³", ex: `Block ${L * W * H} mm³${n ? ` − ${n} × π×${d}²/4×${H} = ${sig(n * Math.PI * d * d / 4 * H)} mm³` : ""} → ${sig(V)} mm³ = ${sig(V / 1000)} cm³` };
    } },
    { id: "k-revolve", name: "Revolve volume", desc: "Pappus and stepped shafts.", gen() {
      if (Math.random() < 0.5) {
        const steps = Array.from({ length: ri(2, 4) }, () => [rs(10, 60, 2), rs(10, 80, 5)]);
        const V = steps.reduce((s, [d, l]) => s + Math.PI * d * d / 4 * l, 0);
        return { q: `A stepped shaft is revolved from a profile with sections (diameter × length): ${steps.map(([d, l]) => `Ø${d} × ${l}`).join(", ")} mm. Volume?`, a: V / 1000, unit: "cm³", ex: `Σ πd²L/4 = ${sig(V)} mm³ = ${sig(V / 1000)} cm³` };
      }
      const a = rs(5, 30, 1), R = rs(a + 10, 120, 5); const V = 2 * Math.PI * R * Math.PI * a * a;
      return { q: `A circle of radius ${a} mm, whose centre is ${R} mm from the axis, is revolved 360° to make a torus (O-ring). Volume? (Pappus: V = 2πR × area)`, a: V / 1000, unit: "cm³", ex: `V = 2π×${R} × π×${a}² = ${sig(V)} mm³` };
    } },
    { id: "k-shell", name: "Shell", desc: "Wall thickness and remaining volume.", gen() {
      const L = rs(40, 200, 10), W = rs(30, 150, 10), H = rs(20, 80, 5), t = pick([1.5, 2, 2.5, 3]), open = Math.random() < 0.6;
      const inner = (L - 2 * t) * (W - 2 * t) * (H - (open ? t : 2 * t));
      return { q: `A ${L} × ${W} × ${H} mm block is shelled to ${t} mm walls${open ? " with the top face removed (open box)" : " with no face removed (hollow)"}. Volume of material left?`, a: (L * W * H - inner) / 1000, unit: "cm³", ex: `Cavity = ${L - 2 * t} × ${W - 2 * t} × ${H - (open ? t : 2 * t)} = ${sig(inner)} mm³; material = ${sig(L * W * H - inner)} mm³` };
    } },
    { id: "k-pattern", name: "Patterns", desc: "Instance counts and spacing.", gen() {
      const k = pick(["lin", "circ", "grid"]);
      if (k === "lin") { const n = ri(3, 12), s = rs(5, 40, 5); return { q: `A linear pattern has ${n} instances at ${s} mm spacing. Distance from the first to the last instance?`, a: (n - 1) * s, unit: "mm", tol: { abs: 0 }, ex: `(n − 1) × spacing = ${n - 1} × ${s} = ${(n - 1) * s} mm` }; }
      if (k === "circ") { const n = pick([3, 4, 5, 6, 8, 10, 12]); return { q: `A circular pattern spreads ${n} equal instances over 360°. Angle between neighbours?`, a: 360 / n, unit: "°", ex: `360/${n} = ${sig(360 / n)}°` }; }
      const a = ri(2, 6), b = ri(2, 6), skip = ri(0, 2); return { q: `A ${a} × ${b} grid pattern of holes, with ${skip} instance${skip === 1 ? "" : "s"} skipped. How many holes?`, a: a * b - skip, tol: { abs: 0 }, ex: `${a} × ${b} − ${skip} = ${a * b - skip}` };
    } },
    { id: "k-featurepick", name: "Pick the feature", desc: "Which feature builds this shape?", gen: quiz([
      ["A spring or thread-like coil:", "Helix + sweep", "Extrude", "Shell", "Chamfer"],
      ["A shaft, pulley or bottle body:", "Revolve", "Loft", "Rib", "Draft"],
      ["A smooth transition between a square and a circle on different planes:", "Loft", "Revolve", "Extrude", "Fillet"],
      ["A bent tube following a path:", "Sweep", "Revolve", "Shell", "Pattern"],
      ["A hollow enclosure with constant wall thickness:", "Shell", "Extrude cut", "Loft", "Mirror"],
      ["A thin stiffening web inside a housing:", "Rib", "Chamfer", "Revolve", "Dome"],
      ["Round off a sharp edge:", "Fillet", "Chamfer", "Draft", "Shell"],
      ["Angle a sharp edge at 45°:", "Chamfer", "Fillet", "Loft", "Rib"],
      ["Tapered faces so a moulded part releases:", "Draft", "Shell", "Fillet", "Mirror"],
      ["A standard counterbored or tapped hole:", "Hole Wizard", "Revolve cut", "Loft cut", "Sweep"],
    ]) },
    { id: "k-draft", name: "Draft angles", desc: "Taper offset for moulded parts.", gen() {
      const h = rs(10, 100, 5), a = pick([0.5, 1, 1.5, 2, 3, 5]);
      if (Math.random() < 0.6) return { q: `A ${h} mm tall wall has ${a}° of draft. How much does the face move in (offset) from bottom to top?`, a: h * Math.tan(rad(a)), unit: "mm", tol: { abs: 0.01 }, ex: `offset = h tan θ = ${h} × tan ${a}° = ${fix(h * Math.tan(rad(a)), 3)} mm` };
      const w = rs(20, 100, 5); return { q: `A ${w} mm wide boss, ${h} mm tall, has ${a}° draft on both sides. Width at the top?`, a: w - 2 * h * Math.tan(rad(a)), unit: "mm", tol: { abs: 0.02 }, ex: `${w} − 2 × ${h} tan ${a}° = ${fix(w - 2 * h * Math.tan(rad(a)), 3)} mm` };
    } },
    { id: "k-equation", name: "Equations and global variables", desc: "Drive dimensions from parameters.", gen() {
      const L = rs(50, 300, 10), k = pick(["half", "holes", "wall"]);
      if (k === "half") return { q: `Equations: "Width" = "Length"/2 + 10. Length = ${L} mm. Width?`, a: L / 2 + 10, unit: "mm", tol: { abs: 0 }, ex: `${L}/2 + 10 = ${L / 2 + 10} mm` };
      if (k === "holes") { const s = pick([20, 25, 30, 40]); return { q: `Equation: "Holes" = int(("Length" − 20)/${s}) + 1. Length = ${L} mm. Number of holes?`, a: Math.floor((L - 20) / s) + 1, tol: { abs: 0 }, ex: `int(${L - 20}/${s}) + 1 = ${Math.floor((L - 20) / s) + 1}` }; }
      const t = pick([2, 3, 4]); return { q: `Global variable T = ${t}. Equations: outer = ${L}, inner = outer − 2*T. Inner size?`, a: L - 2 * t, unit: "mm", tol: { abs: 0 }, ex: `${L} − 2×${t} = ${L - 2 * t} mm. Change T once and every linked dimension updates.` };
    } },
    { id: "k-mass", name: "Mass properties", desc: "Volume × density, material choice.", gen() {
      const m = pick([["aluminium 6061", 2.70], ["steel", 7.85], ["ABS", 1.04], ["PLA", 1.24], ["brass", 8.5], ["titanium", 4.43]]), V = rf(5, 500, 1);
      if (Math.random() < 0.6) return { q: `A ${V} cm³ part is made of ${m[0]} (ρ = ${m[1]} g/cm³). Mass?`, a: V * m[1], unit: "g", ex: `m = ρV = ${sig(V * m[1])} g` };
      const m2 = pick([["aluminium", 2.7], ["ABS", 1.04]]); return { q: `A steel part (7.85 g/cm³) weighs ${fix(V * 7.85, 0)} g. What would it weigh in ${m2[0]} (${m2[1]} g/cm³)?`, a: +fix(V * 7.85, 0) / 7.85 * m2[1], unit: "g", ex: `Same volume: ${fix(V * 7.85, 0)} × ${m2[1]}/7.85 = ${sig(+fix(V * 7.85, 0) / 7.85 * m2[1])} g. Assign the right material or mass properties are wrong.` };
    } },
    { id: "k-intentquiz", name: "Design intent", desc: "Robust modelling choices.", gen: quiz([
      ["To keep a hole centred on a plate whatever its size, you should…", "Dimension or relate it to the plate's centre / midpoints", "Place it by eye", "Dimension it from one edge only", "Use a fixed relation"],
      ["Why sketch on the standard Front/Top/Right planes or reference planes rather than on model faces?", "Fewer broken references when faces change", "Faces are not allowed", "It renders faster", "It sets the material"],
      ["Which order is usually most robust?", "Main body, then cuts, then fillets and chamfers last", "Fillets first", "Cosmetic features first", "Holes before the body"],
      ["Mirror or pattern features instead of copying sketches because…", "Changes to the seed update every copy", "It is the only way", "It reduces mass", "It avoids drawings"],
      ["NJIT principle 1 is…", "Design intent over geometry creation", "Speed over accuracy", "Surfaces over solids", "Rendering over drawings"],
      ["NJIT principle 2 is…", "Constraint discipline over sketching speed", "Fewer features over more", "Imperial over metric", "Assemblies over parts"],
      ["NJIT principle 3 is…", "System-level thinking over isolated parts", "Parts over assemblies", "Drafting over modelling", "Mesh over B-rep"],
      ["A 'flexing' test of a model means…", "Changing key dimensions to see it rebuild correctly", "Bending the 3D print", "Running FEA", "Exporting to STL"],
    ]) },
    { id: "k-matedof", name: "Assembly DoF and mates", desc: "Freedoms removed by mates.", gen() {
      const mates = [["coincident (face to face)", 3], ["concentric (cylinder to cylinder)", 4], ["distance (face to face)", 3], ["parallel (faces)", 2], ["coincident (point to point)", 3], ["tangent (face to cylinder)", 1]];
      const used = Array.from({ length: ri(1, 2) }, () => pick(mates));
      const left = 6 - used.reduce((a, b) => a + b[1], 0);
      if (left < 0) return this.gen();
      return { q: `A floating part (6 DoF) gets these mates: ${used.map(m => m[0]).join(" and ")}. Assuming they are independent, how many DoF remain?`, a: left, tol: { abs: 0 }, ex: `Removes ${used.map(m => m[0].split(" ")[0] + " " + m[1]).join(", ")} → 6 − ${6 - left} = ${left}. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want.` };
    } },
    { id: "k-matepick", name: "Pick the mate", desc: "Mates for real mechanisms.", gen: quiz([
      ["A pin in a hole that should still spin:", "Concentric + coincident", "Fix", "Lock", "Parallel only"],
      ["Two gears that must turn together at their ratio:", "Gear mate", "Coincident", "Lock", "Width"],
      ["A part centred in a slot:", "Width mate", "Tangent", "Fix", "Angle"],
      ["A door limited to open 0–110°:", "Angle (limit) mate", "Lock", "Concentric only", "Coincident only"],
      ["A rack driven by a pinion:", "Rack and pinion mate", "Gear mate", "Lock", "Parallel"],
      ["A follower riding on a cam:", "Cam mate", "Lock", "Width", "Symmetric"],
      ["Two parts welded together in the assembly:", "Lock", "Concentric", "Tangent", "Gear"],
      ["The first part inserted in an assembly is usually…", "Fixed", "Floating", "Exploded", "Suppressed"],
    ]) },
    { id: "k-stackup", name: "Tolerance stack-up", desc: "Worst-case and RSS.", gen() {
      const n = ri(3, 5), parts = Array.from({ length: n }, () => [rs(5, 60, 5), pick([0.05, 0.1, 0.15, 0.2])]);
      const tot = parts.reduce((s, p) => s + p[0], 0), wc = parts.reduce((s, p) => s + p[1], 0), rss = Math.sqrt(parts.reduce((s, p) => s + p[1] ** 2, 0));
      const k = pick(["wc", "rss", "max"]);
      const list = parts.map(p => `${p[0]} ±${p[1]}`).join(", ");
      if (k === "wc") return { q: `Parts stacked end to end: ${list} mm. Worst-case tolerance on the total length (±)?`, a: wc, unit: "mm", tol: { abs: 0.001 }, ex: `Add the tolerances: ±${fix(wc, 3)} mm` };
      if (k === "rss") return { q: `Parts stacked end to end: ${list} mm. Statistical (RSS) tolerance on the total (±)?`, a: rss, unit: "mm", tol: { abs: 0.002 }, ex: `√(Σt²) = ±${fix(rss, 3)} mm. Smaller than worst case (±${fix(wc, 3)}).` };
      return { q: `Parts stacked end to end: ${list} mm. Maximum possible total length?`, a: tot + wc, unit: "mm", tol: { abs: 0.001 }, ex: `${tot} + ${fix(wc, 3)} = ${fix(tot + wc, 3)} mm` };
    } },
    { id: "k-interference", name: "Clearance or interference", desc: "Hole and shaft limits.", gen() {
      const d = pick([10, 12, 16, 20, 25, 30]), h = [0, rf(0.01, 0.05, 3)], s = [rf(-0.06, 0.03, 3), 0]; s[1] = +(s[0] + rf(0.005, 0.02, 3)).toFixed(3);
      const maxC = h[1] - s[0], minC = h[0] - s[1];
      const kind = minC >= 0 ? "Clearance" : maxC <= 0 ? "Interference" : "Transition";
      if (Math.random() < 0.5) return { q: `Hole Ø${d} +${h[1]}/0, shaft Ø${d} ${s[1] >= 0 ? "+" : ""}${s[1]}/${s[0] >= 0 ? "+" : ""}${s[0]} mm. What type of fit?`, choices: ["Clearance", "Transition", "Interference"], a: kind, keepOrder: true, ex: `Max clearance = ${fix(maxC, 3)} mm, min clearance = ${fix(minC, 3)} mm (negative = interference).` };
      return { q: `Hole Ø${d} +${h[1]}/0, shaft Ø${d} ${s[1] >= 0 ? "+" : ""}${s[1]}/${s[0] >= 0 ? "+" : ""}${s[0]} mm. Maximum clearance?`, a: maxC, unit: "mm", tol: { abs: 0.0005 }, ex: `Largest hole − smallest shaft = ${d + h[1]} − ${fix(d + s[0], 3)} = ${fix(maxC, 3)} mm` };
    } },
    { id: "k-projection", name: "Orthographic projection", desc: "First vs third angle, view placement.", gen: quiz([
      ["In third-angle projection the top (plan) view sits…", "Above the front view", "Below the front view", "To the left", "Anywhere"],
      ["In first-angle projection the top (plan) view sits…", "Below the front view", "Above the front view", "To the right", "Behind"],
      ["Which projection is standard in the USA?", "Third angle", "First angle", "Isometric", "Oblique"],
      ["Which projection is standard in most of Europe and ISO drawings?", "First angle", "Third angle", "Perspective", "Cabinet"],
      ["In third angle, the right-side view goes…", "To the right of the front view", "To the left of the front view", "Above", "Below"],
      ["Isometric axes are drawn at…", "30° to the horizontal", "45°", "60°", "90°"],
      ["A section view shows…", "The inside of a part as if cut, with hatching", "Only hidden lines", "A 3D render", "The BOM"],
      ["An auxiliary view is used to…", "Show the true shape of an inclined face", "List parts", "Add colour", "Show threads"],
    ]) },
    { id: "k-scale", name: "Drawing scales", desc: "Scaled and real sizes.", gen() {
      const sc = pick([[1, 2], [1, 5], [1, 10], [2, 1], [5, 1], [1, 20], [1, 50]]), real = rs(10, 2000, 10);
      if (Math.random() < 0.5) return { q: `At a scale of ${sc[0]}:${sc[1]}, how long is a ${real} mm feature on paper?`, a: real * sc[0] / sc[1], unit: "mm", ex: `${real} × ${sc[0]}/${sc[1]} = ${sig(real * sc[0] / sc[1])} mm` };
      const p = rf(5, 200, 1); return { q: `On a ${sc[0]}:${sc[1]} drawing a line measures ${p} mm. Real length?`, a: p * sc[1] / sc[0], unit: "mm", ex: `${p} × ${sc[1]}/${sc[0]} = ${sig(p * sc[1] / sc[0])} mm. Dimensions always show real size, never scaled size.` };
    } },
    { id: "k-linetype", name: "Line types", desc: "What each line on a drawing means.", gen: quiz([
      ["Thick continuous line:", "Visible outline", "Hidden edge", "Centre line", "Cutting plane"],
      ["Thin dashed line:", "Hidden edge", "Visible edge", "Centre line", "Dimension"],
      ["Thin chain line (long dash, short dash):", "Centre line / axis of symmetry", "Hidden edge", "Outline", "Hatching"],
      ["Chain line thick at the ends and turns, with arrows:", "Cutting plane for a section", "Centre line", "Phantom line", "Break line"],
      ["Thin continuous lines at 45° filling an area:", "Section hatching", "Hidden detail", "Centre lines", "Threads"],
      ["Thin long-dash double-dot line:", "Phantom (alternate position / adjacent part)", "Hidden edge", "Outline", "Dimension"],
      ["Thin freehand / zig-zag line:", "Break line", "Centre line", "Outline", "Section plane"],
    ]) },
    { id: "k-drawquiz", name: "Drawing practice", desc: "Dimensioning, title blocks and BOMs.", gen: quiz([
      ["Each dimension should appear…", "Once, in the view that shows it most clearly", "In every view", "Only on the isometric", "Twice for safety"],
      ["Dimensions should be placed…", "Outside the part outline where possible", "On hidden lines", "Inside small holes", "On the title block"],
      ["Chain dimensioning (end to end) causes…", "Tolerances to accumulate", "Smaller tolerances", "No effect", "Lower cost"],
      ["Baseline (datum) dimensioning…", "Avoids tolerance build-up by measuring from one datum", "Increases build-up", "Is not allowed", "Only for circles"],
      ["Balloons on an assembly drawing link to…", "Item numbers in the bill of materials", "Section views", "Revision history", "Notes"],
      ["The title block typically contains…", "Part name, number, scale, material, projection, author, revision", "The 3D model", "Only the date", "The BOM only"],
      ["A centre mark is added to…", "Holes and arcs", "Straight edges", "Hatching", "Notes"],
      ["The NJIT drawings chapters import dimensions from…", "The 3D model (model items)", "A spreadsheet", "Photos", "The slicer"],
      ["A revision table records…", "Changes made to the drawing over time", "Part masses", "Supplier prices", "Mate types"],
    ]) },
    { id: "k-limits", name: "Limits from tolerances", desc: "Max and min sizes.", gen() {
      const d = rf(5, 120, 1), k = pick(["bi", "uni"]);
      if (k === "bi") { const t = pick([0.05, 0.1, 0.2, 0.5]); const mx = Math.random() < 0.5; return { q: `A dimension reads ${d} ±${t} mm. ${mx ? "Upper" : "Lower"} limit?`, a: mx ? d + t : d - t, unit: "mm", tol: { abs: 0.0005 }, ex: `${d} ${mx ? "+" : "−"} ${t} = ${fix(mx ? d + t : d - t, 3)} mm; tolerance band ${fix(2 * t, 3)} mm` }; }
      const up = pick([0.02, 0.05, 0.1]), lo = pick([0, -0.02, -0.05]); return { q: `A dimension reads ${d} +${up}/${lo} mm. Total tolerance (band width)?`, a: up - lo, unit: "mm", tol: { abs: 0.0005 }, ex: `${up} − (${lo}) = ${fix(up - lo, 3)} mm` };
    } },
    { id: "k-fit", name: "ISO fits", desc: "H7/g6, H7/p6 and friends.", gen: quiz([
      ["H7/g6 is a…", "Close running (clearance) fit", "Press fit", "Transition fit", "Loose fit for castings"],
      ["H7/p6 is a…", "Light press (interference) fit", "Sliding fit", "Running fit", "Loose fit"],
      ["H7/k6 is a…", "Transition fit", "Clearance fit", "Heavy press fit", "Free running fit"],
      ["H7/h6 is a…", "Sliding / locational clearance fit", "Press fit", "Shrink fit", "Loose running fit"],
      ["In the hole-basis system, the hole's lower deviation is…", "Zero (H)", "Always negative", "Always positive", "The shaft's"],
      ["A capital letter (H, G) in a fit refers to the…", "Hole", "Shaft", "Surface finish", "Material"],
      ["The number in H7 is the…", "IT tolerance grade (smaller = tighter)", "Hole diameter", "Number of holes", "Hardness"],
      ["A bearing outer race pressed into a housing usually needs…", "An interference or transition fit", "A loose clearance fit", "No tolerance", "A thread"],
    ]) },
    { id: "k-gdt", name: "GD&T symbols", desc: "Geometric tolerances and datums.", gen: quiz([
      ["⏥ / a parallelogram symbol in a feature control frame means…", "Flatness", "Parallelism", "Position", "Profile"],
      ["⌖ (crosshair in a circle) means…", "Position", "Concentricity", "Circularity", "Runout"],
      ["// (two slanted lines) means…", "Parallelism", "Flatness", "Angularity", "Symmetry"],
      ["⊥ means…", "Perpendicularity", "Parallelism", "Position", "Straightness"],
      ["○ (circle) means…", "Circularity (roundness)", "Position", "Cylindricity", "Concentricity"],
      ["↗ (single arrow) means…", "Circular runout", "Total runout", "Angularity", "Profile"],
      ["Ⓜ after a tolerance means…", "Maximum material condition", "Metric", "Mean size", "Machined"],
      ["Datums A, B and C in a frame are…", "Primary, secondary and tertiary references", "Three equal tolerances", "Surface finishes", "Materials"],
      ["Which GD&T controls need no datum?", "Form controls (flatness, straightness, circularity, cylindricity)", "Position", "Parallelism", "Runout"],
      ["Position tolerance zones for holes are usually…", "Cylindrical (Ø zone)", "Square", "Spherical", "Flat"],
    ]) },
    { id: "k-thread", name: "Threads and holes", desc: "Tap drills, clearance holes and callouts.", gen() {
      const t = pick([[3, 0.5], [4, 0.7], [5, 0.8], [6, 1], [8, 1.25], [10, 1.5], [12, 1.75], [16, 2]]), k = pick(["tap", "clear", "callout"]);
      if (k === "tap") return { q: `Tap drill size for an M${t[0]} × ${t[1]} coarse thread? (tap drill ≈ D − P)`, a: t[0] - t[1], unit: "mm", tol: { abs: 0.01 }, ex: `${t[0]} − ${t[1]} = ${fix(t[0] - t[1], 2)} mm` };
      if (k === "clear") { const c = { 3: 3.4, 4: 4.5, 5: 5.5, 6: 6.6, 8: 9, 10: 11, 12: 13.5, 16: 17.5 }[t[0]]; return { q: `Medium clearance hole for an M${t[0]} bolt (ISO 273)?`, choices: [c, t[0], +(t[0] - t[1]).toFixed(2), t[0] + 3].map(String), a: String(c), ex: `M${t[0]} medium clearance = Ø${c} mm. Hole Wizard picks this for you.` }; }
      return quiz([
        [`What does "M${t[0]} × ${t[1]}" mean?`, `Metric thread, ${t[0]} mm major diameter, ${t[1]} mm pitch`, `${t[0]} threads per mm`, `${t[0]} mm long bolt`, "A machine screw of grade " + t[0]],
        ["A cosmetic thread in CAD…", "Shows the thread on drawings without modelling the helix", "Is a real helical cut", "Makes the part stronger", "Is only for 3D printing"],
        ["'1/4-20 UNC' means…", "1/4 in diameter, 20 threads per inch, coarse", "20 mm long", "1/4 mm pitch", "20 starts"],
        ["A counterbore is used to…", "Sink a socket-head screw below the surface", "Make a tapered seat", "Tap a thread", "Remove burrs"],
        ["A countersink is used for…", "Flat (countersunk) head screws", "Socket head screws", "Nuts", "Dowels"],
      ])();
    } },
    { id: "k-format", name: "File formats", desc: "STEP, STL, DXF, IGES and native files.", gen: quiz([
      ["Best neutral format to send an exact 3D solid to another CAD system:", "STEP", "STL", "DXF", "JPG"],
      ["Format most slicers use for 3D printing:", "STL (or 3MF)", "DWG", "PDF", "IGES"],
      ["2D format for laser cutters and CNC profiles:", "DXF", "STL", "STEP", "OBJ"],
      ["Which format loses feature history and exact curves (triangles only)?", "STL", "STEP", "Native SLDPRT", "Parasolid"],
      ["Native SOLIDWORKS part, assembly and drawing files end in…", ".sldprt, .sldasm, .slddrw", ".dwg, .dxf, .pdf", ".step, .stp, .igs", ".stl, .obj, .3mf"],
      ["An older neutral format mainly for surfaces:", "IGES", "3MF", "PNG", "CSV"],
      ["Which keeps colour, materials and multiple bodies for printing better than STL?", "3MF", "DXF", "IGES", "TXT"],
      ["BIM models are exchanged in…", "IFC", "STL", "G-code", "SVG"],
      ["Printers actually run…", "G-code from the slicer", "STEP", "SLDPRT", "DXF"],
    ]) },
    { id: "k-fea", name: "Simulation (FEA) basics", desc: "Mesh, loads, fixtures and results.", gen() {
      if (Math.random() < 0.4) { const sy = pick([250, 275, 350, 505]), vm = ri(40, 400); return { q: `FEA shows a peak von Mises stress of ${vm} MPa in a part with yield strength ${sy} MPa. Factor of safety?`, a: sy / vm, tol: { abs: 0.01 }, ex: `FoS = ${sy}/${vm} = ${fix(sy / vm, 2)}${sy / vm < 1 ? " (yields!)" : ""}` }; }
      return quiz([
        ["In FEA, 'fixtures' are…", "Boundary conditions that hold the part", "Loads", "Mesh elements", "Materials"],
        ["Refining the mesh near a stress concentration…", "Improves accuracy there", "Always makes results worse", "Changes the material", "Removes the load"],
        ["A stress that keeps rising as you refine the mesh at a sharp corner is likely…", "A singularity (not real)", "The true failure stress", "A material error", "A display bug"],
        ["Von Mises stress is compared with…", "Yield strength (ductile materials)", "Density", "Young's modulus", "Thermal conductivity"],
        ["Linear static FEA assumes…", "Small deformations and linear elastic material", "Plasticity", "Large rotations", "Dynamic loads"],
        ["Before trusting FEA you should…", "Check it against a hand calculation", "Accept the colours", "Use the coarsest mesh", "Ignore units"],
      ])();
    } },
    { id: "k-printprep", name: "3D print preparation", desc: "STL export and slicing (NJIT ch.10).", gen() {
      if (Math.random() < 0.4) { const lh = pick([0.1, 0.15, 0.2, 0.28]), H = rs(10, 120, 5); return { q: `A ${H} mm tall part printed at ${lh} mm layer height. How many layers?`, a: Math.ceil(H / lh), tol: { abs: 1 }, ex: `${H}/${lh} = ${fix(H / lh, 1)} → ${Math.ceil(H / lh)} layers. Thinner layers = smoother but slower.` }; }
      return quiz([
        ["When exporting STL, a finer resolution (smaller deviation/angle) gives…", "Smoother curves but bigger files", "Smaller files and smoother curves", "No change", "Coloured parts"],
        ["The NJIT handbook slices models in…", "PrusaSlicer", "Visualize", "Excel", "AutoCAD"],
        ["Which orientation usually prints a flat part best?", "Largest flat face on the bed", "Standing on its thinnest edge", "At 45° with supports everywhere", "Upside down on curves"],
        ["Slicer 'infill' controls…", "The internal fill density and pattern", "The outer colour", "The nozzle temperature", "The STL resolution"],
        ["Why check the STL for errors (non-manifold edges) before slicing?", "Broken meshes slice badly or fail", "It changes the material", "It adds supports", "It sets units"],
        ["Units mismatch on STL import (part 25.4× too small) usually means…", "The file was exported in inches but read as mm", "The printer is broken", "Infill is wrong", "Supports are missing"],
      ])();
    } },
    { id: "k-fieldtool", name: "CAD across the fields", desc: "Which tool for which discipline?", gen: quiz([
      ["Mechanical part and assembly design:", "SOLIDWORKS / Inventor / Fusion / Creo", "Revit", "KiCad", "Civil 3D"],
      ["Building information modelling (BIM) of a building:", "Revit / ArchiCAD", "KiCad", "SOLIDWORKS", "PrusaSlicer"],
      ["Roads, terrain and site grading:", "Civil 3D", "KiCad", "Blender", "Eagle"],
      ["Schematics and PCB layout:", "KiCad / Altium / Eagle", "Revit", "Civil 3D", "SketchUp"],
      ["Aircraft and automotive surfaces at large OEMs:", "CATIA / NX", "KiCad", "Excel", "Revit"],
      ["Robot simulation with URDF models:", "ROS (Gazebo / RViz)", "Revit", "Civil 3D", "AutoCAD LT"],
      ["Wiring harnesses and electrical cabinets:", "Electrical CAD (e.g. AutoCAD Electrical, EPLAN)", "Civil 3D", "Blender", "PrusaSlicer"],
      ["Free, browser-based parametric CAD for students:", "Onshape", "Revit", "Altium", "CATIA"],
    ]) },

    // ---------- NJIT SOLIDWORKS handbook trainers ----------
    { id: "k-swui", name: "SOLIDWORKS interface", desc: "Where things live in SOLIDWORKS (NJIT ch.1).", gen: quiz([
      ["The ordered history of planes, sketches and features is shown in the…", "FeatureManager design tree", "CommandManager", "Task pane", "Status bar"],
      ["The context-sensitive toolbar with Features / Sketch / Evaluate tabs is the…", "CommandManager", "FeatureManager", "Heads-up view toolbar", "Design Library"],
      ["Zoom to fit, display style and section view live on the…", "Heads-up view toolbar", "Task pane", "FeatureManager", "Menu bar only"],
      ["Reusable parts, Toolbox and the view palette are found in the…", "Task pane", "CommandManager", "Graphics area", "Status bar"],
      ["Rotate the view with the mouse by…", "Holding the middle button and dragging", "Scrolling", "Right-clicking", "Double-clicking"],
      ["Pan the view with…", "Ctrl + middle mouse button", "Shift + scroll", "Alt + left click", "Tab"],
      ["The shortcut for the isometric view is…", "Ctrl + 7", "Ctrl + 1", "Space", "F5"],
      ["The three document templates when starting are…", "Part, Assembly, Drawing", "Sketch, Surface, Solid", "STL, STEP, DXF", "Model, Render, Print"],
      ["The rollback bar in the FeatureManager lets you…", "Temporarily suppress features below it to edit earlier steps", "Delete the part", "Change units", "Export STL"],
      ["The NJIT book uses which SOLIDWORKS version?", "2025", "2010", "2018", "2030"],
    ]) },
    { id: "k-swworkflow", name: "NJIT project workflows", desc: "Features and steps in chapters 8–27.", gen: quiz([
      ["In the spatial tube frame (ch. 8), which relation locks the profile centre onto the 3D path?", "Pierce", "Coincident", "Tangent", "Merge"],
      ["The helical compression spring (ch. 13) is made with…", "A helix curve and a sweep", "A revolve", "A shell", "A loft only"],
      ["The reinforced housing (ch. 12) teaches…", "Shell and rib", "Loft and sweep", "Knit and thicken", "Gear mates"],
      ["The surface cover (ch. 26) is turned into a solid by…", "Knit, then thicken", "Extrude", "Revolve", "Shell"],
      ["The Jansen mechanism (ch. 24) is used to teach…", "Motion studies with a rotary motor", "Sheet metal", "Weldments", "Rendering"],
      ["Designing new parts inside the assembly using existing geometry (ch. 21) is…", "Top-down (in-context) design", "Bottom-up design", "Direct editing", "Reverse engineering"],
      ["Standard fasteners in ch. 20 come from…", "SOLIDWORKS Toolbox and McMaster-Carr", "Hand-modelled threads", "Scanning", "STL libraries"],
      ["Product rendering (ch. 11) uses…", "SOLIDWORKS Visualize", "PrusaSlicer", "Simulation", "eDrawings only"],
      ["To stop a loft twisting (ch. 14) you should…", "Match the profile start points / connectors", "Add more fillets", "Use thicker walls", "Change units"],
      ["The luggage tag project (ch. 9) walks through…", "The full design process from problem to prototype", "Only rendering", "FEA", "Sheet metal"],
      ["Assembly drawings (ch. 22) add item balloons and…", "An automatic bill of materials", "A G-code file", "A mesh", "A loft"],
      ["In the roller support assembly (ch. 17), what gives correct mass properties?", "Assigning materials to the parts", "Adding fillets", "Exploded views", "Section views"],
    ]) },
  ]);
})();

// Statics & Mechanics trainers (chapters from Engineering Statics: Open and Interactive).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  const QINTRO = [
    ["Statics studies bodies that are…", "in equilibrium (not accelerating)", "moving at high speed", "deforming plastically", "rotating with constant angular acceleration", "Equilibrium means ΣF = 0 and ΣM = 0, so the acceleration is zero."],
    ["Newton's third law says that…", "action and reaction forces are equal, opposite and collinear", "F = ma", "a body stays at rest unless acted on", "forces always come in threes", "Every force between two bodies has an equal and opposite partner on the other body."],
    ["The SI unit of force is the…", "newton (kg·m/s²)", "pascal", "joule", "kilogram", "1 N accelerates 1 kg at 1 m/s²."],
    ["Which quantity is a scalar?", "mass", "force", "moment", "displacement", "Mass has magnitude only; the others have direction."],
    ["A 10 kg mass has a weight of about…", "98.1 N", "10 N", "9.81 N", "981 N", "W = mg = 10 × 9.81."],
    ["The principle of transmissibility says a force on a rigid body can be moved…", "along its line of action without changing its external effect", "anywhere on the body", "parallel to itself freely", "only to the centre of mass", "Sliding a force along its line of action keeps both ΣF and ΣM the same."],
    ["A particle in statics is a body whose…", "forces all pass through one point", "size is exactly zero", "mass is negligible", "shape is spherical", "Size doesn't matter; what matters is that forces are concurrent, so there are no moments."],
    ["Significant figures: 0.004 50 has how many?", "3", "2", "4", "5", "Leading zeros don't count; the trailing zero after 5 does."],
    ["A free-body diagram shows…", "one body isolated, with every external force on it", "all bodies and internal forces", "only the applied loads", "the deformed shape", "Isolate the body, then draw every force the surroundings put on it."],
    ["1 kip equals…", "1000 lb", "1000 N", "100 lb", "4.448 N", "A kip is a kilo-pound."],
  ];
  const QSUPPORT = [
    ["A pin (hinge) support in 2D provides…", "two force reactions, no moment", "one force reaction", "two forces and a moment", "a moment only", "A pin stops translation in x and y but lets the body rotate."],
    ["A roller support provides…", "one force, perpendicular to the surface", "two forces", "a force and a moment", "no reaction", "A roller only pushes normal to the surface it rolls on."],
    ["A fixed (built-in) support in 2D provides…", "two forces and a moment", "one force", "two forces only", "a moment only", "It stops translation and rotation, so 3 reactions."],
    ["A two-force member carries force…", "along the line joining its two pin points", "perpendicular to its axis", "at any angle", "only in bending", "Equilibrium of two forces needs them equal, opposite and collinear."],
    ["A 2D rigid body has how many independent equilibrium equations?", "3", "2", "6", "1", "ΣFx = 0, ΣFy = 0, ΣM = 0."],
    ["A 3D rigid body has how many independent equilibrium equations?", "6", "3", "4", "12", "Three force sums and three moment sums."],
    ["A structure with more unknown reactions than equilibrium equations is…", "statically indeterminate", "a mechanism", "unstable", "a two-force member", "Extra unknowns need deformation conditions to solve."],
    ["A cable or rope can only carry…", "tension along its length", "compression", "bending moments", "shear", "Cables go slack under compression."],
    ["Taking moments about a point where two unknown forces act…", "removes both from the moment equation", "doubles their effect", "is not allowed", "gives zero for every force", "Forces through the moment centre have no moment arm."],
    ["A frictionless surface exerts a force…", "normal to the surface", "tangent to the surface", "at 45°", "in any direction", "No friction means no tangential component."],
  ];
  const QSTRUCT = [
    ["In the method of joints, each joint gives…", "two equations (ΣFx = 0, ΣFy = 0)", "three equations", "one equation", "six equations", "Joints are particles, so moments add nothing."],
    ["The method of sections is best when you want…", "a few member forces in the middle of a truss", "all member forces", "support reactions only", "deflections", "Cut through the members you want and use the 3 rigid-body equations."],
    ["A zero-force member is found at a joint with…", "two non-collinear members and no load", "three members all collinear", "a pin support", "a load applied", "With no load and two non-collinear members, both must carry zero."],
    ["In a simple truss, members are assumed to be…", "two-force members joined by pins", "beams in bending", "fixed at both ends", "cables", "Loads at the joints only, so each member is in pure tension or compression."],
    ["A simple truss satisfies m = 2j − 3, where m is…", "the number of members", "the mass", "the number of moments", "the number of loads", "Each new triangle adds 2 members and 1 joint."],
    ["Frames and machines differ from trusses because they contain…", "multi-force members", "only pins", "only cables", "no supports", "Multi-force members carry bending as well as axial load."],
    ["A member force from the method of joints comes out negative. This means…", "the member is in compression (if tension was assumed)", "the calculation is wrong", "the member is in tension", "the member can be removed", "The sign tells you the actual direction is opposite to the one you assumed."],
  ];
  const QCENT = [
    ["The centroid of a triangle lies at…", "one third of the height from the base", "half the height", "two thirds from the base", "the right-angle corner", "ȳ = h/3 from the base."],
    ["The centroid of a semicircle (radius r) from its diameter is…", "4r/(3π)", "r/2", "2r/π", "r/3", "About 0.424r."],
    ["For a uniform body, the centre of gravity coincides with the…", "centroid", "shear centre", "pin", "origin", "Uniform density and gravity make them the same point."],
    ["A distributed load can be replaced by a resultant equal to…", "the area under the load curve, at its centroid", "the peak load at mid-span", "half the peak load", "the load at the left end", "Magnitude = area; line of action through the centroid."],
    ["A uniformly varying (triangular) load's resultant acts at…", "one third of the length from the large end", "mid-span", "the small end", "two thirds from the large end", "It acts through the triangle's centroid."],
    ["To find the centroid of a composite shape you…", "sum each part's area × centroid and divide by the total area", "average the corner coordinates", "use the largest part only", "multiply all the areas", "x̄ = ΣAᵢx̄ᵢ / ΣAᵢ; holes count as negative area."],
  ];
  const QINT = [
    ["The shear force diagram's slope equals…", "minus the distributed load (−w)", "the bending moment", "the reaction", "zero always", "dV/dx = −w(x)."],
    ["The bending moment diagram's slope equals…", "the shear force", "the load", "the deflection", "the moment of inertia", "dM/dx = V."],
    ["Maximum bending moment occurs where…", "the shear force is zero (or changes sign)", "the load is largest", "the beam is supported", "the shear force is maximum", "Since dM/dx = V, M has a turning point where V = 0."],
    ["A point load on a beam causes a…", "jump in the shear diagram", "jump in the moment diagram", "parabola in the shear diagram", "no change in shear", "The shear jumps by the size of the load."],
    ["Under a uniform distributed load, the bending moment diagram is…", "a parabola", "a straight line", "constant", "a cubic", "Integrating a linear V gives a quadratic M."],
    ["A couple applied to a beam causes a…", "jump in the bending moment diagram", "jump in the shear diagram", "zero moment", "change in reactions only", "A concentrated moment shows as a step in M."],
    ["Internal forces in a 2D beam section are…", "normal force, shear force and bending moment", "torque only", "pressure and temperature", "reaction and friction", "Three internal actions balance the cut part."],
  ];
  const QFRIC = [
    ["Dry (Coulomb) friction force is at most…", "μs N", "μk W", "N/μ", "μ N²", "Static friction can take any value up to μs N."],
    ["Kinetic friction coefficients are usually…", "slightly lower than static ones", "higher than static ones", "equal to 1", "independent of the materials", "It's easier to keep something sliding than to start it."],
    ["The angle of repose θ satisfies…", "tan θ = μs", "sin θ = μs", "cos θ = μs", "θ = μs", "On the point of slipping, F/N = tan θ = μs."],
    ["For a belt over a drum, the tension ratio T₂/T₁ equals…", "e^(μβ)", "μβ", "1 + μβ", "β/μ", "The capstan equation; β is the wrap angle in radians."],
    ["A block about to tip rather than slide has its normal force acting…", "at the edge it tips about", "at its centre", "at its CG", "nowhere", "On the point of tipping the normal force moves to the corner."],
    ["Friction force acts…", "opposite to the motion (or impending motion)", "in the same direction as motion", "perpendicular to the surface", "towards the centre of gravity", "It resists relative sliding."],
  ];
  const QMOI = [
    ["The area moment of inertia of a rectangle about its centroidal axis is…", "bh³/12", "bh³/3", "bh²/6", "πd⁴/64", "Use b for the width parallel to the axis."],
    ["The parallel axis theorem says I = …", "I_c + Ad²", "I_c − Ad²", "I_c × d", "I_c / A", "Moving the axis away from the centroid always increases I."],
    ["The second moment of area of a solid circle about a diameter is…", "πd⁴/64", "πd⁴/32", "πd²/4", "bh³/12", "The polar value (about the centre) is πd⁴/32."],
    ["The radius of gyration k is…", "√(I/A)", "I/A", "A/I", "I × A", "It's the distance at which all the area would give the same I."],
    ["A larger second moment of area makes a beam…", "stiffer in bending", "weaker", "heavier only", "more flexible", "Bending stiffness is EI."],
    ["I-beams are efficient because…", "most of the area is far from the neutral axis", "they are cheap to roll", "the web carries the bending", "they have no flanges", "Area far from the axis contributes d² to I."],
  ];

  ER.addTrainers("statics", [
    { id: "s-intro", name: "Statics basics", desc: "Units, laws and key ideas.", gen: quiz(QINTRO) },
    { id: "s-weight", name: "Mass and weight", desc: "W = mg in SI and US units.", gen() {
      const k = pick(["W", "m", "lb"]);
      if (k === "W") { const m = rf(2, 500, 1); return { q: `Weight of a ${m} kg mass (g = 9.81 m/s²)?`, a: m * 9.81, unit: "N", ex: `W = mg = ${m} × 9.81 = ${sig(m * 9.81)} N` }; }
      if (k === "m") { const W = ri(50, 5000); return { q: `A body weighs ${W} N. Its mass?`, a: W / 9.81, unit: "kg", ex: `m = W/g = ${W}/9.81 = ${sig(W / 9.81)} kg` }; }
      const lb = ri(10, 2000); return { q: `Convert ${lb} lb of force to newtons (1 lb = 4.448 N).`, a: lb * 4.448, unit: "N", ex: `${lb} × 4.448 = ${sig(lb * 4.448)} N` };
    } },
    { id: "s-resolve", name: "Components of a force", desc: "Fx = F cos θ, Fy = F sin θ.", gen() {
      const F = ri(20, 900), t = ri(5, 85), k = pick(["x", "y"]);
      const v = k === "x" ? F * Math.cos(rad(t)) : F * Math.sin(rad(t));
      return { q: `A ${F} N force acts at ${t}° above the +x axis. Find F<sub>${k}</sub>.`, a: v, unit: "N", ex: `F${k} = F ${k === "x" ? "cos" : "sin"} θ = ${F} × ${k === "x" ? "cos" : "sin"} ${t}° = ${sig(v)} N` };
    } },
    { id: "s-resultant", name: "Resultant of two forces", desc: "Add components, then magnitude and angle.", gen() {
      const F1 = ri(50, 500), t1 = ri(0, 80), F2 = ri(50, 500), t2 = ri(100, 170);
      const X = F1 * Math.cos(rad(t1)) + F2 * Math.cos(rad(t2)), Y = F1 * Math.sin(rad(t1)) + F2 * Math.sin(rad(t2));
      const R = Math.hypot(X, Y), th = deg(Math.atan2(Y, X)), k = pick(["R", "t"]);
      const base = `F₁ = ${F1} N at ${t1}° and F₂ = ${F2} N at ${t2}° (angles from +x).`;
      if (k === "R") return { q: `${base} Magnitude of the resultant?`, a: R, unit: "N", ex: `Rx = ${sig(X)}, Ry = ${sig(Y)} N; R = √(Rx² + Ry²) = ${sig(R)} N` };
      return { q: `${base} Direction of the resultant (degrees from +x)?`, a: th, unit: "°", tol: { abs: 0.6 }, ex: `Rx = ${sig(X)}, Ry = ${sig(Y)}; θ = atan2(Ry, Rx) = ${fix(th, 1)}°` };
    } },
    { id: "s-vector3d", name: "3D vectors", desc: "Magnitude, unit vectors, dot product.", gen() {
      const a = [ri(-9, 9), ri(-9, 9), ri(-9, 9)], b = [ri(-9, 9), ri(-9, 9), ri(-9, 9)], k = pick(["mag", "dot", "ang"]);
      const m = v => Math.hypot(...v), dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      const s = v => `(${v.join(", ")})`;
      if (k === "mag") return { q: `Magnitude of F = ${s(a)} kN?`, a: m(a), unit: "kN", ex: `|F| = √(${a.map(x => x + "²").join(" + ")}) = ${sig(m(a))} kN` };
      if (k === "dot") return { q: `Dot product of A = ${s(a)} and B = ${s(b)}?`, a: dot, ex: `A·B = ${a[0] * b[0]} + ${a[1] * b[1]} + ${a[2] * b[2]} = ${dot}` };
      if (!m(a) || !m(b)) return this.gen();
      const th = deg(Math.acos(dot / (m(a) * m(b))));
      return { q: `Angle between A = ${s(a)} and B = ${s(b)} (degrees)?`, a: th, unit: "°", tol: { abs: 0.6 }, ex: `cos θ = A·B/(|A||B|) = ${dot}/(${sig(m(a))}×${sig(m(b))}) → θ = ${fix(th, 1)}°` };
    } },
    { id: "s-particle", name: "Particle equilibrium", desc: "Two cables holding a weight.", gen() {
      const W = ri(100, 2000), a = ri(15, 70), b = ri(15, 70), k = pick(["A", "B"]);
      // cable A at angle a left of vertical-up? use angles from horizontal
      const TA = W * Math.cos(rad(b)) / Math.sin(rad(a + b)), TB = W * Math.cos(rad(a)) / Math.sin(rad(a + b));
      return { q: `A ${W} N weight hangs from two cables. Cable A pulls up-left at ${a}° above the horizontal, cable B up-right at ${b}° above the horizontal. Tension in cable ${k}?`,
        a: k === "A" ? TA : TB, unit: "N", ex: `ΣFx: T_A cos ${a}° = T_B cos ${b}°; ΣFy: T_A sin ${a}° + T_B sin ${b}° = ${W}. So T_A = ${sig(TA)} N, T_B = ${sig(TB)} N (Lami's theorem gives the same).` };
    } },
    { id: "s-moment", name: "Moment of a force", desc: "M = F d, and with components.", gen() {
      const F = ri(10, 800), d = rf(0.1, 4, 2), t = ri(10, 90), k = pick(["perp", "ang"]);
      if (k === "perp") return { q: `A ${F} N force acts perpendicular to a ${d} m lever. Moment about the pivot?`, a: F * d, unit: "N·m", ex: `M = Fd = ${F} × ${d} = ${sig(F * d)} N·m` };
      return { q: `A ${F} N force acts at ${t}° to a ${d} m spanner. Moment about the nut?`, a: F * d * Math.sin(rad(t)), unit: "N·m", ex: `Only the perpendicular part turns it: M = F d sin θ = ${F} × ${d} × sin ${t}° = ${sig(F * d * Math.sin(rad(t)))} N·m` };
    } },
    { id: "s-couple", name: "Couples and equivalent systems", desc: "Couple moment, force-couple systems.", gen() {
      const F = ri(20, 500), d = rf(0.1, 2, 2), k = pick(["c", "move"]);
      if (k === "c") return { q: `Two equal and opposite ${F} N forces are ${d} m apart. Couple moment?`, a: F * d, unit: "N·m", ex: `C = Fd = ${sig(F * d)} N·m, the same about every point.` };
      const e = rf(0.05, 1.5, 2); return { q: `A ${F} N force is moved ${e} m sideways to act through point O. What couple must be added to keep the system equivalent?`, a: F * e, unit: "N·m", ex: `Moving a force needs a couple equal to its moment about the new point: ${F} × ${e} = ${sig(F * e)} N·m` };
    } },
    { id: "s-supports", name: "Supports and FBDs", desc: "Pins, rollers, fixed ends, determinacy.", gen: quiz(QSUPPORT) },
    { id: "s-beam", name: "Beam reactions", desc: "Simply supported beam with a point load.", gen() {
      const L = rs(2, 12, 0.5), a = rs(0.5, L - 0.5, 0.5), P = ri(5, 120), k = pick(["A", "B"]);
      const RB = P * a / L, RA = P - RB;
      return { q: `A ${L} m simply supported beam (pin at A, roller at B) carries ${P} kN at ${a} m from A. Reaction at ${k}?`, a: k === "A" ? RA : RB, unit: "kN",
        ex: `ΣM_A = 0: R_B × ${L} = ${P} × ${a} → R_B = ${sig(RB)} kN; R_A = ${P} − R_B = ${sig(RA)} kN` };
    } },
    { id: "s-udl", name: "Distributed loads", desc: "Resultant of uniform and triangular loads.", gen() {
      const w = ri(2, 40), L = rs(1, 10, 0.5), k = pick(["u", "t", "tx"]);
      if (k === "u") return { q: `A uniform load of ${w} kN/m acts over ${L} m. Resultant force?`, a: w * L, unit: "kN", ex: `R = wL = ${w} × ${L} = ${sig(w * L)} kN, acting at mid-length.` };
      if (k === "t") return { q: `A triangular load rises from 0 to ${w} kN/m over ${L} m. Resultant force?`, a: w * L / 2, unit: "kN", ex: `R = ½wL = ${sig(w * L / 2)} kN` };
      return { q: `A triangular load rises from 0 (at x = 0) to ${w} kN/m at x = ${L} m. Where does its resultant act (x in m)?`, a: 2 * L / 3, unit: "m", ex: `At the centroid, 2L/3 = ${sig(2 * L / 3)} m from the zero end.` };
    } },
    { id: "s-truss", name: "Truss members", desc: "Method of joints on a symmetric truss.", gen() {
      const P = ri(10, 200), t = pick([30, 45, 60]);
      const F = P / (2 * Math.sin(rad(t)));
      return { q: `A symmetric triangular truss has its apex load ${P} kN and both rafters at ${t}° to the horizontal. Force in each rafter (compression)?`, a: F, unit: "kN", ex: `At the apex: 2F sin ${t}° = ${P} → F = ${sig(F)} kN (compression). The tie carries F cos ${t}° = ${sig(F * Math.cos(rad(t)))} kN tension.` };
    } },
    { id: "s-structs", name: "Trusses, frames and machines", desc: "Methods and assumptions.", gen: quiz(QSTRUCT) },
    { id: "s-centroid", name: "Centroids", desc: "Composite areas.", gen() {
      const b = ri(2, 10) * 10, h1 = ri(1, 4) * 10, w = ri(1, 4) * 10, h2 = ri(3, 12) * 10;
      // T-section: flange b×h1 on top of web w×h2
      const A1 = b * h1, y1 = h2 + h1 / 2, A2 = w * h2, y2 = h2 / 2, yb = (A1 * y1 + A2 * y2) / (A1 + A2);
      return { q: `A T-section: flange ${b} × ${h1} mm on top of a web ${w} × ${h2} mm. Height of the centroid above the bottom of the web?`, a: yb, unit: "mm",
        ex: `ȳ = (A₁y₁ + A₂y₂)/(A₁ + A₂) = (${A1}×${y1} + ${A2}×${y2})/${A1 + A2} = ${sig(yb)} mm` };
    } },
    { id: "s-centq", name: "Centroids and distributed loads", desc: "Shapes and resultants.", gen: quiz(QCENT) },
    { id: "s-shear", name: "Shear and moment", desc: "Maximum moment in simple beams.", gen() {
      const L = rs(2, 12, 0.5), k = pick(["p", "u"]);
      if (k === "p") { const P = ri(5, 100); return { q: `A ${L} m simply supported beam has ${P} kN at mid-span. Maximum bending moment?`, a: P * L / 4, unit: "kN·m", ex: `M_max = PL/4 = ${P} × ${L}/4 = ${sig(P * L / 4)} kN·m` }; }
      const w = ri(2, 30); return { q: `A ${L} m simply supported beam carries ${w} kN/m along its whole length. Maximum bending moment?`, a: w * L * L / 8, unit: "kN·m", ex: `M_max = wL²/8 = ${w} × ${L}²/8 = ${sig(w * L * L / 8)} kN·m, at mid-span.` };
    } },
    { id: "s-internal", name: "Internal forces", desc: "V and M diagrams, rules.", gen: quiz(QINT) },
    { id: "s-friction", name: "Friction", desc: "Slip, angle of repose, belts.", gen() {
      const k = pick(["slip", "incline", "belt"]);
      if (k === "slip") { const W = ri(50, 2000), mu = rf(0.15, 0.7, 2); return { q: `A ${W} N crate rests on a level floor (μs = ${mu}). Horizontal force to start it sliding?`, a: mu * W, unit: "N", ex: `F = μs N = ${mu} × ${W} = ${sig(mu * W)} N` }; }
      if (k === "incline") { const mu = rf(0.1, 0.9, 2); return { q: `Steepest slope (degrees) a block can rest on if μs = ${mu}?`, a: deg(Math.atan(mu)), unit: "°", tol: { abs: 0.5 }, ex: `tan θ = μs → θ = atan ${mu} = ${fix(deg(Math.atan(mu)), 1)}°` }; }
      const T1 = ri(50, 500), mu = rf(0.1, 0.5, 2), b = pick([90, 180, 270, 360]);
      return { q: `A rope wraps ${b}° round a post (μ = ${mu}). The light side pulls ${T1} N. Most the heavy side can hold?`, a: T1 * Math.exp(mu * rad(b)), unit: "N", ex: `T₂ = T₁ e^(μβ) = ${T1} × e^(${mu}×${fix(rad(b), 3)}) = ${sig(T1 * Math.exp(mu * rad(b)))} N` };
    } },
    { id: "s-fricq", name: "Friction ideas", desc: "Coulomb friction concepts.", gen: quiz(QFRIC) },
    { id: "s-moi", name: "Second moment of area", desc: "Rectangles, circles, parallel axis.", gen() {
      const k = pick(["rect", "circ", "pa"]);
      if (k === "rect") { const b = ri(2, 30) * 10, h = ri(2, 40) * 10; return { q: `Second moment of area of a ${b} mm wide × ${h} mm deep rectangle about its horizontal centroidal axis (×10⁶ mm⁴)?`, a: b * h ** 3 / 12 / 1e6, unit: "×10⁶ mm⁴", ex: `I = bh³/12 = ${b} × ${h}³/12 = ${sig(b * h ** 3 / 12)} mm⁴` }; }
      if (k === "circ") { const d = ri(2, 30) * 10; return { q: `Second moment of area of a ${d} mm diameter solid round bar about a diameter (×10⁶ mm⁴)?`, a: Math.PI * d ** 4 / 64 / 1e6, unit: "×10⁶ mm⁴", ex: `I = πd⁴/64 = ${sig(Math.PI * d ** 4 / 64)} mm⁴` }; }
      const b = ri(2, 20) * 10, h = ri(1, 4) * 10, d = ri(5, 30) * 10, Ic = b * h ** 3 / 12, I = Ic + b * h * d * d;
      return { q: `A ${b} × ${h} mm plate has its centroid ${d} mm from axis X (parallel to its width). I about X (×10⁶ mm⁴)?`, a: I / 1e6, unit: "×10⁶ mm⁴", ex: `I = I_c + Ad² = ${sig(Ic)} + ${b * h} × ${d}² = ${sig(I)} mm⁴` };
    } },
    { id: "s-moiq", name: "Moments of inertia ideas", desc: "Formulas and meaning.", gen: quiz(QMOI) },
  ]);
})();

// Thermofluids trainers (OpenStax University Physics: temperature and heat, kinetic theory, the laws of thermodynamics, fluids).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const MAT = [["aluminium", 900, 25e-6, 237], ["copper", 386, 17e-6, 401], ["steel", 452, 12e-6, 50], ["water", 4186, null, 0.6], ["glass", 840, 9e-6, 0.84], ["concrete", 880, 12e-6, 0.8]];

  const QHEAT = [
    ["The zeroth law of thermodynamics is the basis of…", "temperature measurement", "energy conservation", "entropy", "absolute zero", "If A and B are each in equilibrium with C, they're in equilibrium with each other, so thermometers work."],
    ["Heat is…", "energy transferred because of a temperature difference", "the energy stored in a body", "the same as temperature", "a type of work", "Bodies contain internal energy, not heat."],
    ["Conduction transfers heat by…", "collisions between neighbouring particles", "bulk movement of fluid", "electromagnetic waves", "phase change only", "No bulk motion; energy passes particle to particle."],
    ["Convection needs…", "a moving fluid", "a vacuum", "a solid", "radiation", "Warm fluid carries energy as it moves."],
    ["Radiation can cross a vacuum because it is…", "electromagnetic waves", "molecular collisions", "fluid flow", "sound", "That's how the Sun heats the Earth."],
    ["Latent heat is absorbed during…", "a phase change at constant temperature", "heating a solid", "cooling a gas", "conduction", "Energy breaks bonds instead of raising temperature."],
    ["A good emitter of thermal radiation is also a…", "good absorber", "good reflector", "poor absorber", "good conductor", "Kirchhoff's law: emissivity = absorptivity."],
    ["Water has an unusually large…", "specific heat capacity", "thermal expansion", "density as a gas", "emissivity", "4186 J/(kg·K) is why seas moderate climate."],
    ["0 K is…", "absolute zero, −273.15 °C", "the freezing point of water", "−100 °C", "the triple point", "No thermal motion can be removed below it."],
    ["Bimetallic strips bend because…", "the two metals expand by different amounts", "one metal melts", "of magnetism", "of radiation", "Different α makes one side longer."],
  ];
  const QGAS = [
    ["In the ideal gas law pV = nRT, T must be in…", "kelvin", "degrees Celsius", "degrees Fahrenheit", "any unit", "Absolute temperature only."],
    ["The average kinetic energy of an ideal-gas molecule depends only on…", "temperature", "pressure", "volume", "molar mass", "KE_avg = (3/2)k_B T."],
    ["At constant temperature, halving the volume of a gas…", "doubles the pressure", "halves the pressure", "keeps the pressure the same", "quadruples the pressure", "Boyle's law: pV = constant."],
    ["The rms speed of gas molecules is proportional to…", "√(T/M)", "T", "M/T", "√M", "v_rms = √(3RT/M): lighter or hotter means faster."],
    ["A mole contains…", "6.022 × 10²³ particles", "1000 particles", "22.4 particles", "8.314 particles", "Avogadro's number."],
    ["Cp is greater than Cv for a gas because at constant pressure the gas…", "also does work as it expands", "loses heat", "has fewer molecules", "cannot expand", "Extra heat goes into work pΔV."],
    ["For a monatomic ideal gas, Cv equals…", "(3/2)R", "(5/2)R", "3R", "R", "Three translational degrees of freedom."],
  ];
  const QLAW1 = [
    ["The first law of thermodynamics is a statement of…", "conservation of energy", "increase of entropy", "thermal equilibrium", "conservation of mass", "ΔU = Q − W."],
    ["In an isothermal ideal-gas process, ΔU is…", "zero", "equal to Q", "equal to W", "negative", "U depends only on T for an ideal gas."],
    ["In an adiabatic process…", "no heat crosses the boundary (Q = 0)", "temperature is constant", "pressure is constant", "volume is constant", "So ΔU = −W."],
    ["In an isochoric process, the work done is…", "zero", "pΔV", "nRT ln(V₂/V₁)", "Q", "No volume change, no boundary work."],
    ["Work done by a gas equals the area…", "under the curve on a p–V diagram", "under a T–S curve", "of the cylinder", "of the piston", "W = ∫p dV."],
    ["Over a full cycle, the change in internal energy is…", "zero", "equal to the heat in", "equal to the work", "negative", "U is a state function, so it returns to its start value."],
    ["Adiabatic compression of a gas makes it…", "hotter", "colder", "stay at the same temperature", "condense always", "Work done on it with no heat loss raises U and T."],
  ];
  const QLAW2 = [
    ["The second law says heat flows spontaneously from…", "hot to cold", "cold to hot", "low pressure to high", "small to large bodies", "Going the other way needs work (a refrigerator)."],
    ["The Carnot efficiency is…", "1 − T_C/T_H", "T_C/T_H", "1 − Q_H/Q_C", "W/Q_C", "Temperatures in kelvin."],
    ["No heat engine between two reservoirs can beat…", "a Carnot engine", "a diesel engine", "an Otto engine", "a refrigerator", "The Carnot engine is reversible, the upper limit."],
    ["Entropy of an isolated system…", "never decreases", "always decreases", "stays zero", "depends only on pressure", "It increases for irreversible processes."],
    ["The coefficient of performance of a refrigerator is…", "Q_C / W", "W / Q_C", "Q_H / Q_C", "1 − T_C/T_H", "Heat removed per unit of work."],
    ["Kelvin–Planck: no engine can…", "turn all heat from one reservoir into work", "do any work", "run in a cycle", "reject heat", "Some heat must be rejected to a cold reservoir."],
    ["A reversible process…", "can be undone leaving no change anywhere", "happens quickly", "creates entropy", "has friction", "Ideal, quasi-static, frictionless."],
  ];
  const QFLUID = [
    ["Pressure in a static fluid increases with depth as…", "p = p₀ + ρgh", "p = ρv²", "p = F × A", "p = ρ/gh", "Hydrostatic pressure."],
    ["Pascal's principle underlies…", "hydraulic jacks and brakes", "wings", "barometers only", "pumps", "Pressure applied to a confined fluid is passed on everywhere."],
    ["Archimedes' principle: the buoyant force equals…", "the weight of fluid displaced", "the weight of the body", "the volume of the body", "the pressure at the bottom", "So floating bodies displace their own weight."],
    ["The continuity equation A₁v₁ = A₂v₂ expresses…", "conservation of mass", "conservation of energy", "Newton's second law", "viscosity", "Incompressible flow: what goes in must come out."],
    ["Bernoulli's equation says that where speed rises, pressure…", "falls", "rises", "stays the same", "becomes zero", "Along a streamline, p + ½ρv² + ρgh = constant."],
    ["Viscosity is a fluid's…", "resistance to flow (internal friction)", "density", "compressibility", "surface tension", "Honey is more viscous than water."],
    ["Poiseuille's law: flow rate through a pipe depends on…", "r⁴", "r²", "r", "1/r", "Doubling the radius gives 16× the flow."],
    ["Gauge pressure is…", "absolute pressure minus atmospheric", "atmospheric plus absolute", "always negative", "pressure at the surface", "Tyre gauges read gauge pressure."],
    ["Laminar flow becomes turbulent at high…", "Reynolds number", "viscosity", "pressure", "density only", "Re = ρvD/μ; above about 2000–4000 in pipes."],
  ];

  ER.addTrainers("thermo", [
    { id: "th-temp", name: "Temperature scales", desc: "°C, K and °F.", gen() {
      const k = pick(["ck", "kc", "cf", "fc"]), c = ri(-60, 400);
      if (k === "ck") return { q: `Convert ${c} °C to kelvin.`, a: c + 273.15, unit: "K", tol: { abs: 0.2 }, ex: `T = ${c} + 273.15 = ${fix(c + 273.15, 2)} K` };
      if (k === "kc") { const K = ri(50, 900); return { q: `Convert ${K} K to °C.`, a: K - 273.15, unit: "°C", tol: { abs: 0.2 }, ex: `${K} − 273.15 = ${fix(K - 273.15, 2)} °C` }; }
      if (k === "cf") return { q: `Convert ${c} °C to °F.`, a: c * 9 / 5 + 32, unit: "°F", tol: { abs: 0.2 }, ex: `°F = 9/5 × ${c} + 32 = ${fix(c * 9 / 5 + 32, 1)}` };
      const f = ri(-40, 500); return { q: `Convert ${f} °F to °C.`, a: (f - 32) * 5 / 9, unit: "°C", tol: { abs: 0.2 }, ex: `°C = 5/9 × (${f} − 32) = ${fix((f - 32) * 5 / 9, 1)}` };
    } },
    { id: "th-expand", name: "Thermal expansion", desc: "ΔL = αLΔT.", gen() {
      const m = pick(MAT.filter(x => x[2])), L = rf(0.5, 300, 1), dT = ri(10, 120);
      const dL = m[2] * L * dT * 1000;
      return { q: `A ${L} m ${m[0]} member (α = ${m[2] * 1e6} ×10⁻⁶ /K) warms by ${dT} K. Change in length in mm?`, a: dL, unit: "mm", ex: `ΔL = αLΔT = ${m[2]} × ${L} × ${dT} = ${sig(dL)} mm` };
    } },
    { id: "th-mcdt", name: "Specific heat", desc: "Q = mcΔT.", gen() {
      const m0 = pick(MAT), m = rf(0.1, 20, 2), dT = ri(5, 80), k = pick(["Q", "T"]);
      const Q = m * m0[1] * dT;
      if (k === "Q") return { q: `Heat needed to warm ${m} kg of ${m0[0]} (c = ${m0[1]} J/(kg·K)) by ${dT} K, in kJ?`, a: Q / 1000, unit: "kJ", ex: `Q = mcΔT = ${m} × ${m0[1]} × ${dT} = ${sig(Q / 1000)} kJ` };
      return { q: `${sig(Q / 1000)} kJ is added to ${m} kg of ${m0[0]} (c = ${m0[1]} J/(kg·K)). Temperature rise?`, a: dT, unit: "K", ex: `ΔT = Q/(mc) = ${sig(Q)}/(${m}×${m0[1]}) = ${dT} K` };
    } },
    { id: "th-latent", name: "Latent heat", desc: "Q = mL for melting and boiling.", gen() {
      const k = pick(["f", "v"]), m = rf(0.1, 10, 2);
      if (k === "f") return { q: `Heat to melt ${m} kg of ice at 0 °C (L_f = 334 kJ/kg)?`, a: m * 334, unit: "kJ", ex: `Q = mL_f = ${m} × 334 = ${sig(m * 334)} kJ` };
      return { q: `Heat to boil away ${m} kg of water at 100 °C (L_v = 2256 kJ/kg)?`, a: m * 2256, unit: "kJ", ex: `Q = mL_v = ${m} × 2256 = ${sig(m * 2256)} kJ` };
    } },
    { id: "th-cond", name: "Conduction", desc: "Fourier's law through a slab.", gen() {
      const m = pick(MAT), A = rf(0.5, 20, 1), L = rf(0.005, 0.3, 3), dT = ri(5, 60);
      const P = m[3] * A * dT / L;
      return { q: `Heat flow through a ${m[0]} slab (k = ${m[3]} W/(m·K)), area ${A} m², thickness ${L} m, with ${dT} K across it?`, a: P, unit: "W", ex: `P = kAΔT/L = ${m[3]} × ${A} × ${dT}/${L} = ${sig(P)} W` };
    } },
    { id: "th-rad", name: "Radiation", desc: "Stefan–Boltzmann law.", gen() {
      const e = rf(0.1, 1, 2), A = rf(0.1, 5, 2), T = ri(300, 1500);
      const P = e * 5.67e-8 * A * T ** 4;
      return { q: `Power radiated by a ${A} m² surface at ${T} K with emissivity ${e}?`, a: P, unit: "W", ex: `P = εσAT⁴ = ${e} × 5.67×10⁻⁸ × ${A} × ${T}⁴ = ${sig(P)} W` };
    } },
    { id: "th-heatq", name: "Heat and temperature ideas", desc: "Concepts from chapter 1.", gen: quiz(QHEAT) },
    { id: "th-gas", name: "Ideal gas law", desc: "pV = nRT.", gen() {
      const n = rf(0.1, 10, 2), T = ri(250, 900), V = rf(0.001, 0.5, 3), k = pick(["p", "T", "V"]);
      const p = n * 8.314 * T / V;
      if (k === "p") return { q: `${n} mol of ideal gas at ${T} K fills ${V} m³. Pressure in kPa?`, a: p / 1000, unit: "kPa", ex: `p = nRT/V = ${n} × 8.314 × ${T}/${V} = ${sig(p / 1000)} kPa` };
      if (k === "T") return { q: `${n} mol of gas at ${sig(p / 1000)} kPa fills ${V} m³. Temperature?`, a: T, unit: "K", ex: `T = pV/(nR) = ${T} K` };
      return { q: `${n} mol of gas at ${T} K and ${sig(p / 1000)} kPa. Volume in litres?`, a: V * 1000, unit: "L", ex: `V = nRT/p = ${sig(V * 1000)} L` };
    } },
    { id: "th-boyle", name: "Gas laws", desc: "Boyle, Charles and combined.", gen() {
      const p1 = ri(80, 500), V1 = rf(1, 20, 1), T1 = ri(250, 400), k = pick(["b", "c", "comb"]);
      if (k === "b") { const V2 = rf(0.5, 20, 1); return { q: `Gas at ${p1} kPa and ${V1} L is squeezed to ${V2} L at constant temperature. New pressure?`, a: p1 * V1 / V2, unit: "kPa", ex: `p₂ = p₁V₁/V₂ = ${sig(p1 * V1 / V2)} kPa` }; }
      const T2 = ri(250, 600);
      if (k === "c") return { q: `${V1} L of gas at ${T1} K is heated to ${T2} K at constant pressure. New volume?`, a: V1 * T2 / T1, unit: "L", ex: `V₂ = V₁T₂/T₁ = ${sig(V1 * T2 / T1)} L` };
      const V2 = rf(0.5, 20, 1); return { q: `Gas: ${p1} kPa, ${V1} L, ${T1} K changes to ${V2} L and ${T2} K. New pressure?`, a: p1 * V1 * T2 / (T1 * V2), unit: "kPa", ex: `p₂ = p₁V₁T₂/(T₁V₂) = ${sig(p1 * V1 * T2 / (T1 * V2))} kPa` };
    } },
    { id: "th-vrms", name: "Molecular speeds", desc: "v_rms = √(3RT/M).", gen() {
      const g = pick([["hydrogen (H₂)", 0.002], ["helium", 0.004], ["nitrogen (N₂)", 0.028], ["oxygen (O₂)", 0.032], ["carbon dioxide", 0.044]]), T = ri(200, 1000);
      const v = Math.sqrt(3 * 8.314 * T / g[1]);
      return { q: `rms speed of ${g[0]} molecules (M = ${g[1]} kg/mol) at ${T} K?`, a: v, unit: "m/s", ex: `v_rms = √(3RT/M) = √(3 × 8.314 × ${T}/${g[1]}) = ${sig(v)} m/s` };
    } },
    { id: "th-gasq", name: "Kinetic theory ideas", desc: "Concepts from chapter 2.", gen: quiz(QGAS) },
    { id: "th-first", name: "First law", desc: "ΔU = Q − W.", gen() {
      const Q = ri(-500, 2000), W = ri(-500, 1500), k = pick(["U", "Q", "W"]);
      if (k === "U") return { q: `A gas absorbs ${Q} J of heat and does ${W} J of work. Change in internal energy?`, a: Q - W, unit: "J", ex: `ΔU = Q − W = ${Q} − (${W}) = ${Q - W} J` };
      if (k === "Q") return { q: `A gas's internal energy rises by ${Q - W} J while it does ${W} J of work. Heat added?`, a: Q, unit: "J", ex: `Q = ΔU + W = ${Q - W} + ${W} = ${Q} J` };
      return { q: `Gas absorbs ${Q} J and its internal energy changes by ${Q - W} J. Work done by the gas?`, a: W, unit: "J", ex: `W = Q − ΔU = ${W} J` };
    } },
    { id: "th-work", name: "Boundary work", desc: "Isobaric and isothermal work.", gen() {
      const k = pick(["p", "t"]);
      if (k === "p") { const p = ri(100, 800), dV = rf(0.001, 0.2, 3); return { q: `A gas expands at a constant ${p} kPa by ${dV} m³. Work done (kJ)?`, a: p * dV, unit: "kJ", ex: `W = pΔV = ${p} × ${dV} = ${sig(p * dV)} kJ` }; }
      const n = rf(0.2, 5, 1), T = ri(280, 600), r = rf(1.5, 5, 1);
      return { q: `${n} mol of ideal gas expands isothermally at ${T} K to ${r}× its volume. Work done (J)?`, a: n * 8.314 * T * Math.log(r), unit: "J", ex: `W = nRT ln(V₂/V₁) = ${n} × 8.314 × ${T} × ln ${r} = ${sig(n * 8.314 * T * Math.log(r))} J` };
    } },
    { id: "th-law1q", name: "First law ideas", desc: "Processes and p–V diagrams.", gen: quiz(QLAW1) },
    { id: "th-carnot", name: "Heat engines", desc: "Efficiency and Carnot limit.", gen() {
      const k = pick(["c", "e", "cop"]);
      if (k === "c") { const TH = ri(400, 1200), TC = ri(250, 380); return { q: `Carnot efficiency between ${TH} K and ${TC} K (as a %)?`, a: 100 * (1 - TC / TH), unit: "%", ex: `η = 1 − T_C/T_H = 1 − ${TC}/${TH} = ${fix(100 * (1 - TC / TH), 1)}%` }; }
      if (k === "e") { const QH = ri(500, 5000), W = ri(100, Math.floor(QH * 0.6)); return { q: `An engine takes in ${QH} J and does ${W} J of work per cycle. Efficiency (%)?`, a: 100 * W / QH, unit: "%", ex: `η = W/Q_H = ${W}/${QH} = ${fix(100 * W / QH, 1)}%. It rejects ${QH - W} J.` }; }
      const TC = ri(250, 280), TH = ri(295, 320); return { q: `Best possible COP of a refrigerator between ${TC} K inside and ${TH} K outside?`, a: TC / (TH - TC), ex: `COP = T_C/(T_H − T_C) = ${TC}/${TH - TC} = ${sig(TC / (TH - TC))}` };
    } },
    { id: "th-entropy", name: "Entropy change", desc: "ΔS = Q/T.", gen() {
      const m = rf(0.1, 5, 2); return { q: `Entropy change when ${m} kg of ice melts at 273 K (L_f = 334 kJ/kg), in J/K?`, a: m * 334000 / 273, unit: "J/K", ex: `ΔS = Q/T = ${m} × 334000/273 = ${sig(m * 334000 / 273)} J/K` };
    } },
    { id: "th-law2q", name: "Second law ideas", desc: "Engines, refrigerators, entropy.", gen: quiz(QLAW2) },
    { id: "th-hydro", name: "Hydrostatics", desc: "Pressure with depth, buoyancy.", gen() {
      const k = pick(["p", "b", "jack"]);
      if (k === "p") { const h = rf(1, 200, 1), rho = pick([1000, 1025, 800, 13600]); return { q: `Gauge pressure at ${h} m depth in a fluid of density ${rho} kg/m³, in kPa?`, a: rho * 9.81 * h / 1000, unit: "kPa", ex: `p = ρgh = ${rho} × 9.81 × ${h} = ${sig(rho * 9.81 * h / 1000)} kPa` }; }
      if (k === "b") { const V = rf(0.001, 2, 3); return { q: `Buoyant force on a fully submerged ${V} m³ object in water (1000 kg/m³)?`, a: 1000 * 9.81 * V, unit: "N", ex: `F_B = ρgV = 1000 × 9.81 × ${V} = ${sig(9810 * V)} N` }; }
      const F1 = ri(50, 500), d1 = ri(1, 5) * 10, d2 = ri(10, 40) * 10; return { q: `A hydraulic jack: ${F1} N on a ${d1} mm piston. Force on the ${d2} mm piston?`, a: F1 * (d2 / d1) ** 2, unit: "N", ex: `F₂ = F₁(A₂/A₁) = ${F1} × (${d2}/${d1})² = ${sig(F1 * (d2 / d1) ** 2)} N` };
    } },
    { id: "th-flow", name: "Flow and Bernoulli", desc: "Continuity, Bernoulli, Reynolds.", gen() {
      const k = pick(["cont", "bern", "re"]);
      if (k === "cont") { const d1 = ri(5, 30) * 10, d2 = ri(2, 20) * 10, v1 = rf(0.5, 5, 1); return { q: `Water flows at ${v1} m/s in a ${d1} mm pipe that narrows to ${d2} mm. New speed?`, a: v1 * (d1 / d2) ** 2, unit: "m/s", ex: `v₂ = v₁(d₁/d₂)² = ${sig(v1 * (d1 / d2) ** 2)} m/s` }; }
      if (k === "bern") { const v1 = rf(1, 5, 1), v2 = rf(6, 20, 1); return { q: `Water speeds up from ${v1} to ${v2} m/s in a level pipe. Pressure drop in kPa?`, a: 0.5 * 1000 * (v2 * v2 - v1 * v1) / 1000, unit: "kPa", ex: `Δp = ½ρ(v₂² − v₁²) = ½ × 1000 × (${v2}² − ${v1}²) = ${sig(0.5 * (v2 * v2 - v1 * v1))} kPa` }; }
      const v = rf(0.05, 3, 2), D = rf(0.01, 0.3, 2), Re = 1000 * v * D / 0.001;
      return { q: `Reynolds number for water (ρ = 1000 kg/m³, μ = 0.001 Pa·s) at ${v} m/s in a ${D} m pipe?`, a: Re, ex: `Re = ρvD/μ = ${sig(Re)}, so the flow is ${Re < 2000 ? "laminar" : Re < 4000 ? "transitional" : "turbulent"}.` };
    } },
    { id: "th-fluidq", name: "Fluid ideas", desc: "Pressure, buoyancy, flow.", gen: quiz(QFLUID) },
  ]);
})();

// Aerodynamics & Flight trainers (Marchman, Aerodynamics and Aircraft Performance).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  // ISA troposphere
  const isa = h => { const T = 288.15 - 0.0065 * h, p = 101325 * (T / 288.15) ** 5.2559; return { T, p, rho: p / (287 * T) }; };

  const QAERO = [
    ["The standard sea-level air density is about…", "1.225 kg/m³", "1.0 kg/m³", "0.0765 kg/m³", "12.25 kg/m³", "ISA sea level: 101 325 Pa, 288.15 K, 1.225 kg/m³."],
    ["Dynamic pressure q equals…", "½ρV²", "ρgh", "ρV", "p + ρV²", "The kinetic energy per unit volume of the flow."],
    ["Lift is defined as the aerodynamic force component…", "perpendicular to the free stream", "parallel to the free stream", "along the chord", "vertical always", "Drag is the component parallel to the free stream."],
    ["The angle of attack is measured between…", "the chord line and the relative wind", "the wing and the fuselage", "the horizon and the nose", "the chord and the horizon", "Not the same as pitch attitude."],
    ["Stall happens when…", "the angle of attack exceeds the critical value and flow separates", "speed exceeds Mach 1", "the engine stops", "lift equals weight", "Above about 15° on many aerofoils, C_L falls."],
    ["Mach number is…", "speed divided by the local speed of sound", "speed times density", "altitude over speed", "the ratio of lift to drag", "M = V/a."],
    ["The speed of sound in air depends on…", "temperature", "pressure only", "density only", "altitude only", "a = √(γRT)."],
    ["Reynolds number compares…", "inertial to viscous forces", "lift to drag", "pressure to density", "thrust to weight", "Re = ρVL/μ."],
    ["A cambered aerofoil at zero angle of attack…", "still produces lift", "produces no lift", "produces only drag", "stalls", "The zero-lift angle of a cambered section is negative."],
    ["The aerodynamic centre of a subsonic aerofoil is at about…", "the quarter-chord point", "mid-chord", "the trailing edge", "the leading edge", "The pitching moment about c/4 hardly changes with α."],
    ["Induced drag comes from…", "wing-tip vortices caused by lift", "skin friction", "shock waves", "engine pylons", "It falls as speed rises and as aspect ratio rises."],
    ["Increasing the aspect ratio of a wing…", "reduces induced drag", "increases induced drag", "has no effect", "increases stall speed", "C_Di = C_L²/(πeAR)."],
    ["Pressure altitude is the altitude in the standard atmosphere with the same…", "pressure", "temperature", "density", "speed of sound", "Density altitude uses density instead."],
    ["Bernoulli's equation shows that faster flow over a wing has…", "lower static pressure", "higher static pressure", "higher temperature", "no change", "Lower pressure above the wing gives lift."],
  ];
  const QPROP = [
    ["A turbojet produces thrust by…", "accelerating a small mass of air to high speed", "accelerating a large mass slowly", "pushing on the ground", "rotating the fuselage", "T = ṁ(V_e − V)."],
    ["Turbofans are more efficient than turbojets at subsonic speeds because they…", "accelerate more air by a smaller amount", "burn hotter", "have no fan", "fly higher", "Propulsive efficiency is higher when exit speed is close to flight speed."],
    ["For a propeller aircraft, power available is roughly…", "constant with speed", "proportional to V²", "zero at cruise", "proportional to 1/V", "So thrust available falls as speed rises (T = P/V)."],
    ["For a jet, thrust available is roughly…", "constant with speed", "proportional to V", "proportional to 1/V", "zero", "So power available rises with speed (P = TV)."],
    ["Thrust specific fuel consumption measures…", "fuel flow per unit thrust", "thrust per unit weight", "fuel per km", "air mass flow", "Lower TSFC is better."],
    ["As altitude increases, jet engine thrust generally…", "falls with air density", "rises", "stays the same", "doubles", "Less dense air means less mass flow."],
  ];
  const QPERF = [
    ["In straight and level flight…", "lift = weight and thrust = drag", "lift > weight", "thrust > drag", "lift = drag", "No acceleration means the forces balance."],
    ["Minimum drag occurs where…", "induced drag equals parasite drag", "parasite drag is zero", "speed is maximum", "lift is zero", "That's also the point of maximum L/D."],
    ["Best range for a jet is flown at…", "a speed a little faster than minimum drag", "minimum power speed", "stall speed", "maximum speed", "For a jet, max range is at maximum √C_L/C_D."],
    ["Best endurance for a propeller aircraft is at…", "minimum power required", "minimum drag", "maximum speed", "stall speed", "Least power means least fuel flow per hour."],
    ["The maximum rate of climb depends on…", "excess power", "excess thrust only", "wing area only", "fuel weight", "RoC = (P_A − P_R)/W."],
    ["The steepest climb angle depends on…", "excess thrust", "excess power", "weight only", "altitude only", "sin γ = (T − D)/W."],
    ["In a glide with no thrust, the glide ratio equals…", "L/D", "D/L", "W/S", "T/W", "Best glide is at (L/D)max."],
    ["In a level turn, load factor n equals…", "1/cos φ", "cos φ", "tan φ", "1/sin φ", "At 60° bank n = 2."],
    ["Stall speed in a turn compared with level flight…", "is higher by √n", "is lower", "is unchanged", "is doubled always", "V_s,turn = V_s√n."],
    ["Ground effect during landing…", "reduces induced drag", "increases induced drag", "has no effect", "stalls the wing", "The ground restricts the tip vortices."],
    ["Takeoff distance increases when…", "density altitude is high", "headwind increases", "weight decreases", "runway slopes downhill", "Thin air means less lift and thrust."],
    ["The absolute ceiling is where…", "the maximum rate of climb is zero", "the engines stop", "Mach 1 is reached", "the air is 0 °C", "The service ceiling is where it falls to 100 ft/min."],
    ["Wing loading is…", "weight divided by wing area", "lift divided by drag", "thrust divided by weight", "span squared over area", "High wing loading means a higher stall speed."],
    ["A constraint diagram plots thrust-to-weight against…", "wing loading", "speed", "altitude", "range", "Each requirement draws a boundary; the design point sits in the allowed region."],
  ];

  ER.addTrainers("aero", [
    { id: "a-isa", name: "Standard atmosphere", desc: "ISA temperature, pressure and density.", gen() {
      const h = rs(0, 11000, 500), A = isa(h), k = pick(["T", "p", "r"]);
      if (k === "T") return { q: `ISA temperature at ${h} m?`, a: A.T - 273.15, unit: "°C", tol: { abs: 0.3 }, ex: `T = 15 − 6.5 × ${h / 1000} = ${fix(A.T - 273.15, 1)} °C` };
      if (k === "p") return { q: `ISA pressure at ${h} m, in kPa?`, a: A.p / 1000, unit: "kPa", ex: `p = 101.325 (T/288.15)^5.256 = ${sig(A.p / 1000)} kPa` };
      return { q: `ISA air density at ${h} m?`, a: A.rho, unit: "kg/m³", ex: `ρ = p/(RT) = ${sig(A.p)}/(287 × ${sig(A.T)}) = ${sig(A.rho)} kg/m³` };
    } },
    { id: "a-q", name: "Dynamic pressure", desc: "q = ½ρV².", gen() {
      const h = rs(0, 10000, 1000), V = ri(30, 250), A = isa(h), q = 0.5 * A.rho * V * V;
      return { q: `Dynamic pressure at ${V} m/s and ${h} m (ρ = ${fix(A.rho, 3)} kg/m³), in kPa?`, a: q / 1000, unit: "kPa", ex: `q = ½ρV² = ½ × ${fix(A.rho, 3)} × ${V}² = ${sig(q / 1000)} kPa` };
    } },
    { id: "a-lift", name: "Lift equation", desc: "L = ½ρV²SC_L.", gen() {
      const rho = 1.225, V = ri(25, 120), S = rf(10, 120, 1), CL = rf(0.2, 1.4, 2), k = pick(["L", "CL", "V"]);
      const L = 0.5 * rho * V * V * S * CL;
      if (k === "L") return { q: `Lift on a ${S} m² wing at ${V} m/s, C_L = ${CL}, sea level?`, a: L / 1000, unit: "kN", ex: `L = ½ρV²SC_L = ½ × 1.225 × ${V}² × ${S} × ${CL} = ${sig(L / 1000)} kN` };
      if (k === "CL") return { q: `A ${sig(L / 9.81)} kg aircraft with a ${S} m² wing flies level at ${V} m/s at sea level. C_L?`, a: CL, tol: { abs: 0.02 }, ex: `C_L = 2W/(ρV²S) = ${CL}` };
      return { q: `Speed needed for a ${sig(L / 1000)} kN aircraft (S = ${S} m², C_L = ${CL}) to fly level at sea level?`, a: V, unit: "m/s", ex: `V = √(2W/(ρSC_L)) = ${V} m/s` };
    } },
    { id: "a-stall", name: "Stall speed", desc: "V_s = √(2W/(ρSC_Lmax)).", gen() {
      const m = ri(600, 80000), S = rf(10, 400, 0), CL = rf(1.2, 2.8, 1), V = Math.sqrt(2 * m * 9.81 / (1.225 * S * CL));
      if (2 * m * 9.81 / S > 8000 || V < 20) return this.gen();
      return { q: `Sea-level stall speed of a ${m} kg aircraft, S = ${S} m², C_Lmax = ${CL}?`, a: V, unit: "m/s", ex: `V_s = √(2mg/(ρSC_Lmax)) = ${sig(V)} m/s (${sig(V * 1.944)} kt)` };
    } },
    { id: "a-mach", name: "Mach number", desc: "a = √(γRT).", gen() {
      const h = rs(0, 11000, 500), A = isa(h), a = Math.sqrt(1.4 * 287 * A.T), V = ri(100, 320), k = pick(["a", "M"]);
      if (k === "a") return { q: `Speed of sound at ${h} m (T = ${fix(A.T, 1)} K)?`, a, unit: "m/s", ex: `a = √(γRT) = √(1.4 × 287 × ${fix(A.T, 1)}) = ${sig(a)} m/s` };
      return { q: `Mach number at ${V} m/s and ${h} m (T = ${fix(A.T, 1)} K)?`, a: V / a, tol: { abs: 0.005 }, ex: `M = V/a = ${V}/${sig(a)} = ${fix(V / a, 3)}` };
    } },
    { id: "a-re", name: "Reynolds number", desc: "Re = ρVc/μ.", gen() {
      const V = ri(20, 250), c = rf(0.5, 6, 1), Re = 1.225 * V * c / 1.789e-5;
      return { q: `Reynolds number for a ${c} m chord at ${V} m/s, sea level (μ = 1.789×10⁻⁵ Pa·s), in millions?`, a: Re / 1e6, ex: `Re = ρVc/μ = 1.225 × ${V} × ${c}/1.789×10⁻⁵ = ${sig(Re / 1e6)} million` };
    } },
    { id: "a-ideas", name: "Aerodynamics ideas", desc: "Atmosphere, aerofoils, wings.", gen: quiz(QAERO) },
    { id: "a-drag", name: "Drag polar", desc: "C_D = C_D0 + KC_L².", gen() {
      const CD0 = rf(0.015, 0.035, 3), AR = rf(6, 12, 1), e = rf(0.7, 0.9, 2), K = 1 / (Math.PI * e * AR), k = pick(["cd", "ld"]);
      if (k === "cd") { const CL = rf(0.2, 1.2, 2); return { q: `C_D0 = ${CD0}, AR = ${AR}, e = ${e}. Drag coefficient at C_L = ${CL}?`, a: CD0 + K * CL * CL, tol: { abs: 0.0005 }, ex: `K = 1/(πeAR) = ${fix(K, 4)}; C_D = ${CD0} + ${fix(K, 4)} × ${CL}² = ${fix(CD0 + K * CL * CL, 4)}` }; }
      const LD = 1 / (2 * Math.sqrt(CD0 * K));
      return { q: `C_D0 = ${CD0}, AR = ${AR}, e = ${e}. Maximum lift-to-drag ratio?`, a: LD, ex: `(L/D)max = 1/(2√(C_D0K)) = ${sig(LD)} at C_L = √(C_D0/K) = ${fix(Math.sqrt(CD0 / K), 3)}` };
    } },
    { id: "a-thrust", name: "Thrust and power", desc: "Momentum thrust, P = TV.", gen() {
      const k = pick(["mom", "p"]);
      if (k === "mom") { const m = ri(20, 300), V = ri(50, 250), Ve = V + ri(100, 500); return { q: `An engine takes in ${m} kg/s of air at ${V} m/s and exhausts it at ${Ve} m/s. Thrust (kN)?`, a: m * (Ve - V) / 1000, unit: "kN", ex: `T = ṁ(V_e − V) = ${m} × ${Ve - V} = ${sig(m * (Ve - V) / 1000)} kN` }; }
      const T = ri(5, 200), V = ri(50, 250); return { q: `Power needed to give ${T} kN of thrust at ${V} m/s (MW)?`, a: T * V / 1000, unit: "MW", ex: `P = TV = ${T} × ${V} = ${sig(T * V / 1000)} MW` };
    } },
    { id: "a-prop", name: "Propulsion ideas", desc: "Props, jets and fans.", gen: quiz(QPROP) },
    { id: "a-climb", name: "Climb and glide", desc: "Rate of climb, glide range.", gen() {
      const k = pick(["roc", "glide", "angle"]);
      if (k === "roc") { const W = ri(5, 400), Pa = ri(100, 9000), Pr = ri(50, Pa - 20); return { q: `Power available ${Pa} kW, power required ${Pr} kW, weight ${W} kN. Rate of climb (m/s)?`, a: (Pa - Pr) / W, unit: "m/s", ex: `RoC = (P_A − P_R)/W = ${Pa - Pr}/${W} = ${sig((Pa - Pr) / W)} m/s` }; }
      if (k === "glide") { const LD = ri(8, 40), h = rs(500, 12000, 500); return { q: `A glider with L/D = ${LD} starts at ${h} m. Still-air glide range (km)?`, a: LD * h / 1000, unit: "km", ex: `Range = (L/D) × h = ${LD} × ${h} = ${sig(LD * h / 1000)} km` }; }
      const T = ri(10, 200), D = ri(5, T - 2), W = ri(T + 50, 2000); return { q: `Thrust ${T} kN, drag ${D} kN, weight ${W} kN. Climb angle (degrees)?`, a: deg(Math.asin((T - D) / W)), unit: "°", tol: { abs: 0.2 }, ex: `sin γ = (T − D)/W = ${T - D}/${W} → γ = ${fix(deg(Math.asin((T - D) / W)), 2)}°` };
    } },
    { id: "a-range", name: "Range and endurance", desc: "Breguet range equation.", gen() {
      const V = ri(150, 260), c = rf(0.5, 0.9, 2), LD = ri(12, 20), r = rf(1.1, 1.6, 2);
      const R = V / (c / 3600) * LD * Math.log(r) / 1000;
      return { q: `Jet: V = ${V} m/s, TSFC = ${c} /h, L/D = ${LD}, W_start/W_end = ${r}. Breguet range (km)?`, a: R, unit: "km", ex: `R = (V/c)(L/D) ln(W₀/W₁) = (${V}/${fix(c / 3600, 6)}) × ${LD} × ln ${r} = ${sig(R)} km` };
    } },
    { id: "a-turn", name: "Turns", desc: "Load factor, radius, turn rate.", gen() {
      const phi = ri(15, 70), V = ri(40, 250), k = pick(["n", "r", "w"]);
      const n = 1 / Math.cos(rad(phi)), r = V * V / (9.81 * Math.tan(rad(phi)));
      if (k === "n") return { q: `Load factor in a level turn at ${phi}° of bank?`, a: n, tol: { abs: 0.01 }, ex: `n = 1/cos φ = 1/cos ${phi}° = ${fix(n, 3)}` };
      if (k === "r") return { q: `Turn radius at ${V} m/s and ${phi}° bank (m)?`, a: r, unit: "m", ex: `r = V²/(g tan φ) = ${V}²/(9.81 × tan ${phi}°) = ${sig(r)} m` };
      return { q: `Turn rate at ${V} m/s and ${phi}° bank (degrees per second)?`, a: deg(V / r), unit: "°/s", tol: { abs: 0.1 }, ex: `ω = V/r = g tan φ/V = ${fix(deg(V / r), 2)}°/s` };
    } },
    { id: "a-takeoff", name: "Takeoff and landing", desc: "Ground roll estimates.", gen() {
      const V = ri(40, 90), a = rf(1.5, 4, 1);
      return { q: `An aircraft accelerates at a steady ${a} m/s² to a lift-off speed of ${V} m/s. Ground roll (m)?`, a: V * V / (2 * a), unit: "m", ex: `s = V²/(2a) = ${V}²/(2 × ${a}) = ${sig(V * V / (2 * a))} m` };
    } },
    { id: "a-perf", name: "Performance ideas", desc: "Level flight, climb, range, turns.", gen: quiz(QPERF) },
    { id: "a-wl", name: "Wing and power loading", desc: "W/S and T/W.", gen() {
      const m = ri(800, 70000), S = rf(12, 360, 0), T = ri(3, 250), k = pick(["ws", "tw"]);
      if (k === "ws") return { q: `Wing loading of a ${m} kg aircraft with ${S} m² of wing (N/m²)?`, a: m * 9.81 / S, unit: "N/m²", ex: `W/S = ${m} × 9.81/${S} = ${sig(m * 9.81 / S)} N/m²` };
      return { q: `Thrust-to-weight ratio: ${T} kN of thrust, mass ${m} kg?`, a: T * 1000 / (m * 9.81), tol: { abs: 0.005 }, ex: `T/W = ${T * 1000}/(${m} × 9.81) = ${fix(T * 1000 / (m * 9.81), 3)}` };
    } },
  ]);
})();

// Airframe & Aircraft Systems trainers (FAA Aviation Maintenance Technician Handbook: Airframe, FAA-H-8083-31B).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  const QSTRUCT = [
    ["The five major stresses on aircraft structure are tension, compression, torsion, bending and…", "shear", "fatigue", "creep", "corrosion", "Bending is a mix of tension and compression."],
    ["A monocoque fuselage carries loads mainly in its…", "skin", "longerons", "trusses", "floor beams", "Semi-monocoque adds stringers, longerons and formers."],
    ["Stringers and longerons run…", "lengthwise along the fuselage", "around the fuselage", "spanwise in the wing", "vertically", "Formers and bulkheads run around it."],
    ["The main spanwise members of a wing are the…", "spars", "ribs", "stringers", "formers", "Ribs give the aerofoil shape and pass loads to the spars."],
    ["A wing with internal bracing and no external struts is…", "cantilever", "semi-cantilever", "monocoque", "truss", "Struts make it semi-cantilever."],
    ["The empennage is the…", "tail section", "engine mount", "landing gear", "cockpit", "Fin, rudder, stabiliser and elevator."],
    ["Station numbers locate points along the fuselage measured from the…", "datum", "nose wheel", "wing root", "firewall", "Butt lines measure left/right, water lines up/down."],
    ["A nacelle is a…", "streamlined enclosure for an engine", "control surface", "fuel tank", "landing gear door", "Its firewall separates the engine from the airframe."],
    ["Primary flight controls are…", "ailerons, elevator and rudder", "flaps and slats", "spoilers and trim tabs", "speed brakes", "Secondary controls include flaps, slats, spoilers and tabs."],
    ["Ailerons control movement about the…", "longitudinal axis (roll)", "lateral axis (pitch)", "vertical axis (yaw)", "datum", "The elevator controls pitch and the rudder yaw."],
  ];
  const QRIG = [
    ["Dihedral improves…", "lateral (roll) stability", "pitch stability", "yaw control", "stall speed", "A sideslip raises the low wing's angle of attack."],
    ["A trim tab moves…", "opposite to the control surface it trims", "the same way as the surface", "only on the ground", "with the flaps", "Its air load holds the main surface deflected."],
    ["Adverse yaw is caused by…", "extra drag on the down-going aileron's wing", "the rudder", "the propeller", "the flaps", "Differential or Frise ailerons reduce it."],
    ["Wing washout means the tip has…", "a lower angle of incidence than the root", "a higher angle than the root", "more camber", "no ailerons", "So the root stalls first and ailerons keep working."],
    ["Cable tension in control systems is checked with a…", "tensiometer", "manometer", "micrometer", "torque wrench", "Temperature affects the correct tension."],
    ["Helicopter collective pitch changes…", "the pitch of all main rotor blades together", "the tail rotor only", "cyclic tilt", "engine speed only", "Cyclic tilts the rotor disc."],
    ["Dissymmetry of lift in forward flight is corrected by…", "blade flapping", "a bigger engine", "the tail rotor", "trim tabs", "The advancing blade flaps up, cutting its angle of attack."],
    ["Torque reaction in a single-rotor helicopter is countered by the…", "tail rotor (anti-torque)", "collective", "main rotor brake", "skids", "Pedals change tail-rotor pitch."],
  ];
  const QFAB = [
    ["Most modern fabric-covered aircraft use…", "polyester fabric", "cotton", "linen", "silk", "Polyester doesn't rot and is approved in STC processes."],
    ["Fabric strength is checked with a…", "punch tester", "dye penetrant", "eddy current probe", "borescope", "Fabric below 70% of new strength must be replaced."],
    ["Polyester fabric is tautened by…", "heat shrinking with an iron", "water", "nitrate dope only", "stretching by hand", "Calibrated irons shrink it to tension."],
    ["Rib stitching attaches fabric to the…", "wing ribs", "spars", "fuselage formers", "ailerons only", "It keeps the fabric from ballooning in flight."],
    ["Fabric must be protected from…", "ultraviolet light", "cold", "humidity only", "vibration", "UV degrades fabric; aluminium-pigmented coats block it."],
  ];
  const QMETAL = [
    ["2024-T3 aluminium is commonly used for…", "fuselage skins", "engine exhausts", "firewalls", "landing gear axles", "Strong and fatigue-resistant; often Alclad."],
    ["Alclad is aluminium alloy with a…", "thin pure-aluminium coating for corrosion protection", "steel core", "paint layer", "titanium coating", "The pure layer is anodic to the core."],
    ["The 'AD' rivet (2117-T4) is popular because it…", "can be driven as received, without heat treatment", "is the strongest rivet", "is made of steel", "needs icebox storage", "DD (2024) rivets must be kept cold."],
    ["Rivet edge distance is normally at least…", "2 × the rivet diameter", "1 × the diameter", "4 × the diameter", "half the diameter", "Minimum pitch is usually 3D."],
    ["A bend allowance accounts for…", "the length of metal in the bend", "the springback", "the material hardness", "the rivet length", "BA = (π/180)(R + ½T)θ."],
    ["Setback is the distance from the mold line to the…", "bend tangent line", "rivet line", "edge", "neutral axis", "For 90° bends SB = R + T."],
    ["Relief holes at intersecting bends prevent…", "cracking", "corrosion", "rivet failure", "galvanic action", "They stop stress concentrating at the corner."],
    ["A Cherrymax is an example of a…", "blind rivet", "solid rivet", "Hi-Lok", "screw", "Used where only one side can be reached."],
  ];
  const QWELD = [
    ["The hottest part of an oxy-acetylene flame is the…", "tip of the inner cone", "outer envelope", "base of the torch", "feather", "About 3100 °C to 3500 °C."],
    ["A neutral flame has…", "equal oxygen and acetylene", "excess acetylene", "excess oxygen", "no oxygen", "Used for most welding."],
    ["TIG welding uses a…", "non-consumable tungsten electrode with inert gas", "consumable flux-coated rod", "oxy-acetylene flame", "laser", "Gas Tungsten Arc Welding, good for aluminium and stainless."],
    ["Acetylene should not be used above…", "15 psi", "100 psi", "1 psi", "200 psi", "It becomes unstable at higher pressures."],
    ["Brazing differs from welding because the…", "base metal is not melted", "filler is steel", "temperature is lower than soldering", "joint is mechanical", "Filler melts above 800 °F but below the base metal's melting point."],
  ];
  const QWOOD = [
    ["The standard wood for aircraft structures is…", "Sitka spruce", "oak", "balsa", "pine", "It sets the reference for strength and weight."],
    ["Maximum slope of grain allowed in aircraft spruce is about…", "1 in 15", "1 in 2", "1 in 100", "1 in 5", "Steeper slope weakens the wood."],
    ["A scarf joint is used to…", "splice wood with a long tapered glue joint", "join metal to wood", "attach fabric", "drain water", "Typical slope 10–12 : 1."],
    ["Dry rot and decay in wood show up as…", "soft, discoloured or crumbling wood", "hard shiny spots", "green paint", "loose rivets", "Probe suspect areas."],
  ];
  const QCOMP = [
    ["A composite consists of a…", "fibre reinforcement in a matrix", "metal alloy", "single material", "foam only", "Fibres carry load; the matrix binds and transfers it."],
    ["Carbon fibre in contact with aluminium causes…", "galvanic corrosion of the aluminium", "the carbon to rust", "nothing", "stronger joints", "Use an isolating fibreglass ply or sealant."],
    ["The tap test detects…", "delamination and disbonds", "cracks in steel", "fuel leaks", "paint thickness", "A dull sound means separation."],
    ["Prepreg materials are…", "fibres already impregnated with resin", "dry fibres", "metal sheets", "foams", "They are stored frozen to slow curing."],
    ["Honeycomb sandwich structures give…", "high stiffness for low weight", "high weight", "low stiffness", "fire protection only", "Thin skins far apart on a light core."],
    ["Warp direction of a fabric runs…", "parallel to the selvage edge", "across the roll", "at 45°", "randomly", "Fill (weft) fibres run across it."],
    ["Vacuum bagging during a repair…", "applies even pressure while the resin cures", "removes paint", "cools the part", "tests for leaks only", "It also draws out air and excess resin."],
  ];
  const QPAINT = [
    ["Before painting aluminium, the surface is usually treated with…", "conversion coating (e.g. Alodine) and primer", "oil", "wax", "water only", "Improves adhesion and corrosion resistance."],
    ["Zinc chromate and epoxy primers are used to…", "inhibit corrosion", "add colour", "polish", "remove old paint", "Primer is the corrosion-protection layer."],
    ["Orange peel in a paint finish is caused by…", "poor atomisation or wrong gun distance", "too much primer", "cold metal only", "sanding", "Adjust pressure, distance and thinning."],
    ["Registration marks (N-numbers) must be…", "a minimum height set by the regulations", "any size", "on the wings only", "removed for flight", "Generally at least 12 in on most aircraft."],
  ];
  const QELEC = [
    ["Aircraft DC generators and alternators are controlled by a…", "voltage regulator", "fuse", "circuit breaker", "battery", "It varies field current to hold voltage."],
    ["A circuit breaker protects…", "the wiring from overheating", "the pilot", "the battery from discharge", "the generator brushes", "It trips on overcurrent and can be reset."],
    ["Wire size is chosen to limit…", "voltage drop and heating", "colour", "weight only", "cost only", "Charts give allowable length for each gauge and current."],
    ["A larger AWG number means a…", "thinner wire", "thicker wire", "longer wire", "shielded wire", "AWG 10 is thicker than AWG 20."],
    ["Bonding jumpers are fitted to…", "give a low-resistance electrical path between parts", "hold panels on", "carry fuel", "insulate parts", "They reduce static and radio noise and help lightning protection."],
    ["Nickel-cadmium batteries can suffer…", "thermal runaway", "sulphation only", "no faults", "freezing at 20 °C", "High charging current and heat feed each other."],
    ["An inverter converts…", "DC to AC", "AC to DC", "AC to higher AC", "mechanical to electrical", "A rectifier does AC to DC."],
  ];
  const QINSTR = [
    ["The pitot-static system feeds the…", "airspeed indicator, altimeter and VSI", "fuel gauge", "tachometer", "compass", "Only the ASI uses pitot pressure."],
    ["An altimeter is an aneroid barometer that measures…", "static pressure", "dynamic pressure", "temperature", "airspeed", "Set to local pressure (QNH) for altitude."],
    ["A blocked static port with a clear pitot makes the altimeter…", "freeze at one reading", "read too high always", "read zero", "spin", "Static pressure is trapped."],
    ["Gyroscopic instruments rely on…", "rigidity in space and precession", "magnetism", "pressure difference", "centrifugal force only", "Attitude and heading indicators use rigidity; turn coordinators use precession."],
    ["The magnetic compass shows errors from…", "variation and deviation", "humidity", "pitot pressure", "the gyro", "A compass correction card covers deviation."],
    ["A thermocouple measures temperature from…", "the voltage at a junction of two dissimilar metals", "resistance change in a liquid", "pressure", "light", "Used for EGT and CHT."],
    ["Glass cockpit displays use an AHRS, which replaces…", "mechanical gyros", "the pitot tube", "the engine", "the battery", "Solid-state sensors give attitude and heading."],
  ];
  const QNAV = [
    ["VOR stations transmit in the…", "VHF band (108–117.95 MHz)", "HF band", "UHF band only", "LF band", "Line-of-sight range."],
    ["An ILS localiser gives…", "lateral guidance to the runway centreline", "vertical guidance", "distance", "weather", "The glideslope gives vertical guidance."],
    ["A transponder replies to…", "secondary surveillance radar interrogations", "VOR signals", "GPS satellites", "ATIS", "It sends the squawk code and altitude."],
    ["An ELT transmits on…", "406 MHz (and 121.5 MHz homing)", "118 MHz", "1090 MHz", "2 MHz", "Emergency locator transmitter."],
    ["ADS-B Out broadcasts the aircraft's…", "GPS position, altitude and velocity", "fuel quantity", "engine data", "weather radar image", "Received by ATC and other aircraft."],
    ["Antennas should be mounted with a good…", "ground plane", "paint finish", "fuel line nearby", "heat source", "Usually the aircraft skin."],
  ];
  const QHYD = [
    ["Pascal's law in hydraulics means pressure is…", "transmitted equally in all directions", "lost in pipes", "multiplied by flow", "only felt at the pump", "F = pA lets small forces lift big loads."],
    ["Most transport-aircraft hydraulic fluid is…", "phosphate-ester (e.g. Skydrol)", "mineral oil (red)", "water", "vegetable oil", "Fire-resistant but attacks some paints and seals."],
    ["Mixing hydraulic fluid types can…", "damage seals", "improve performance", "have no effect", "cool the system", "Seals are matched to a fluid type."],
    ["An accumulator…", "stores fluid under pressure and damps surges", "filters the fluid", "cools the fluid", "drains the system", "Usually a gas-charged bladder or piston."],
    ["A relief valve…", "limits maximum system pressure", "sets flow direction", "stores fluid", "measures pressure", "It protects the system from overpressure."],
    ["A check valve allows flow…", "in one direction only", "in both directions", "only at high pressure", "only when hot", "Also called a non-return valve."],
    ["An engine-driven hydraulic pump that varies its output to hold pressure is a…", "variable-displacement pump", "gear pump", "hand pump", "centrifugal pump", "Pistons change stroke via a swash plate."],
  ];
  const QGEAR = [
    ["Oleo-pneumatic shock struts absorb landing loads with…", "oil forced through an orifice and compressed nitrogen", "springs only", "rubber discs", "air only", "Oil damps; gas acts as a spring."],
    ["A shimmy damper is fitted to the…", "nose wheel steering", "main gear brakes", "tail skid", "flaps", "It stops fast oscillation of the nose wheel."],
    ["An anti-skid system…", "releases brake pressure when a wheel starts to skid", "locks the wheels", "steers the aircraft", "deploys spoilers", "It compares wheel speed with aircraft speed."],
    ["Tyre pressure should be checked…", "with the tyre cold", "right after landing", "only once a year", "with the tyre hot", "Hot tyres read high."],
    ["Fusible plugs in wheels…", "melt to release pressure if the brakes overheat", "inflate the tyre", "show tread wear", "lock the wheel", "Prevents a tyre burst."],
    ["Landing gear position is shown by…", "three green lights when down and locked", "a red light when down", "the fuel gauge", "the ASI", "Red or amber usually means in transit."],
  ];
  const QFUEL = [
    ["Avgas 100LL is dyed…", "blue", "red", "green", "clear", "Jet fuel is clear to straw coloured."],
    ["Fuel tanks are vented to…", "keep tank pressure near ambient", "cool the fuel", "drain water", "add oxygen", "A blocked vent can collapse a tank or stop fuel flow."],
    ["Water in fuel collects at the…", "lowest point (sumps)", "top of the tank", "vent", "filler cap", "Drain sumps before flight."],
    ["Fuel jettison systems let a large aircraft…", "dump fuel to reach a safe landing weight", "refuel in flight", "cool the engines", "balance the wings only", "Landing weight limits are lower than take-off limits."],
    ["Jet fuel freezing point matters because…", "fuel can gel at high altitude", "it raises octane", "it evaporates", "it changes colour", "Fuel heaters and temperature limits manage it."],
    ["A crossfeed valve allows…", "any engine to draw from any tank", "fuel dumping", "refuelling", "tank venting", "Used to balance fuel or after an engine failure."],
  ];
  const QICE = [
    ["Pneumatic de-icing boots work by…", "inflating to crack ice off the leading edge", "heating the wing", "spraying alcohol", "vibrating", "Ice is broken off and blown away."],
    ["Thermal anti-icing on jets usually uses…", "hot bleed air from the engine", "electric blankets only", "fluid", "exhaust gas", "It prevents ice from forming."],
    ["Pitot tubes are protected by…", "electric heaters", "boots", "wipers", "fluid", "Pitot heat stops the probe icing over."],
    ["Rain repellent and wipers keep…", "windshields clear", "pitot tubes clear", "engines dry", "fuel warm", "Some windows use hydrophobic coatings."],
    ["Ground de-icing fluid Type IV is designed to…", "give long holdover times before take-off", "melt ice in flight", "clean windows", "cool brakes", "It is thicker and stays on until rotation."],
  ];
  const QCABIN = [
    ["Pressurisation keeps cabin altitude at about…", "8000 ft or less", "20 000 ft", "sea level always", "35 000 ft", "The outflow valve controls cabin pressure."],
    ["The outflow valve controls…", "cabin pressure by letting air out", "oxygen flow", "temperature only", "engine power", "More closed means a lower cabin altitude."],
    ["An air-cycle machine cools air by…", "expanding it through a turbine", "freon compression", "adding water", "heating it", "The packs on jets are air-cycle machines."],
    ["Vapour-cycle air conditioning uses a…", "refrigerant, compressor, condenser and evaporator", "turbine", "bleed air only", "ram air only", "Like a domestic fridge."],
    ["Hypoxia is…", "a lack of oxygen in body tissues", "too much nitrogen", "carbon monoxide poisoning", "motion sickness", "Above 10 000–12 500 ft oxygen is needed."],
    ["Differential pressure is the difference between…", "cabin and outside pressure", "two engines", "fuel and oil", "pitot and static", "Structure limits the maximum differential."],
  ];
  const QFIRE = [
    ["Fire detection loops work by sensing a change in…", "resistance or capacitance with heat", "fuel flow", "air pressure only", "light", "Continuous-loop systems cover the whole zone."],
    ["Halon in engine fire extinguishers is being replaced because it…", "harms the ozone layer", "is too heavy", "is toxic to metal", "freezes", "Alternatives are being adopted."],
    ["A Class B fire involves…", "flammable liquids", "wood and paper", "electrical equipment", "metals", "Class C is electrical, Class D metals."],
    ["Engine fire handles typically…", "shut off fuel, hydraulics and bleed, and arm the extinguishers", "start the APU", "open the cowl", "lower the gear", "Then the bottles are discharged."],
    ["A thermal switch detector triggers when…", "a set temperature is reached at one spot", "smoke is seen", "pressure drops", "voltage rises", "Spot-type detectors."],
    ["Lavatory smoke detectors and waste-bin extinguishers are…", "required on transport aircraft", "optional", "only on cargo aircraft", "for crew only", "Required after accidents with lavatory fires."],
  ];

  ER.addTrainers("airframe", [
    { id: "af-struct", name: "Aircraft structures", desc: "Stresses, fuselage and wing parts.", gen: quiz(QSTRUCT) },
    { id: "af-rig", name: "Controls and rigging", desc: "Stability, controls, helicopters.", gen: quiz(QRIG) },
    { id: "af-fabric", name: "Fabric covering", desc: "Materials and inspection.", gen: quiz(QFAB) },
    { id: "af-metal", name: "Sheet metal and rivets", desc: "Alloys, rivets, bends.", gen: quiz(QMETAL) },
    { id: "af-bend", name: "Bend allowance", desc: "BA and setback for sheet metal.", gen() {
      const T = pick([0.020, 0.025, 0.032, 0.040, 0.050, 0.063]), R = pick([0.0625, 0.125, 0.1875, 0.25]), th = pick([45, 60, 90, 120]), k = pick(["ba", "sb"]);
      const BA = (Math.PI / 180) * (R + T / 2) * th;
      if (k === "ba" || th !== 90) return { q: `Bend allowance for ${T} in sheet, ${R} in bend radius, ${th}° bend (inches)?`, a: BA, unit: "in", tol: { abs: 0.002 }, ex: `BA = (π/180)(R + ½T)θ = 0.01745 × (${R} + ${T / 2}) × ${th} = ${fix(BA, 4)} in` };
      return { q: `Setback for a 90° bend in ${T} in sheet with a ${R} in radius (inches)?`, a: R + T, unit: "in", tol: { abs: 0.001 }, ex: `SB = K(R + T); K = 1 at 90°: ${fix(R + T, 4)} in` };
    } },
    { id: "af-rivet", name: "Rivet layout", desc: "Edge distance, pitch, number of rivets.", gen() {
      const d = pick([3, 4, 5, 6, 8]), k = pick(["ed", "pitch", "n"]);
      if (k === "ed") return { q: `Minimum edge distance for a ${d}/32 in rivet at 2D (inches)?`, a: 2 * d / 32, unit: "in", tol: { abs: 0.002 }, ex: `2 × ${d}/32 = ${fix(2 * d / 32, 4)} in` };
      if (k === "pitch") return { q: `Minimum rivet pitch for a ${d}/32 in rivet at 3D (inches)?`, a: 3 * d / 32, unit: "in", tol: { abs: 0.002 }, ex: `3 × ${d}/32 = ${fix(3 * d / 32, 4)} in` };
      const L = rf(3, 12, 1), p = 3 * d / 32, n = Math.floor((L - 4 * d / 32) / p) + 1;
      return { q: `How many ${d}/32 in rivets fit in one row along a ${L} in seam with 2D edge distance at each end and 3D pitch?`, a: n, tol: { abs: 0.1 }, ex: `Usable length ${fix(L - 4 * d / 32, 3)} in ÷ pitch ${fix(p, 4)} in → ${n - 1} gaps, so ${n} rivets.` };
    } },
    { id: "af-weld", name: "Welding", desc: "Flames, TIG, brazing.", gen: quiz(QWELD) },
    { id: "af-wood", name: "Wood structures", desc: "Spruce, grain, scarf joints.", gen: quiz(QWOOD) },
    { id: "af-comp", name: "Composites", desc: "Fibres, resins, repairs.", gen: quiz(QCOMP) },
    { id: "af-paint", name: "Painting and finishing", desc: "Primers, defects, markings.", gen: quiz(QPAINT) },
    { id: "af-elec", name: "Aircraft electrical systems", desc: "Generation, protection, wiring.", gen: quiz(QELEC) },
    { id: "af-wire", name: "Wiring calculations", desc: "Voltage drop and loads.", gen() {
      const k = pick(["drop", "load", "bus"]);
      if (k === "drop") { const I = ri(5, 60), L = ri(5, 60), r = pick([["AWG 20", 0.0101], ["AWG 16", 0.0040], ["AWG 12", 0.0016], ["AWG 10", 0.0010], ["AWG 8", 0.00064]]); const Vd = I * r[1] * L * 2; return { q: `${I} A flows ${L} ft out and ${L} ft back on ${r[0]} wire (${r[1]} Ω/ft). Voltage drop?`, a: Vd, unit: "V", ex: `V = IR = ${I} × ${r[1]} × ${2 * L} = ${sig(Vd)} V` }; }
      if (k === "load") { const V = pick([14, 28]), P = ri(20, 900); return { q: `A ${P} W load on a ${V} V bus draws what current?`, a: P / V, unit: "A", ex: `I = P/V = ${P}/${V} = ${sig(P / V)} A` }; }
      const n = ri(3, 6), loads = Array.from({ length: n }, () => ri(2, 25)); return { q: `Loads of ${loads.join(", ")} A on one bus. Total current?`, a: loads.reduce((a, b) => a + b, 0), unit: "A", ex: `Add them: ${loads.reduce((a, b) => a + b, 0)} A` };
    } },
    { id: "af-instr", name: "Aircraft instruments", desc: "Pitot-static, gyros, compass.", gen: quiz(QINSTR) },
    { id: "af-nav", name: "Communication and navigation", desc: "VOR, ILS, transponders, ELTs.", gen: quiz(QNAV) },
    { id: "af-hyd", name: "Hydraulics and pneumatics", desc: "Fluids, pumps, valves.", gen: quiz(QHYD) },
    { id: "af-hydcalc", name: "Hydraulic calculations", desc: "F = pA, and actuator volume.", gen() {
      const p = pick([1000, 1500, 3000, 5000]), d = pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), A = Math.PI * d * d / 4, k = pick(["F", "V"]);
      if (k === "F") return { q: `Force from a ${d} in bore actuator at ${p} psi (lb)?`, a: p * A, unit: "lb", ex: `F = pA = ${p} × π × ${d}²/4 = ${sig(p * A)} lb` };
      const s = rf(2, 20, 1); return { q: `Fluid volume to extend a ${d} in bore actuator by ${s} in (cubic inches)?`, a: A * s, unit: "in³", ex: `V = A × stroke = ${sig(A)} × ${s} = ${sig(A * s)} in³` };
    } },
    { id: "af-gear", name: "Landing gear", desc: "Struts, brakes, tyres.", gen: quiz(QGEAR) },
    { id: "af-fuel", name: "Fuel systems", desc: "Fuels, tanks, valves.", gen: quiz(QFUEL) },
    { id: "af-fuelcalc", name: "Fuel weight", desc: "Gallons, litres and pounds.", gen() {
      const k = pick(["avgas", "jet", "l"]);
      if (k === "avgas") { const g = ri(10, 120); return { q: `Weight of ${g} US gal of avgas at 6 lb/gal?`, a: g * 6, unit: "lb", ex: `${g} × 6 = ${g * 6} lb` }; }
      if (k === "jet") { const g = ri(100, 5000); return { q: `Weight of ${g} US gal of Jet A at 6.7 lb/gal?`, a: g * 6.7, unit: "lb", ex: `${g} × 6.7 = ${sig(g * 6.7)} lb` }; }
      const L = ri(200, 20000); return { q: `Mass of ${L} L of Jet A-1 (density 0.8 kg/L)?`, a: L * 0.8, unit: "kg", ex: `${L} × 0.8 = ${sig(L * 0.8)} kg` };
    } },
    { id: "af-ice", name: "Ice and rain protection", desc: "Boots, bleed air, heaters.", gen: quiz(QICE) },
    { id: "af-cabin", name: "Cabin environment", desc: "Pressurisation, air conditioning, oxygen.", gen: quiz(QCABIN) },
    { id: "af-fire", name: "Fire protection", desc: "Detection and extinguishing.", gen: quiz(QFIRE) },
  ]);
})();

// AC Power & Machines trainers (Kuphaldt, Lessons in Electric Circuits Vol. II).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
  const rE = (lo, hi) => pick(E12) * Math.pow(10, ri(lo, hi) - 1);
  const ohm = r => r >= 1e6 ? sig(r / 1e6) + " MΩ" : r >= 1e3 ? sig(r / 1e3) + " kΩ" : sig(r) + " Ω";
  const cap = c => c >= 1e-6 ? sig(c * 1e6) + " µF" : c >= 1e-9 ? sig(c * 1e9) + " nF" : sig(c * 1e12) + " pF";
  const ind = l => l >= 1 ? sig(l) + " H" : l >= 1e-3 ? sig(l * 1e3) + " mH" : sig(l * 1e6) + " µH";

  const QBASIC = [
    ["The RMS value of a sine wave is…", "0.707 × peak", "0.637 × peak", "peak", "2 × peak", "V_rms = V_peak/√2."],
    ["Average value of a full sine wave over one cycle is…", "zero", "0.637 × peak", "0.707 × peak", "peak", "The half-cycle average is 0.637 × peak."],
    ["UK mains is 230 V RMS. Its peak is about…", "325 V", "230 V", "460 V", "163 V", "230 × √2."],
    ["Frequency and period are related by…", "f = 1/T", "f = T", "f = 2πT", "f = T²", "50 Hz has a period of 20 ms."],
    ["In a purely inductive circuit, current…", "lags voltage by 90°", "leads voltage by 90°", "is in phase", "lags by 180°", "ELI the ICE man."],
    ["In a purely capacitive circuit, current…", "leads voltage by 90°", "lags by 90°", "is in phase", "is zero", "ICE: current before voltage in a capacitor."],
    ["Inductive reactance increases with…", "frequency", "resistance", "capacitance", "time", "X_L = 2πfL."],
    ["Capacitive reactance decreases as…", "frequency rises", "frequency falls", "voltage rises", "resistance rises", "X_C = 1/(2πfC)."],
    ["Impedance is measured in…", "ohms", "henries", "farads", "watts", "Z combines resistance and reactance."],
    ["j in AC circuit maths represents…", "a 90° rotation (√−1)", "current", "joules", "a constant", "Electrical engineers use j because i is current."],
  ];
  const QRES = [
    ["At resonance in a series LC circuit, impedance is…", "minimum (just R)", "maximum", "infinite", "zero always", "X_L and X_C cancel."],
    ["At resonance in an ideal parallel LC tank, impedance is…", "maximum (very high)", "minimum", "zero", "equal to R", "The tank currents circulate, drawing little from the source."],
    ["A high Q factor means…", "a sharp, narrow resonance", "a wide bandwidth", "high resistance in series", "no resonance", "Bandwidth = f₀/Q."],
    ["A low-pass filter passes…", "frequencies below its cutoff", "frequencies above its cutoff", "only DC", "a band in the middle", "Simple RC low-pass: R in series, C to ground."],
    ["At the cutoff frequency of a first-order filter, the output is…", "70.7% of the input (−3 dB)", "50%", "0%", "100%", "Half-power point."],
    ["A band-stop (notch) filter…", "rejects a narrow band of frequencies", "passes a narrow band", "passes all", "only passes DC", "Used to remove mains hum."],
    ["A square wave contains…", "the fundamental plus odd harmonics", "only one frequency", "even harmonics only", "no harmonics", "Fourier series: 1, 3, 5, 7…"],
  ];
  const QPOWER = [
    ["True power is measured in…", "watts", "VAR", "VA", "ohms", "Only resistance dissipates real power."],
    ["Reactive power is measured in…", "VAR", "watts", "VA", "joules", "Energy that sloshes back and forth."],
    ["Power factor equals…", "true power / apparent power", "apparent / true", "reactive / true", "voltage / current", "PF = cos φ."],
    ["Power factor correction for an inductive load adds…", "capacitors in parallel", "inductors in series", "resistors", "fuses", "The capacitor supplies the reactive current locally."],
    ["Low power factor is bad because it…", "increases line current for the same real power", "saves energy", "reduces voltage drop", "cools cables", "Extra current means more I²R loss."],
    ["Three-phase line voltage in a star (Y) system is…", "√3 × phase voltage", "equal to phase voltage", "3 × phase voltage", "phase voltage / √3", "400 V line from 230 V phase."],
    ["In a delta system, line current is…", "√3 × phase current", "equal to phase current", "3 × phase current", "zero", "Line voltage equals phase voltage."],
    ["Three-phase phase sequence determines…", "a motor's direction of rotation", "frequency", "voltage", "power factor", "Swap two lines to reverse a motor."],
  ];
  const QMACH = [
    ["A transformer works by…", "mutual induction between coils", "resistance", "capacitance", "permanent magnets", "Only changing current induces voltage, so it needs AC."],
    ["A step-up transformer has…", "more secondary turns than primary", "fewer secondary turns", "equal turns", "no secondary", "V_s/V_p = N_s/N_p."],
    ["Transformer eddy-current losses are reduced by…", "laminating the core", "a thicker core", "solid iron", "more turns", "Thin insulated sheets break the current loops."],
    ["Power is transmitted at high voltage to…", "reduce current and I²R losses", "make it safer", "increase frequency", "reduce insulation", "Same power, lower current."],
    ["An induction motor's rotor turns slightly slower than the field. This difference is…", "slip", "lag", "torque", "reactance", "Without slip no current is induced in the rotor."],
    ["Synchronous speed of a 4-pole motor on 50 Hz is…", "1500 rpm", "3000 rpm", "1000 rpm", "750 rpm", "n = 120f/p."],
    ["A squirrel-cage rotor has…", "bars shorted by end rings", "brushes and slip rings", "permanent magnets", "a commutator", "Robust and simple."],
    ["A synchronous motor runs at…", "exactly synchronous speed", "slightly less than synchronous", "any speed", "twice synchronous", "Its rotor locks to the rotating field."],
    ["Single-phase induction motors need a…", "starting winding or capacitor", "three-phase supply", "DC field", "brushes", "A single phase gives no rotating field by itself."],
    ["A current transformer (CT) is used to…", "measure large AC currents safely", "step up voltage", "store energy", "filter harmonics", "Never open-circuit a loaded CT."],
  ];
  const QTL = [
    ["Characteristic impedance of a transmission line depends on…", "its L and C per unit length", "its length", "the load", "the frequency only", "Z₀ = √(L/C) for a lossless line."],
    ["A line terminated in its characteristic impedance…", "has no reflections", "reflects everything", "is a short circuit", "has standing waves", "The load absorbs all the power."],
    ["A quarter-wave line shorted at the end looks like…", "an open circuit at the input", "a short", "a resistor", "a capacitor always", "Impedance inverts over λ/4."],
    ["Standing waves are caused by…", "reflections from a mismatched load", "a matched load", "DC", "losses", "SWR measures the mismatch."],
    ["Common coax impedances are…", "50 Ω and 75 Ω", "300 Ω and 600 Ω", "1 Ω", "1 kΩ", "50 Ω for RF, 75 Ω for video/TV."],
  ];

  ER.addTrainers("ac", [
    { id: "ac-rms", name: "RMS, peak and frequency", desc: "Sine wave values.", gen() {
      const k = pick(["rms", "peak", "pp", "T"]);
      if (k === "rms") { const Vp = ri(5, 400); return { q: `A sine wave has a peak of ${Vp} V. RMS value?`, a: Vp / Math.SQRT2, unit: "V", ex: `V_rms = V_p/√2 = ${sig(Vp / Math.SQRT2)} V` }; }
      if (k === "peak") { const V = pick([12, 24, 110, 120, 230, 240, 400]); return { q: `Peak value of a ${V} V RMS sine wave?`, a: V * Math.SQRT2, unit: "V", ex: `V_p = √2 × ${V} = ${sig(V * Math.SQRT2)} V` }; }
      if (k === "pp") { const V = ri(5, 240); return { q: `Peak-to-peak value of a ${V} V RMS sine wave?`, a: 2 * V * Math.SQRT2, unit: "V", ex: `V_pp = 2√2 × ${V} = ${sig(2 * V * Math.SQRT2)} V` }; }
      const f = pick([50, 60, 400, 1000, 2500, 10000]); return { q: `Period of a ${f} Hz signal in ms?`, a: 1000 / f, unit: "ms", ex: `T = 1/f = ${sig(1000 / f)} ms` };
    } },
    { id: "ac-react", name: "Reactance", desc: "X_L = 2πfL, X_C = 1/(2πfC).", gen() {
      const f = pick([50, 60, 400, 1000, 10000, 100000]), k = pick(["L", "C"]);
      if (k === "L") { const L = rE(-1, 1) * 1e-3; return { q: `Reactance of ${ind(L)} at ${f} Hz?`, a: 2 * Math.PI * f * L, unit: "Ω", ex: `X_L = 2πfL = 2π × ${f} × ${sig(L)} = ${sig(2 * Math.PI * f * L)} Ω` }; }
      const C = rE(-1, 3) * 1e-9; return { q: `Reactance of ${cap(C)} at ${f} Hz?`, a: 1 / (2 * Math.PI * f * C), unit: "Ω", ex: `X_C = 1/(2πfC) = ${sig(1 / (2 * Math.PI * f * C))} Ω` };
    } },
    { id: "ac-imp", name: "Series impedance", desc: "Z = √(R² + X²) and phase angle.", gen() {
      const R = rE(1, 3), X = rE(1, 3), k = pick(["Z", "ph", "I"]), Z = Math.hypot(R, X), ph = deg(Math.atan2(X, R));
      if (k === "Z") return { q: `Series R = ${ohm(R)} and X_L = ${ohm(X)}. Impedance magnitude?`, a: Z, unit: "Ω", ex: `Z = √(R² + X²) = ${ohm(Z)}` };
      if (k === "ph") return { q: `Series R = ${ohm(R)} and X_L = ${ohm(X)}. Phase angle (degrees)?`, a: ph, unit: "°", tol: { abs: 0.3 }, ex: `φ = atan(X/R) = ${fix(ph, 1)}°, current lagging` };
      const V = pick([12, 24, 120, 230]); return { q: `${V} V AC across series R = ${ohm(R)}, X_L = ${ohm(X)}. Current in mA?`, a: V / Z * 1000, unit: "mA", ex: `I = V/Z = ${V}/${sig(Z)} = ${sig(V / Z * 1000)} mA` };
    } },
    { id: "ac-complex", name: "Complex numbers", desc: "Polar ↔ rectangular.", gen() {
      const k = pick(["p2r", "r2p"]);
      if (k === "p2r") { const m = ri(2, 200), a = ri(-85, 85), part = pick(["real", "imaginary"]); const v = part === "real" ? m * Math.cos(rad(a)) : m * Math.sin(rad(a)); return { q: `${m}∠${a}° in rectangular form: the ${part} part?`, a: v, ex: `${m}(cos ${a}° + j sin ${a}°) = ${sig(m * Math.cos(rad(a)))} + j${sig(m * Math.sin(rad(a)))}` }; }
      const x = ri(-50, 50), y = ri(-50, 50); if (!x && !y) return this.gen(); return { q: `Magnitude of ${x} ${y < 0 ? "−" : "+"} j${Math.abs(y)}?`, a: Math.hypot(x, y), ex: `|z| = √(${x}² + ${y}²) = ${sig(Math.hypot(x, y))}, angle ${fix(deg(Math.atan2(y, x)), 1)}°` };
    } },
    { id: "ac-basics", name: "AC ideas", desc: "Waveforms, phase, reactance.", gen: quiz(QBASIC) },
    { id: "ac-reson", name: "Resonance", desc: "f₀ = 1/(2π√(LC)).", gen() {
      const L = rE(-1, 1) * 1e-3, C = rE(-1, 3) * 1e-9, f = 1 / (2 * Math.PI * Math.sqrt(L * C));
      return { q: `Resonant frequency of ${ind(L)} with ${cap(C)} (kHz)?`, a: f / 1000, unit: "kHz", ex: `f₀ = 1/(2π√(LC)) = ${sig(f / 1000)} kHz` };
    } },
    { id: "ac-filter", name: "RC and RL filters", desc: "Cutoff frequency.", gen() {
      const R = rE(2, 4), C = rE(-1, 3) * 1e-9, fc = 1 / (2 * Math.PI * R * C);
      return { q: `Cutoff frequency of an RC filter with R = ${ohm(R)} and C = ${cap(C)} (Hz)?`, a: fc, unit: "Hz", ex: `f_c = 1/(2πRC) = ${sig(fc)} Hz` };
    } },
    { id: "ac-resq", name: "Resonance and filters ideas", desc: "Q, bandwidth, harmonics.", gen: quiz(QRES) },
    { id: "ac-xfmr", name: "Transformers", desc: "Turns ratio, voltage and current.", gen() {
      const Np = ri(50, 2000), Ns = ri(20, 2000), Vp = pick([120, 230, 400, 11000]), k = pick(["V", "I", "n"]);
      const Vs = Vp * Ns / Np;
      if (k === "V") return { q: `A transformer has ${Np} primary turns and ${Ns} secondary turns. ${Vp} V in. Secondary voltage?`, a: Vs, unit: "V", ex: `V_s = V_p N_s/N_p = ${Vp} × ${Ns}/${Np} = ${sig(Vs)} V` };
      const Is = rf(0.5, 20, 1); if (k === "I") return { q: `Ideal transformer ${Np}:${Ns}. Secondary current ${Is} A. Primary current?`, a: Is * Ns / Np, unit: "A", ex: `I_p = I_s N_s/N_p = ${sig(Is * Ns / Np)} A` };
      const V2 = pick([6, 12, 24, 48]); return { q: `Turns ratio N_p/N_s to get ${V2} V from ${Vp} V?`, a: Vp / V2, ex: `N_p/N_s = V_p/V_s = ${sig(Vp / V2)}` };
    } },
    { id: "ac-3ph", name: "Three-phase", desc: "Star and delta, √3, power.", gen() {
      const k = pick(["line", "phase", "P"]);
      if (k === "line") { const Vp = pick([120, 220, 230, 240, 277]); return { q: `Star-connected supply, ${Vp} V per phase. Line voltage?`, a: Vp * Math.sqrt(3), unit: "V", ex: `V_L = √3 V_ph = ${sig(Vp * Math.sqrt(3))} V` }; }
      if (k === "phase") { const VL = pick([208, 400, 415, 480, 690]); return { q: `Star-connected, ${VL} V line voltage. Phase voltage?`, a: VL / Math.sqrt(3), unit: "V", ex: `V_ph = V_L/√3 = ${sig(VL / Math.sqrt(3))} V` }; }
      const VL = pick([400, 415, 480]), I = ri(5, 200), pf = rf(0.7, 1, 2); return { q: `Three-phase load: ${VL} V line, ${I} A line current, power factor ${pf}. True power (kW)?`, a: Math.sqrt(3) * VL * I * pf / 1000, unit: "kW", ex: `P = √3 V_L I_L cos φ = ${sig(Math.sqrt(3) * VL * I * pf / 1000)} kW` };
    } },
    { id: "ac-pf", name: "Power factor", desc: "P, Q, S and correction.", gen() {
      const S = ri(1, 500), pf = rf(0.5, 0.98, 2), k = pick(["P", "Q", "pf"]);
      const P = S * pf, Q = S * Math.sqrt(1 - pf * pf);
      if (k === "P") return { q: `Apparent power ${S} kVA at power factor ${pf}. True power?`, a: P, unit: "kW", ex: `P = S cos φ = ${sig(P)} kW` };
      if (k === "Q") return { q: `Apparent power ${S} kVA at power factor ${pf}. Reactive power?`, a: Q, unit: "kVAR", ex: `Q = S sin φ = ${S} × ${fix(Math.sqrt(1 - pf * pf), 3)} = ${sig(Q)} kVAR` };
      return { q: `A load uses ${sig(P)} kW and ${sig(Q)} kVAR. Power factor?`, a: pf, tol: { abs: 0.01 }, ex: `S = √(P² + Q²) = ${sig(S)} kVA; PF = P/S = ${pf}` };
    } },
    { id: "ac-powq", name: "Power and three-phase ideas", desc: "P, Q, S and polyphase.", gen: quiz(QPOWER) },
    { id: "ac-motor", name: "Motor speed and slip", desc: "n_s = 120f/p.", gen() {
      const f = pick([50, 60]), p = pick([2, 4, 6, 8]), ns = 120 * f / p, k = pick(["ns", "s"]);
      if (k === "ns") return { q: `Synchronous speed of a ${p}-pole motor on ${f} Hz (rpm)?`, a: ns, unit: "rpm", ex: `n_s = 120f/p = 120 × ${f}/${p} = ${ns} rpm` };
      const n = ns * (1 - rf(0.01, 0.06, 3)); return { q: `A ${p}-pole ${f} Hz induction motor runs at ${Math.round(n)} rpm. Slip (%)?`, a: 100 * (ns - Math.round(n)) / ns, unit: "%", tol: { abs: 0.1 }, ex: `s = (n_s − n)/n_s = (${ns} − ${Math.round(n)})/${ns} = ${fix(100 * (ns - Math.round(n)) / ns, 2)}%` };
    } },
    { id: "ac-machq", name: "Transformers and motors ideas", desc: "Induction, losses, motors.", gen: quiz(QMACH) },
    { id: "ac-tline", name: "Transmission lines", desc: "Z₀, reflections, wavelength.", gen() {
      const k = pick(["z0", "lam", "gam"]);
      if (k === "z0") { const L = rf(0.2, 0.6, 2), C = ri(40, 120); return { q: `A line has ${L} µH/m and ${C} pF/m. Characteristic impedance?`, a: Math.sqrt(L * 1e-6 / (C * 1e-12)), unit: "Ω", ex: `Z₀ = √(L/C) = ${sig(Math.sqrt(L * 1e-6 / (C * 1e-12)))} Ω` }; }
      if (k === "lam") { const f = pick([1, 10, 100, 433, 900]), vf = rf(0.66, 0.95, 2); return { q: `Wavelength in a cable at ${f} MHz with velocity factor ${vf} (m)?`, a: 3e8 * vf / (f * 1e6), unit: "m", ex: `λ = v/f = ${vf} × 3×10⁸/${f}×10⁶ = ${sig(3e8 * vf / (f * 1e6))} m` }; }
      const Z0 = pick([50, 75]), ZL = pick([25, 50, 75, 100, 150, 300]); return { q: `Reflection coefficient for a ${Z0} Ω line into a ${ZL} Ω load?`, a: (ZL - Z0) / (ZL + Z0), tol: { abs: 0.005 }, ex: `Γ = (Z_L − Z₀)/(Z_L + Z₀) = ${fix((ZL - Z0) / (ZL + Z0), 3)}` };
    } },
    { id: "ac-tlq", name: "Transmission line ideas", desc: "Matching and standing waves.", gen: quiz(QTL) },
  ]);
})();

// Electronics trainers (Kuphaldt, Lessons in Electric Circuits Vol. III: Semiconductors).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
  const rE = (lo, hi) => pick(E12) * Math.pow(10, ri(lo, hi) - 1);
  const ohm = r => r >= 1e6 ? sig(r / 1e6) + " MΩ" : r >= 1e3 ? sig(r / 1e3) + " kΩ" : sig(r) + " Ω";

  const QAMP = [
    ["Gain in decibels for a power ratio is…", "10 log(P_out/P_in)", "20 log(P_out/P_in)", "P_out/P_in", "log(P_in/P_out)", "Voltage gain in dB uses 20 log."],
    ["An active device can…", "control a larger power with a smaller signal", "only dissipate power", "store charge only", "generate energy from nothing", "Transistors and tubes are active; resistors are passive."],
    ["A gain of −3 dB means the power has…", "halved", "doubled", "dropped to zero", "tripled", "10 log(0.5) ≈ −3."],
    ["Cascaded stage gains in dB are…", "added", "multiplied", "divided", "averaged", "That's why dB is handy."],
  ];
  const QSS = [
    ["Silicon has how many valence electrons?", "4", "3", "5", "8", "Doping with 3- or 5-valent atoms makes P- or N-type."],
    ["N-type semiconductor is doped with…", "pentavalent atoms (e.g. phosphorus)", "trivalent atoms (e.g. boron)", "copper", "nothing", "The extra electron is a free carrier."],
    ["The majority carriers in P-type material are…", "holes", "electrons", "ions", "photons", "Trivalent dopants create holes."],
    ["The depletion region of a PN junction…", "has no free carriers", "is full of electrons", "conducts well", "only exists in metals", "Diffusion leaves fixed ions and a barrier potential."],
    ["The barrier potential of a silicon junction is about…", "0.7 V", "0.3 V", "1.5 V", "5 V", "Germanium is about 0.3 V."],
    ["Raising temperature in a semiconductor…", "lowers its resistance", "raises its resistance", "has no effect", "stops conduction", "More carriers are freed (negative temperature coefficient)."],
  ];
  const QDIODE = [
    ["A diode conducts when…", "forward biased above about 0.7 V (silicon)", "reverse biased", "at any voltage", "only with AC", "Anode positive with respect to cathode."],
    ["A Zener diode is used mainly as a…", "voltage reference/regulator", "rectifier", "light source", "amplifier", "It holds a steady reverse breakdown voltage."],
    ["A full-wave bridge rectifier uses…", "four diodes", "one diode", "two transistors", "a transformer only", "Two diodes conduct on each half-cycle."],
    ["The filter capacitor after a rectifier…", "smooths the ripple", "raises the frequency", "blocks DC", "acts as a fuse", "Larger C means less ripple."],
    ["An LED emits light when…", "forward biased", "reverse biased", "open circuit", "heated", "Electrons recombine with holes and release photons."],
    ["A clamper circuit…", "shifts a waveform's DC level", "cuts the peaks off", "rectifies", "amplifies", "A clipper cuts the peaks."],
    ["PIV (peak inverse voltage) is the…", "maximum reverse voltage a diode must withstand", "forward drop", "current rating", "LED colour", "Choose a diode rated above it."],
  ];
  const QBJT = [
    ["The three terminals of a BJT are…", "emitter, base, collector", "source, gate, drain", "anode, cathode, gate", "input, output, ground", "FETs have source, gate and drain."],
    ["In a BJT, a small base current controls a…", "larger collector current", "smaller collector current", "gate voltage", "base voltage only", "I_C = βI_B."],
    ["A BJT used as a switch operates in…", "cutoff and saturation", "the active region only", "breakdown", "reverse bias", "Fully off or fully on."],
    ["The common-emitter amplifier…", "inverts the signal and gives voltage gain", "has no gain", "is a voltage follower", "doesn't invert", "180° phase shift."],
    ["An emitter follower (common collector) has voltage gain of about…", "1", "β", "100", "0", "Used as a buffer: high input, low output impedance."],
    ["Voltage-divider bias is popular because it…", "makes the Q point stable against β changes", "uses no resistors", "needs no supply", "raises gain to infinity", "The base voltage is set by the divider."],
  ];
  const QFET = [
    ["A JFET is controlled by…", "gate-source voltage", "base current", "drain current", "temperature", "It's a voltage-controlled device."],
    ["A MOSFET's gate is…", "insulated from the channel by oxide", "connected directly", "a PN junction", "the drain", "Very high input impedance."],
    ["An enhancement-mode MOSFET is…", "normally off until gate voltage is applied", "normally on", "always on", "a diode", "Depletion mode is normally on."],
    ["MOSFETs are sensitive to…", "static discharge", "light", "magnetism", "humidity only", "The thin gate oxide can be punctured."],
    ["Pinch-off in a JFET is where…", "the channel narrows so drain current levels off", "the device fails", "the gate conducts", "current reverses", "I_D saturates at I_DSS when V_GS = 0."],
  ];
  const QTHY = [
    ["An SCR, once triggered, stays on until…", "current falls below the holding current", "the gate signal is removed", "voltage rises", "it cools", "It latches."],
    ["A TRIAC can conduct…", "in both directions", "in one direction only", "only DC", "never", "Used in AC dimmers and motor speed control."],
    ["A DIAC is often used to…", "trigger a TRIAC", "rectify", "amplify", "store energy", "It breaks over at a set voltage."],
    ["Phase-angle control varies power by…", "changing when in each half-cycle the device turns on", "changing frequency", "changing voltage", "adding resistance", "Later firing means less power."],
  ];
  const QOPAMP = [
    ["An ideal op-amp has…", "infinite gain and input impedance, zero output impedance", "unity gain", "zero input impedance", "no output", "Real op-amps come close."],
    ["With negative feedback, an op-amp drives its inputs to…", "the same voltage (virtual short)", "opposite voltages", "zero current output", "the supply rails", "Golden rules: V+ = V−, no input current."],
    ["A voltage follower has a gain of…", "1", "0", "−1", "infinity", "Output connected straight to inverting input."],
    ["A comparator op-amp circuit uses…", "no negative feedback", "negative feedback", "a capacitor in feedback", "a Zener", "Output swings to a rail."],
    ["An integrator has a…", "capacitor in the feedback path", "resistor in the feedback path", "diode", "inductor", "The output is proportional to the integral of the input."],
    ["Slew rate limits…", "how fast the output can change", "the DC gain", "input impedance", "noise", "Measured in V/µs."],
  ];
  const QPRAC = [
    ["A linear voltage regulator wastes power as…", "heat in the pass transistor", "light", "sound", "RF", "P = (V_in − V_out) × I."],
    ["A switching (switch-mode) supply is more efficient because…", "its transistor is fully on or off", "it uses no inductor", "it runs at 50 Hz", "it has no capacitor", "Little voltage across while conducting, little current while off."],
    ["Class A amplifiers conduct for…", "the full 360° of the signal", "180°", "less than 180°", "never", "Low distortion but poor efficiency."],
    ["Class B push-pull amplifiers suffer from…", "crossover distortion", "no distortion", "too much efficiency", "oscillation always", "Class AB biasing fixes it."],
    ["An oscillator needs positive feedback with a loop gain of…", "at least 1", "exactly 0", "less than 0.5", "−1", "Barkhausen criterion."],
  ];

  ER.addTrainers("semi", [
    { id: "sm-db", name: "Decibels", desc: "Power and voltage gain in dB.", gen() {
      const k = pick(["p", "v", "inv"]);
      if (k === "p") { const r = pick([2, 4, 10, 20, 50, 100, 1000, 0.5, 0.1]); return { q: `Power gain of ${r} in dB?`, a: 10 * Math.log10(r), unit: "dB", tol: { abs: 0.1 }, ex: `10 log ${r} = ${fix(10 * Math.log10(r), 2)} dB` }; }
      if (k === "v") { const r = pick([2, 5, 10, 31.6, 100, 0.5]); return { q: `Voltage gain of ${r} in dB?`, a: 20 * Math.log10(r), unit: "dB", tol: { abs: 0.1 }, ex: `20 log ${r} = ${fix(20 * Math.log10(r), 2)} dB` }; }
      const d = pick([3, 6, 10, 20, 30, 40]); return { q: `What power ratio is ${d} dB?`, a: 10 ** (d / 10), ex: `10^(${d}/10) = ${sig(10 ** (d / 10))}` };
    } },
    { id: "sm-amp", name: "Amplifier ideas", desc: "Gain and active devices.", gen: quiz(QAMP) },
    { id: "sm-ss", name: "Semiconductor theory", desc: "Doping, junctions, carriers.", gen: quiz(QSS) },
    { id: "sm-diode", name: "Diode circuits", desc: "Series resistor, LED current, ripple.", gen() {
      const k = pick(["led", "res", "rip"]);
      if (k === "led") { const Vs = pick([5, 9, 12, 24]), Vf = pick([1.8, 2.0, 2.2, 3.2]), I = pick([10, 15, 20]); return { q: `LED (V_f = ${Vf} V) at ${I} mA from ${Vs} V. Series resistor?`, a: (Vs - Vf) / (I / 1000), unit: "Ω", ex: `R = (V_s − V_f)/I = (${Vs} − ${Vf})/${I / 1000} = ${sig((Vs - Vf) / (I / 1000))} Ω` }; }
      if (k === "res") { const Vs = ri(3, 30), R = rE(2, 4); return { q: `A silicon diode in series with ${ohm(R)} across ${Vs} V (forward biased). Current in mA?`, a: (Vs - 0.7) / R * 1000, unit: "mA", ex: `I = (V − 0.7)/R = ${sig((Vs - 0.7) / R * 1000)} mA` }; }
      const I = rf(0.1, 3, 1), f = pick([50, 60]), C = pick([1000, 2200, 4700, 10000]); return { q: `Full-wave rectifier, ${f} Hz mains, load ${I} A, smoothing ${C} µF. Peak-to-peak ripple (V)?`, a: I / (2 * f * C * 1e-6), unit: "V", ex: `V_r ≈ I/(2fC) = ${I}/(2 × ${f} × ${C}×10⁻⁶) = ${sig(I / (2 * f * C * 1e-6))} V` };
    } },
    { id: "sm-zener", name: "Zener regulators", desc: "Series resistor and currents.", gen() {
      const Vin = pick([12, 15, 18, 24]), Vz = pick([5.1, 6.2, 9.1]), IL = ri(5, 50), Iz = ri(5, 20);
      return { q: `Zener regulator: ${Vin} V in, ${Vz} V Zener, ${IL} mA load, ${Iz} mA Zener current. Series resistor?`, a: (Vin - Vz) / ((IL + Iz) / 1000), unit: "Ω", ex: `R = (V_in − V_z)/(I_L + I_z) = ${fix(Vin - Vz, 2)}/${(IL + Iz) / 1000} = ${sig((Vin - Vz) / ((IL + Iz) / 1000))} Ω` };
    } },
    { id: "sm-diodeq", name: "Diode ideas", desc: "Rectifiers, Zeners, LEDs.", gen: quiz(QDIODE) },
    { id: "sm-bjt", name: "BJT calculations", desc: "β, switching, biasing.", gen() {
      const k = pick(["beta", "sw", "vce"]);
      if (k === "beta") { const b = ri(50, 300), IB = ri(5, 100); return { q: `A BJT with β = ${b} has ${IB} µA of base current. Collector current (mA)?`, a: b * IB / 1000, unit: "mA", ex: `I_C = βI_B = ${b} × ${IB} µA = ${sig(b * IB / 1000)} mA` }; }
      if (k === "sw") { const IC = ri(20, 500), b = ri(50, 200), Vin = pick([3.3, 5]); const IB = 5 * IC / b; return { q: `Switch a ${IC} mA load with a BJT (β = ${b}) from ${Vin} V logic, overdriving the base ×5. Base resistor?`, a: (Vin - 0.7) / (IB / 1000), unit: "Ω", ex: `I_B = 5 × ${IC}/${b} = ${sig(IB)} mA; R_B = (${Vin} − 0.7)/${sig(IB / 1000)} = ${sig((Vin - 0.7) / (IB / 1000))} Ω` }; }
      const Vcc = pick([9, 12, 15]), RC = rE(2, 3), IC = rf(0.5, Vcc / RC * 1000 * 0.9, 1); return { q: `V_CC = ${Vcc} V, R_C = ${ohm(RC)}, I_C = ${IC} mA. V_CE?`, a: Vcc - IC / 1000 * RC, unit: "V", ex: `V_CE = V_CC − I_C R_C = ${Vcc} − ${IC / 1000} × ${RC} = ${sig(Vcc - IC / 1000 * RC)} V` };
    } },
    { id: "sm-bjtq", name: "Transistor ideas", desc: "BJT regions and amplifiers.", gen: quiz(QBJT) },
    { id: "sm-fet", name: "FET ideas", desc: "JFETs and MOSFETs.", gen: quiz(QFET) },
    { id: "sm-jfet", name: "JFET current", desc: "Shockley's equation.", gen() {
      const Idss = ri(4, 20), Vp = -rf(2, 6, 1), Vgs = -rf(0, Math.abs(Vp) - 0.2, 1), I = Idss * (1 - Vgs / Vp) ** 2;
      return { q: `JFET: I_DSS = ${Idss} mA, V_P = ${Vp} V, V_GS = ${Vgs} V. Drain current (mA)?`, a: I, unit: "mA", ex: `I_D = I_DSS(1 − V_GS/V_P)² = ${Idss}(1 − ${Vgs}/${Vp})² = ${sig(I)} mA` };
    } },
    { id: "sm-thy", name: "Thyristor ideas", desc: "SCRs, TRIACs, DIACs.", gen: quiz(QTHY) },
    { id: "sm-opamp", name: "Op-amp gain", desc: "Inverting and non-inverting.", gen() {
      const Rf = rE(3, 5), Ri = rE(2, 4), k = pick(["inv", "non", "vo"]);
      if (k === "inv") return { q: `Inverting amplifier: R_f = ${ohm(Rf)}, R_in = ${ohm(Ri)}. Voltage gain?`, a: -Rf / Ri, ex: `A = −R_f/R_in = ${sig(-Rf / Ri)}` };
      if (k === "non") return { q: `Non-inverting amplifier: R_f = ${ohm(Rf)}, R_1 = ${ohm(Ri)}. Voltage gain?`, a: 1 + Rf / Ri, ex: `A = 1 + R_f/R_1 = ${sig(1 + Rf / Ri)}` };
      const Vin = rf(0.01, 0.5, 2); return { q: `Inverting amp, R_f = ${ohm(Rf)}, R_in = ${ohm(Ri)}, input ${Vin} V. Output (ignore saturation)?`, a: -Vin * Rf / Ri, unit: "V", ex: `V_out = −(R_f/R_in)V_in = ${sig(-Vin * Rf / Ri)} V` };
    } },
    { id: "sm-opq", name: "Op-amp ideas", desc: "Golden rules and circuits.", gen: quiz(QOPAMP) },
    { id: "sm-prac", name: "Practical circuit ideas", desc: "Regulators, amplifier classes, oscillators.", gen: quiz(QPRAC) },
    { id: "sm-reg", name: "Regulator power", desc: "Heat in a linear regulator.", gen() {
      const Vin = pick([9, 12, 15, 24]), Vo = pick([3.3, 5]), I = rf(0.05, 1.5, 2);
      return { q: `A linear regulator drops ${Vin} V to ${Vo} V at ${I} A. Power wasted as heat?`, a: (Vin - Vo) * I, unit: "W", ex: `P = (V_in − V_out) I = ${fix(Vin - Vo, 2)} × ${I} = ${sig((Vin - Vo) * I)} W; efficiency ${fix(100 * Vo / Vin, 0)}%` };
    } },
  ]);
})();

// Digital & Logic trainers (Kuphaldt, Lessons in Electric Circuits Vol. IV: Digital).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const bin = (n, w) => n.toString(2).padStart(w || 1, "0");
  const GATES = { AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b, XNOR: (a, b) => 1 - (a ^ b) };

  const QNUM = [
    ["Hexadecimal uses base…", "16", "8", "2", "10", "Digits 0–9 and A–F."],
    ["One hex digit represents how many bits?", "4", "8", "2", "16", "A nibble."],
    ["BCD stands for…", "binary-coded decimal", "base conversion digit", "bit count display", "byte carry digit", "Each decimal digit gets its own 4 bits."],
    ["Two's complement is used to represent…", "negative binary numbers", "fractions", "letters", "hex digits", "Invert the bits and add one."],
    ["An 8-bit unsigned number can hold values up to…", "255", "256", "127", "1024", "2⁸ − 1."],
    ["Overflow in signed addition happens when…", "the result is too large for the bit width", "a carry-in occurs", "the numbers are equal", "you add zero", "e.g. two positives giving a negative."],
  ];
  const QGATE = [
    ["A NAND gate output is 0 only when…", "all inputs are 1", "any input is 1", "all inputs are 0", "inputs differ", "NOT-AND."],
    ["An XOR gate outputs 1 when…", "the inputs differ", "both are 1", "both are 0", "always", "Exclusive OR."],
    ["NAND and NOR are called universal gates because…", "any logic function can be built from either one", "they are cheapest", "they are fastest", "they have three inputs", "You can make NOT, AND and OR from NANDs alone."],
    ["TTL logic normally runs from…", "5 V", "12 V", "3.3 V only", "24 V", "CMOS runs from 3 to 15 V or lower."],
    ["CMOS logic draws very little current when…", "it isn't switching", "it is switching", "it is hot", "outputs are high", "Static power is tiny."],
    ["An open-collector output…", "can only pull low; it needs a pull-up resistor", "can only pull high", "is always high", "is tri-state", "Used for wired-AND buses."],
    ["A tri-state output has states 0, 1 and…", "high impedance (disconnected)", "2", "undefined", "−1", "Lets many devices share a bus."],
    ["Fan-out is…", "how many inputs one output can drive", "the number of gate inputs", "heat output", "speed", "Exceed it and logic levels fail."],
  ];
  const QBOOL = [
    ["De Morgan: NOT(A AND B) equals…", "(NOT A) OR (NOT B)", "(NOT A) AND (NOT B)", "A OR B", "A AND B", "Break the bar, change the sign."],
    ["A + 1 in Boolean algebra equals…", "1", "A", "0", "A + A", "OR with 1 is always 1."],
    ["A · A̅ equals…", "0", "1", "A", "A̅", "A thing and its complement can't both be true."],
    ["A + AB simplifies to…", "A", "B", "AB", "A + B", "Absorption."],
    ["In a Karnaugh map, adjacent cells differ by…", "one variable", "two variables", "nothing", "all variables", "Gray-code ordering."],
    ["K-map groups must contain…", "a power of 2 cells (1, 2, 4, 8…)", "any number of cells", "exactly 3 cells", "odd numbers", "Bigger groups give simpler terms."],
    ["A 'don't care' cell can be treated as…", "0 or 1, whichever helps", "always 1", "always 0", "an error", "Shown as X or d."],
    ["Sum-of-products form is a…", "set of AND terms ORed together", "set of OR terms ANDed together", "single gate", "truth table", "Product-of-sums is the reverse."],
  ];
  const QRELAY = [
    ["In ladder logic, rungs are drawn between…", "two vertical power rails", "two horizontal lines", "two relays", "the PLC and the PC", "L1 and L2 (or + and −)."],
    ["A normally open (NO) contact…", "closes when the coil is energised", "opens when energised", "is always closed", "is a fuse", "Normally means de-energised state."],
    ["A seal-in (latching) circuit uses…", "a contact from the coil in parallel with the start button", "two coils", "a fuse", "a timer only", "The coil keeps itself on after the button is released."],
    ["Interlocks in motor control stop…", "forward and reverse contactors closing together", "the motor starting", "overload", "lights", "Each contactor's NC contact is in the other's circuit."],
    ["A time-delay relay with TON behaviour…", "closes its contact after a delay when energised", "opens instantly", "never closes", "counts pulses", "On-delay timer."],
    ["Switch bounce is…", "rapid on-off chatter as contacts close", "the switch breaking", "a slow switch", "noise in relays only", "Debounce with RC filters, flip-flops or software."],
  ];
  const QSEQ = [
    ["A flip-flop stores…", "one bit", "one byte", "an analogue voltage", "nothing", "The basic memory cell."],
    ["An SR latch's invalid state is…", "S = 1 and R = 1 (for a NOR latch)", "S = 0, R = 0", "S = 1, R = 0", "S = 0, R = 1", "Both outputs would be forced the same."],
    ["A D flip-flop copies D to Q…", "on the clock edge", "continuously", "never", "when Q is 1", "Edge-triggered storage."],
    ["A JK flip-flop with J = K = 1…", "toggles on each clock", "resets", "sets", "holds", "Used to build counters."],
    ["A ripple counter's main drawback is…", "propagation delay adding up through stages", "it can't count", "it needs no clock", "it uses too few flip-flops", "Synchronous counters clock all stages together."],
    ["A shift register moves data…", "one position per clock pulse", "randomly", "only at power-up", "two bits at once always", "Used for serial ↔ parallel conversion."],
    ["A 555 timer in astable mode produces…", "a continuous square wave", "one pulse", "DC", "a sine wave", "Monostable gives a single timed pulse."],
    ["A mod-10 counter counts…", "0 to 9 then resets", "0 to 10", "0 to 15", "in tens", "Decade counter."],
  ];
  const QDAC = [
    ["The resolution of an n-bit ADC is…", "full scale / 2ⁿ", "full scale × n", "2n", "n/full scale", "More bits, smaller steps."],
    ["A successive-approximation ADC…", "tests each bit from MSB down", "counts up from zero every time", "uses no DAC", "is the slowest type", "n steps for n bits."],
    ["A flash ADC is…", "the fastest, using a comparator per level", "the slowest", "single-comparator", "only 1-bit", "2ⁿ − 1 comparators."],
    ["The Nyquist rate requires sampling at…", "more than twice the highest frequency", "the same frequency", "half the frequency", "10 Hz", "Otherwise aliasing occurs."],
    ["Aliasing is prevented by…", "an anti-aliasing low-pass filter before the ADC", "a high-pass filter after", "more bits", "a faster CPU", "Remove frequencies above half the sample rate."],
    ["An R-2R ladder is a type of…", "DAC", "ADC", "counter", "memory", "Only two resistor values needed."],
  ];
  const QCOMMS = [
    ["Serial communication sends bits…", "one after another on one line", "all at once on many lines", "as analogue voltages", "only wirelessly", "Parallel uses many lines."],
    ["Baud rate is…", "symbols per second", "bytes per minute", "voltage", "bits per byte", "For simple binary signalling it equals bits per second."],
    ["RS-232 uses…", "single-ended voltages relative to ground", "differential pairs", "light", "current loops only", "RS-485 is differential and longer range."],
    ["A parity bit detects…", "single-bit errors", "all errors", "no errors", "lost packets", "Even or odd parity."],
    ["Half-duplex means…", "both directions, but one at a time", "one direction only", "both directions at once", "no communication", "Full duplex is simultaneous."],
    ["RAM is…", "volatile read/write memory", "permanent memory", "read-only", "magnetic tape", "Loses data without power."],
    ["EEPROM and flash memory are…", "non-volatile and electrically erasable", "volatile", "write-once", "mechanical", "Keep data with no power."],
    ["The ALU in a CPU…", "performs arithmetic and logic operations", "stores programs", "fetches instructions only", "drives the display", "Arithmetic Logic Unit."],
    ["A look-up table (LUT) can replace logic by…", "storing outputs at each input address", "using relays", "adding gates", "averaging", "Memory as a function generator; FPGAs use them."],
  ];

  ER.addTrainers("digital", [
    { id: "dg-conv", name: "Number conversions", desc: "Binary, decimal, hex, octal.", gen() {
      const n = ri(1, 255), k = pick(["d2b", "b2d", "d2h", "h2d", "d2o"]), h = n.toString(16).toUpperCase();
      if (k === "d2b") return { q: `Convert ${n} to binary.`, accept: [bin(n), bin(n, 8)], ex: `${n} = ${bin(n, 8)}₂` };
      if (k === "b2d") return { q: `Convert ${bin(n, 8)}₂ to decimal.`, a: n, ex: `Add the place values: ${n}` };
      if (k === "d2h") return { q: `Convert ${n} to hexadecimal.`, accept: [h, "0x" + h, h.padStart(2, "0")], ex: `${n} = 0x${h.padStart(2, "0")}` };
      if (k === "h2d") return { q: `Convert 0x${h} to decimal.`, a: n, ex: `0x${h} = ${n}` };
      return { q: `Convert ${n} to octal.`, accept: [n.toString(8)], ex: `${n} = ${n.toString(8)}₈` };
    } },
    { id: "dg-arith", name: "Binary arithmetic", desc: "Addition and two's complement.", gen() {
      const k = pick(["add", "tc", "tcv"]);
      if (k === "add") { const a = ri(1, 120), b = ri(1, 120); return { q: `Add ${bin(a, 8)} + ${bin(b, 8)} (give the binary result).`, accept: [bin(a + b), bin(a + b, 8)], ex: `${a} + ${b} = ${a + b} = ${bin(a + b, 8)}` }; }
      if (k === "tc") { const n = ri(1, 127); return { q: `8-bit two's complement of −${n}?`, accept: [bin(256 - n, 8)], ex: `${bin(n, 8)} → invert → add 1 → ${bin(256 - n, 8)}` }; }
      const v = ri(128, 255); return { q: `Value of the signed 8-bit number ${bin(v, 8)}?`, a: v - 256, ex: `MSB is 1, so it's negative: ${v} − 256 = ${v - 256}` };
    } },
    { id: "dg-numq", name: "Number system ideas", desc: "Bases, BCD, complements.", gen: quiz(QNUM) },
    { id: "dg-gate", name: "Gate outputs", desc: "Evaluate logic gates.", gen() {
      const g = pick(Object.keys(GATES)), a = ri(0, 1), b = ri(0, 1);
      return { q: `Output of a 2-input ${g} gate with A = ${a}, B = ${b}?`, a: GATES[g](a, b), tol: { abs: 0.1 }, ex: `${g}(${a}, ${b}) = ${GATES[g](a, b)}` };
    } },
    { id: "dg-expr", name: "Evaluate expressions", desc: "Boolean expressions with values.", gen() {
      const A = ri(0, 1), B = ri(0, 1), C = ri(0, 1), n = x => 1 - x;
      const E = pick([["A·B + C", (A & B) | C], ["(A + B)·C̅", (A | B) & n(C)], ["A̅·B + A·C", (n(A) & B) | (A & C)], ["A ⊕ B ⊕ C", A ^ B ^ C], ["(A·B)̅ + B·C", n(A & B) | (B & C)], ["A·(B + C̅)", A & (B | n(C))]]);
      return { q: `Evaluate ${E[0]} for A = ${A}, B = ${B}, C = ${C}.`, a: E[1], tol: { abs: 0.1 }, ex: `Substitute and work inside out: result ${E[1]}.` };
    } },
    { id: "dg-gateq", name: "Gate ideas", desc: "Gate types and logic families.", gen: quiz(QGATE) },
    { id: "dg-bool", name: "Boolean algebra", desc: "Laws and K-maps.", gen: quiz(QBOOL) },
    { id: "dg-ladder", name: "Relays and ladder logic", desc: "Contacts, seal-in, interlocks.", gen: quiz(QRELAY) },
    { id: "dg-seq", name: "Flip-flops and counters", desc: "Latches, counters, registers.", gen: quiz(QSEQ) },
    { id: "dg-count", name: "Counter maths", desc: "Modulus, states, frequency division.", gen() {
      const k = pick(["ff", "div", "max"]);
      if (k === "ff") { const m = ri(3, 200); return { q: `Minimum number of flip-flops for a mod-${m} counter?`, a: Math.ceil(Math.log2(m)), ex: `2ⁿ ≥ ${m} → n = ${Math.ceil(Math.log2(m))}` }; }
      if (k === "div") { const f = ri(1, 50) * 100, n = ri(2, 8); return { q: `A ${f} Hz clock drives a ${n}-stage binary ripple counter. Frequency at the last output?`, a: f / 2 ** n, unit: "Hz", ex: `Each stage halves it: ${f}/2^${n} = ${sig(f / 2 ** n)} Hz` }; }
      const n = ri(2, 12); return { q: `Highest count of a ${n}-bit binary counter?`, a: 2 ** n - 1, ex: `2^${n} − 1 = ${2 ** n - 1}` };
    } },
    { id: "dg-555", name: "555 timer", desc: "Astable frequency and duty.", gen() {
      const R1 = pick([1, 2.2, 4.7, 10, 22]) * 1000, R2 = pick([4.7, 10, 22, 47, 100]) * 1000, C = pick([10, 22, 47, 100]) * 1e-9, k = pick(["f", "d"]);
      const f = 1.44 / ((R1 + 2 * R2) * C);
      if (k === "f") return { q: `555 astable: R1 = ${R1 / 1000} kΩ, R2 = ${R2 / 1000} kΩ, C = ${C * 1e9} nF. Frequency?`, a: f, unit: "Hz", ex: `f = 1.44/((R1 + 2R2)C) = ${sig(f)} Hz` };
      return { q: `555 astable: R1 = ${R1 / 1000} kΩ, R2 = ${R2 / 1000} kΩ. Duty cycle (%)?`, a: 100 * (R1 + R2) / (R1 + 2 * R2), unit: "%", tol: { abs: 0.3 }, ex: `D = (R1 + R2)/(R1 + 2R2) = ${fix(100 * (R1 + R2) / (R1 + 2 * R2), 1)}%` };
    } },
    { id: "dg-adc", name: "ADC and DAC maths", desc: "Resolution, codes, sampling.", gen() {
      const n = pick([8, 10, 12, 16]), V = pick([3.3, 5, 10]), k = pick(["res", "code", "volt", "nyq"]);
      const step = V / 2 ** n;
      if (k === "res") return { q: `Step size of a ${n}-bit ADC with ${V} V full scale (mV)?`, a: step * 1000, unit: "mV", ex: `V/2ⁿ = ${V}/${2 ** n} = ${sig(step * 1000)} mV` };
      if (k === "code") { const vin = +(Math.random() * V).toFixed(2); return { q: `${n}-bit ADC, ${V} V full scale. Output code (decimal) for ${vin} V?`, a: Math.floor(vin / step), tol: { abs: 1.1 }, ex: `code = floor(${vin}/${sig(step)}) = ${Math.floor(vin / step)}` }; }
      if (k === "volt") { const c = ri(0, 2 ** n - 1); return { q: `${n}-bit DAC with ${V} V reference. Output for code ${c}?`, a: c * step, unit: "V", ex: `V = code × V_ref/2ⁿ = ${c} × ${sig(step)} = ${sig(c * step)} V` }; }
      const f = pick([3, 4, 8, 15, 20]); return { q: `Minimum sampling rate for a ${f} kHz signal (kHz)?`, a: 2 * f, unit: "kHz", ex: `Nyquist: more than 2 × ${f} = ${2 * f} kHz` };
    } },
    { id: "dg-adcq", name: "Conversion ideas", desc: "ADC types, Nyquist, DACs.", gen: quiz(QDAC) },
    { id: "dg-comms", name: "Communication, memory and computing", desc: "Serial links, memory types, CPUs.", gen: quiz(QCOMMS) },
    { id: "dg-mem", name: "Memory size", desc: "Address lines and capacity.", gen() {
      const a = ri(8, 32), w = pick([1, 4, 8, 16, 32]), k = pick(["loc", "bits"]);
      if (k === "loc") return { q: `How many locations can ${a} address lines select?`, a: 2 ** a, ex: `2^${a} = ${(2 ** a).toLocaleString("en-GB")}` };
      return { q: `A memory has ${a} address lines and ${w}-bit words. Total size in kilobits (1 kb = 1024 bits)?`, a: 2 ** a * w / 1024, unit: "kb", ex: `2^${a} × ${w} = ${(2 ** a * w).toLocaleString("en-GB")} bits = ${sig(2 ** a * w / 1024)} kb` };
    } },
  ]);
})();

// Instrumentation & Control trainers (Kuphaldt, Lessons in Industrial Instrumentation).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  const QINTRO = [
    ["The standard analogue instrument signal is…", "4–20 mA", "0–10 A", "0–230 V", "1–5 A", "A live zero at 4 mA lets you spot a broken wire."],
    ["The 3–15 psi signal standard is used in…", "pneumatic instruments", "electronic transmitters", "fieldbus", "thermocouples", "20% of 15 psi gives the live zero."],
    ["PV, SP and MV stand for…", "process variable, setpoint, manipulated variable", "pressure, speed, mass", "power, signal, meter", "primary, secondary, manual", "The controller compares PV with SP and adjusts MV."],
    ["A transmitter…", "converts a measurement into a standard signal", "controls the process", "is a valve", "stores data", "e.g. pressure → 4–20 mA."],
    ["The final control element is usually a…", "control valve", "transmitter", "recorder", "thermocouple", "It changes the process (flow, heat, etc.)."],
    ["A P&ID shows…", "piping, instruments and control loops", "wiring terminals only", "the plant's cost", "maintenance schedules", "Piping and Instrumentation Diagram."],
    ["In ISA tag 'FIC-101', the letters mean…", "Flow Indicating Controller", "Fuel Ignition Control", "Field Instrument Channel", "Fixed Integral Constant", "First letter = measured variable."],
    ["In ISA tags, 'T' as the first letter means…", "temperature", "transmitter", "time", "torque", "As a later letter T means transmitter."],
    ["A loop diagram shows…", "every wire and terminal in one control loop", "the plant layout", "the control strategy only", "pipe sizes", "Used for wiring and troubleshooting."],
    ["HART communication…", "superimposes a digital signal on a 4–20 mA loop", "replaces 4–20 mA wiring", "uses fibre optics", "is pneumatic", "FSK at 1200/2200 Hz."],
  ];
  const QDISC = [
    ["A discrete (on/off) sensor's 'normal' state means…", "its state with no stimulus present", "its usual operating state", "on", "off", "e.g. a normally open pressure switch at low pressure."],
    ["A proximity sensor detects…", "nearby objects without contact", "pressure", "temperature", "flow", "Inductive for metal, capacitive for most materials."],
    ["A sinking (NPN) sensor output…", "switches the load to ground", "switches the load to +V", "outputs 4–20 mA", "is pneumatic", "Sourcing (PNP) switches to +V."],
    ["A PLC scan cycle is…", "read inputs, execute program, write outputs", "random", "outputs first", "only on demand", "Repeats every few milliseconds."],
    ["In PLC ladder, an XIC instruction is true when…", "the bit is 1", "the bit is 0", "the input is broken", "the scan ends", "Examine If Closed."],
    ["A PLC TON timer…", "turns its done bit on after the preset time with the rung true", "counts pulses", "resets at power-up only", "inverts inputs", "On-delay."],
    ["A motor starter's overload relay protects against…", "sustained overcurrent", "short circuits only", "low voltage", "high speed", "Thermal or electronic heaters trip it."],
    ["A solenoid valve is a…", "discrete (on/off) control element", "modulating valve", "sensor", "transmitter", "An electromagnet opens or closes it."],
  ];
  const QANA = [
    ["A loop-powered transmitter gets its power from…", "the 4–20 mA loop itself", "a separate mains supply", "a battery always", "the PLC output", "Two-wire transmitters."],
    ["A 250 Ω resistor in a 4–20 mA loop gives…", "1–5 V", "0–10 V", "4–20 V", "0–5 V", "V = IR."],
    ["A pneumatic flapper-nozzle mechanism…", "converts small motion into a pressure change", "measures temperature", "drives motors", "is electrical", "Basis of pneumatic instruments."],
    ["An I/P transducer converts…", "current to pneumatic pressure", "pressure to current", "voltage to current", "flow to pressure", "Drives pneumatic valves from a 4–20 mA signal."],
    ["Calibration 'zero' adjusts the…", "output at the lowest range value", "slope of the response", "linearity", "noise", "Span adjusts the slope."],
    ["An 'as-found' record during calibration documents…", "the instrument's errors before adjustment", "after adjustment", "the purchase date", "the operator", "As-left records the result after adjustment."],
    ["Hysteresis error shows as…", "different readings going up and going down", "a constant offset", "a wrong slope", "random noise", "Often from friction or backlash."],
  ];
  const QMEAS = [
    ["A manometer measures pressure from…", "the height of a liquid column", "electrical resistance", "a spring", "temperature", "p = ρgh."],
    ["A Bourdon tube…", "straightens as internal pressure rises", "bends inward", "melts", "is a temperature sensor", "Classic pressure gauge element."],
    ["Differential-pressure level measurement uses…", "the hydrostatic head of the liquid", "ultrasound", "radar", "floats only", "h = Δp/(ρg)."],
    ["Radar and ultrasonic level sensors use…", "echo time of flight", "pressure", "weight", "conductivity", "Distance = speed × time / 2."],
    ["A thermocouple produces a voltage from…", "the junction of two dissimilar metals (Seebeck effect)", "resistance change", "light", "pressure", "Needs cold-junction compensation."],
    ["An RTD (e.g. Pt100) measures temperature by…", "resistance change of platinum", "voltage generated", "expansion of liquid", "infrared", "100 Ω at 0 °C."],
    ["An orifice plate flowmeter: flow is proportional to…", "√(Δp)", "Δp", "Δp²", "1/Δp", "So a square-root extractor is needed."],
    ["A magnetic flowmeter needs the fluid to be…", "electrically conductive", "a gas", "clean oil", "non-conductive", "Faraday's law: V = BLv."],
    ["Coriolis flowmeters measure…", "mass flow directly", "volume only", "level", "pressure", "Also give density."],
    ["A turbine flowmeter's pulse frequency is proportional to…", "volumetric flow rate", "pressure", "temperature", "density", "K-factor in pulses per unit volume."],
  ];
  const QVALVE = [
    ["A fail-closed (air-to-open) valve on air loss…", "closes", "opens", "stays where it is", "vibrates", "Chosen for safety."],
    ["A valve positioner…", "makes the valve stem match the control signal accurately", "measures flow", "replaces the actuator", "is a safety valve", "It overcomes friction and pressure forces."],
    ["Cavitation in a control valve occurs when…", "pressure drops below vapour pressure then recovers", "the valve is fully open", "flow stops", "the fluid is a gas", "Bubbles collapse and erode the trim."],
    ["Flow coefficient Cv is…", "US gal/min of water at 1 psi drop", "the valve's diameter", "pressure rating", "stem travel", "Q = Cv√(ΔP/SG)."],
    ["An equal-percentage valve characteristic…", "gives the same % flow change for each equal step in travel", "is linear", "opens quickly", "never closes", "Common in process control."],
    ["Variable-frequency drives control motor speed by…", "varying output frequency (and voltage)", "adding resistance", "changing poles", "reducing current only", "V/Hz control."],
  ];
  const QCTRL = [
    ["Proportional-only control usually leaves a…", "steady-state offset", "perfect result", "oscillation always", "zero gain", "Integral action removes it."],
    ["Integral action responds to…", "the accumulated error over time", "the rate of change of error", "the setpoint only", "noise", "Too much causes overshoot and oscillation."],
    ["Derivative action responds to…", "the rate of change of the error or PV", "the total error", "the setpoint", "the valve position", "Adds damping; amplifies noise."],
    ["A direct-acting controller…", "increases output as PV rises", "decreases output as PV rises", "has no output", "is manual only", "Choose action so the loop is negative feedback."],
    ["Proportional band (%) relates to gain by…", "PB = 100/K_p", "PB = K_p", "PB = 100 × K_p", "PB = K_p²", "Small PB means high gain."],
    ["Dead time in a process is…", "a delay before the PV starts to respond", "valve friction", "the setpoint", "noise", "Hard to control; limits gain."],
    ["Cascade control uses…", "a primary controller setting the setpoint of a secondary loop", "two valves in series", "feedforward only", "manual mode", "The inner loop fixes fast disturbances."],
    ["Feedforward control acts on…", "a measured disturbance before it affects the PV", "the PV error", "the output only", "nothing", "Usually combined with feedback."],
    ["Ratio control keeps…", "one flow in proportion to another", "temperature constant", "level constant", "pressure zero", "e.g. fuel to air."],
    ["The Ziegler–Nichols method is used for…", "tuning PID controllers", "calibrating transmitters", "sizing valves", "wiring loops", "Ultimate gain and period."],
  ];
  const QSAFE = [
    ["A Safety Instrumented System (SIS)…", "is separate from the basic control system", "replaces the controller", "is a valve", "is optional", "Independent layer of protection."],
    ["SIL stands for…", "Safety Integrity Level", "Standard Instrument Loop", "Signal Input Level", "System Interlock Logic", "SIL 1–4; higher is more reliable."],
    ["Intrinsic safety works by…", "limiting energy so it can't ignite a hazardous atmosphere", "a flameproof box", "purging with air", "using no electricity", "Barriers limit voltage and current."],
    ["A hazardous area Zone 0 has…", "explosive gas present continuously or for long periods", "no gas", "gas rarely", "only dust", "Zone 1 likely, Zone 2 unlikely."],
    ["2-out-of-3 (2oo3) voting…", "trips when any two of three sensors agree", "needs all three", "uses one sensor", "never trips", "Balances safety and false trips."],
    ["A rupture disc is a…", "one-time pressure relief device", "flow sensor", "valve positioner", "thermocouple", "Bursts at its rated pressure."],
  ];

  ER.addTrainers("inst", [
    { id: "in-ma", name: "4–20 mA scaling", desc: "Signal ↔ process value.", gen() {
      const lo = pick([0, 0, 50, -20, 100]), span = pick([100, 200, 250, 500, 1000, 150]), hi = lo + span, unit = pick(["°C", "kPa", "L/min", "%", "m³/h"]), k = pick(["toI", "toPV", "pct"]);
      if (k === "toI") { const pv = +(lo + Math.random() * span).toFixed(1); const I = 4 + 16 * (pv - lo) / span; return { q: `A transmitter ranged ${lo}–${hi} ${unit} reads ${pv} ${unit}. Loop current?`, a: I, unit: "mA", tol: { abs: 0.03 }, ex: `I = 4 + 16 × (${pv} − ${lo})/${span} = ${fix(I, 3)} mA` }; }
      if (k === "toPV") { const I = rf(4, 20, 2); return { q: `A ${lo}–${hi} ${unit} transmitter sends ${I} mA. Process value?`, a: lo + span * (I - 4) / 16, unit, ex: `PV = ${lo} + ${span} × (${I} − 4)/16 = ${sig(lo + span * (I - 4) / 16)} ${unit}` }; }
      const I = rf(4, 20, 2); return { q: `${I} mA is what percent of range?`, a: 100 * (I - 4) / 16, unit: "%", tol: { abs: 0.2 }, ex: `(${I} − 4)/16 × 100 = ${fix(100 * (I - 4) / 16, 2)}%` };
    } },
    { id: "in-psi", name: "3–15 psi scaling", desc: "Pneumatic signals.", gen() {
      const pct = ri(0, 100), k = pick(["toP", "toPct"]);
      if (k === "toP") return { q: `What pneumatic signal (psi) is ${pct}% of range?`, a: 3 + 12 * pct / 100, unit: "psi", tol: { abs: 0.05 }, ex: `3 + 12 × ${pct}/100 = ${fix(3 + 12 * pct / 100, 2)} psi` };
      const p = rf(3, 15, 1); return { q: `${p} psi is what % of a 3–15 psi range?`, a: 100 * (p - 3) / 12, unit: "%", tol: { abs: 0.2 }, ex: `(${p} − 3)/12 × 100 = ${fix(100 * (p - 3) / 12, 1)}%` };
    } },
    { id: "in-intro", name: "Instrumentation basics", desc: "Signals, loops, tags, documents.", gen: quiz(QINTRO) },
    { id: "in-disc", name: "Discrete devices and PLCs", desc: "Switches, sensors, ladder, timers.", gen: quiz(QDISC) },
    { id: "in-ana", name: "Analogue and pneumatic instruments", desc: "Transmitters, I/P, calibration.", gen: quiz(QANA) },
    { id: "in-cal", name: "Calibration error", desc: "Error as % of span.", gen() {
      const lo = 0, span = pick([100, 200, 250, 500]), pv = ri(0, span), I = 4 + 16 * pv / span, err = rf(-0.3, 0.3, 2), Im = I + err;
      return { q: `Calibrating a 0–${span} kPa transmitter: input ${pv} kPa, ideal ${fix(I, 2)} mA, measured ${fix(Im, 2)} mA. Error as % of span?`, a: 100 * err / 16, unit: "%", tol: { abs: 0.03 }, ex: `(${fix(Im, 2)} − ${fix(I, 2)})/16 × 100 = ${fix(100 * err / 16, 3)}%` };
    } },
    { id: "in-press", name: "Pressure and level", desc: "Hydrostatic head and units.", gen() {
      const k = pick(["h", "lvl", "conv"]);
      if (k === "h") { const h = rf(0.5, 20, 1), sg = pick([1, 0.8, 1.2, 0.7]); return { q: `Pressure at the bottom of ${h} m of liquid with SG ${sg} (kPa)?`, a: 1000 * sg * 9.81 * h / 1000, unit: "kPa", ex: `p = ρgh = ${1000 * sg} × 9.81 × ${h} = ${sig(sg * 9.81 * h)} kPa` }; }
      if (k === "lvl") { const dp = rf(5, 150, 1), sg = pick([1, 0.85, 1.1]); return { q: `A DP transmitter reads ${dp} kPa on a tank of SG ${sg}. Liquid level (m)?`, a: dp / (sg * 9.81), unit: "m", ex: `h = Δp/(ρg) = ${dp}/(${sg} × 9.81) = ${sig(dp / (sg * 9.81))} m` }; }
      const p = ri(5, 500); return { q: `Convert ${p} psi to kPa.`, a: p * 6.895, unit: "kPa", ex: `${p} × 6.895 = ${sig(p * 6.895)} kPa` };
    } },
    { id: "in-temp", name: "Temperature sensors", desc: "RTD resistance.", gen() {
      const T = ri(-50, 400), R = 100 * (1 + 0.00385 * T), k = pick(["R", "T"]);
      if (k === "R") return { q: `Resistance of a Pt100 RTD (α = 0.00385) at ${T} °C?`, a: R, unit: "Ω", tol: { abs: 0.1 }, ex: `R = 100(1 + 0.00385 × ${T}) = ${fix(R, 2)} Ω` };
      return { q: `A Pt100 (α = 0.00385) reads ${fix(R, 2)} Ω. Temperature?`, a: T, unit: "°C", tol: { abs: 0.3 }, ex: `T = (R/100 − 1)/0.00385 = ${T} °C` };
    } },
    { id: "in-flow", name: "Flow measurement", desc: "Square-root DP flow, K-factor.", gen() {
      const k = pick(["dp", "kf"]);
      if (k === "dp") { const Q1 = ri(50, 500), r = pick([0.25, 0.5, 2, 4, 0.81, 1.44]); return { q: `An orifice gives ${Q1} L/min at full DP. If DP changes to ${r}× full scale, flow?`, a: Q1 * Math.sqrt(r), unit: "L/min", ex: `Q ∝ √Δp: ${Q1} × √${r} = ${sig(Q1 * Math.sqrt(r))} L/min` }; }
      const K = ri(10, 500), f = ri(10, 2000); return { q: `A turbine meter has K = ${K} pulses/L and outputs ${f} Hz. Flow in L/min?`, a: f / K * 60, unit: "L/min", ex: `Q = f/K × 60 = ${sig(f / K * 60)} L/min` };
    } },
    { id: "in-meas", name: "Measurement ideas", desc: "Pressure, level, temperature, flow.", gen: quiz(QMEAS) },
    { id: "in-valve", name: "Valve sizing", desc: "Q = Cv√(ΔP/SG).", gen() {
      const Cv = ri(2, 200), dp = rf(1, 50, 1), sg = pick([1, 0.8, 1.2]), k = pick(["Q", "Cv"]);
      const Q = Cv * Math.sqrt(dp / sg);
      if (k === "Q") return { q: `Valve Cv = ${Cv}, ΔP = ${dp} psi, SG = ${sg}. Flow (US gal/min)?`, a: Q, unit: "gpm", ex: `Q = Cv√(ΔP/SG) = ${Cv} × √(${dp}/${sg}) = ${sig(Q)} gpm` };
      return { q: `What Cv passes ${sig(Q)} gpm of liquid (SG ${sg}) at ${dp} psi drop?`, a: Cv, ex: `Cv = Q/√(ΔP/SG) = ${Cv}` };
    } },
    { id: "in-valveq", name: "Valves and drives", desc: "Actuators, positioners, VFDs.", gen: quiz(QVALVE) },
    { id: "in-pid", name: "PID output", desc: "P, I and band calculations.", gen() {
      const k = pick(["p", "pb", "i"]);
      if (k === "p") { const Kp = rf(0.5, 4, 1), sp = ri(40, 60), pv = sp + ri(-10, 10), bias = 50; return { q: `P-only controller, gain ${Kp}, bias ${bias}%, SP ${sp}%, PV ${pv}% (reverse acting). Output %?`, a: bias + Kp * (sp - pv), unit: "%", tol: { abs: 0.1 }, ex: `Out = bias + K_p(SP − PV) = ${bias} + ${Kp} × ${sp - pv} = ${fix(bias + Kp * (sp - pv), 1)}%` }; }
      if (k === "pb") { const pb = pick([20, 25, 40, 50, 100, 200, 250]); return { q: `Gain of a controller with a proportional band of ${pb}%?`, a: 100 / pb, ex: `K_p = 100/PB = ${sig(100 / pb)}` }; }
      const Kp = rf(0.5, 3, 1), Ti = ri(1, 10), e = ri(1, 10), t = ri(1, 10); return { q: `PI controller K_p = ${Kp}, T_i = ${Ti} min. A constant error of ${e}% lasts ${t} min. How much has the integral term added (%)?`, a: Kp * e * t / Ti, unit: "%", tol: { abs: 0.05 }, ex: `ΔOut = K_p × e × t/T_i = ${Kp} × ${e} × ${t}/${Ti} = ${sig(Kp * e * t / Ti)}%` };
    } },
    { id: "in-ctrl", name: "Control loop ideas", desc: "PID, dynamics, strategies.", gen: quiz(QCTRL) },
    { id: "in-safe", name: "Process safety ideas", desc: "SIS, SIL, hazardous areas.", gen: quiz(QSAFE) },
  ]);
})();

// Additive Manufacturing trainers (OpenStax, Additive Manufacturing Essentials).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  const QFUND = [
    ["Additive manufacturing builds parts by…", "adding material layer by layer", "cutting away material", "casting in a mould", "forging", "Subtractive machining removes material instead."],
    ["How many AM process categories does ISO/ASTM 52900 define?", "7", "3", "12", "5", "Binder jetting, DED, material extrusion, material jetting, powder bed fusion, sheet lamination, vat photopolymerisation."],
    ["Fused filament fabrication (FFF) is an example of…", "material extrusion", "powder bed fusion", "vat photopolymerisation", "binder jetting", "A heated nozzle lays down thermoplastic."],
    ["Stereolithography (SLA) cures…", "liquid photopolymer resin with light", "metal powder with a laser", "filament with heat", "paper with glue", "Vat photopolymerisation."],
    ["Laser powder bed fusion is widely used for…", "metal parts", "paper models", "food", "concrete", "Selective laser melting of metal powder."],
    ["Directed energy deposition (DED) is good for…", "repairing and adding features to large metal parts", "tiny resin parts", "plastics only", "sheet lamination", "Powder or wire fed into a melt pool."],
    ["A key advantage of AM is…", "complex geometry with little extra cost", "the cheapest mass production", "no post-processing ever", "perfect surface finish", "Complexity is almost free; volume is not."],
    ["The STL file format describes a part as…", "a mesh of triangles", "a set of G-code moves", "a photo", "a material list", "3MF is a richer modern alternative."],
    ["Slicing converts a 3D model into…", "layers and toolpaths", "a mesh", "a drawing", "a material", "The slicer writes machine instructions."],
    ["Binder jetting…", "glues powder with a liquid binder, then sinters", "melts powder with a laser", "extrudes plastic", "cuts paper", "Parts usually need sintering or infiltration."],
  ];
  const QMAT = [
    ["PLA is a…", "biodegradable thermoplastic common in FFF", "metal alloy", "ceramic", "photopolymer resin", "Easy to print, low heat resistance."],
    ["Ti-6Al-4V is popular in AM because it is…", "strong, light and biocompatible", "cheap", "magnetic", "a plastic", "Aerospace and medical implants."],
    ["Powder flowability matters because it…", "affects how evenly each layer spreads", "changes the colour", "sets the laser power", "is irrelevant", "Spherical powders flow best."],
    ["Anisotropy in AM parts means…", "properties differ with build direction", "the part is uniform", "the part is transparent", "no residual stress", "Layers are often weaker in Z."],
    ["Residual stress in metal AM comes from…", "repeated heating and cooling of layers", "the slicer", "the powder colour", "low laser power only", "Heat treatment relieves it."],
    ["Hot isostatic pressing (HIP) is used to…", "close internal porosity", "colour parts", "remove supports", "slice the model", "High pressure and temperature."],
  ];
  const QDFAM = [
    ["Support structures are needed for…", "overhangs beyond the self-supporting angle", "every part", "vertical walls", "no parts", "Typically overhangs beyond about 45°."],
    ["Topology optimisation…", "removes material where it carries little load", "adds material everywhere", "chooses colours", "makes STL files", "AM can build the organic shapes it produces."],
    ["Lattice structures are used to…", "save weight while keeping stiffness", "increase weight", "make parts opaque", "speed up slicing only", "Also good for energy absorption."],
    ["Part consolidation means…", "combining many parts into one printed part", "splitting a part", "painting", "heat treatment", "Fewer joints and fasteners."],
    ["Build orientation affects…", "strength, surface finish, supports and build time", "nothing", "only colour", "only cost of powder", "Choose it early in design."],
    ["Minimum feature size is limited by…", "the process resolution (nozzle, laser spot, layer)", "the CAD software", "the part's colour", "gravity only", "Thin walls and small holes may not form."],
    ["Escape holes are needed in hollow parts made by…", "powder or resin processes", "machining", "forging", "casting", "Trapped powder or resin must get out."],
  ];
  const QQUAL = [
    ["Qualification of an AM part shows that…", "the part reliably meets its requirements", "the printer works", "the CAD is finished", "the material is cheap", "Process, material and part are all controlled."],
    ["Certification differs from qualification because it…", "is formal approval by an authority or body", "is done by the designer only", "has no paperwork", "is the same thing", "e.g. aviation authorities."],
    ["CT scanning of AM parts finds…", "internal porosity and defects", "surface colour", "weight", "laser power", "Non-destructive inspection."],
    ["In-situ monitoring watches…", "the build while it happens", "only the finished part", "the CAD model", "the invoice", "Melt-pool cameras, layer imaging."],
    ["Witness coupons are…", "test specimens printed alongside the part", "invoices", "support structures", "slicer settings", "Tested to represent the build."],
    ["A digital thread links…", "design, build and inspection data for a part", "only CAD files", "cables", "paper drawings", "Traceability from design to service."],
    ["Cybersecurity matters in AM because…", "altered files can create weakened parts", "printers are noisy", "powder is expensive", "slicing is slow", "Protect file integrity."],
  ];
  const QBIZ = [
    ["AM is usually most cost-effective for…", "low volumes, complex or custom parts", "millions of simple parts", "raw materials", "very large flat sheets", "Unit cost stays flat with volume."],
    ["Spare parts on demand reduce…", "inventory and warehouse costs", "design time", "material strength", "safety", "Print parts when needed, near where needed."],
    ["Machine utilisation affects AM part cost because…", "machine time is often the largest cost", "powder is free", "labour is zero", "energy is the only cost", "Pack builds to use each run fully."],
    ["Post-processing in AM includes…", "support removal, heat treatment and machining", "only painting", "slicing", "file conversion", "It can be a large share of cost."],
  ];

  ER.addTrainers("mfg", [
    { id: "mf-fund", name: "AM processes", desc: "The seven process families and basics.", gen: quiz(QFUND) },
    { id: "mf-time", name: "Build time", desc: "Layers and print time estimates.", gen() {
      const h = ri(10, 300), t = pick([0.05, 0.1, 0.15, 0.2, 0.3]), s = ri(10, 120), k = pick(["n", "t"]);
      const n = Math.ceil(h / t);
      if (k === "n") return { q: `How many layers to build a ${h} mm tall part at ${t} mm layers?`, a: n, ex: `${h}/${t} = ${n} layers` };
      return { q: `A ${h} mm part at ${t} mm layers, ${s} s per layer. Build time (hours)?`, a: n * s / 3600, unit: "h", ex: `${n} layers × ${s} s = ${sig(n * s / 3600)} h` };
    } },
    { id: "mf-mass", name: "Material use", desc: "Part mass and cost.", gen() {
      const V = ri(5, 800), m = pick([["PLA", 1.24, 25], ["ABS", 1.04, 25], ["nylon", 1.14, 60], ["Ti-6Al-4V", 4.43, 400], ["316L steel", 8.0, 80], ["AlSi10Mg", 2.67, 120]]), infill = pick([1, 0.2, 0.4, 0.6]), k = pick(["m", "c"]);
      const mass = V * m[1] * (m[1] > 2 ? 1 : infill);
      if (k === "m") return { q: `Mass of a ${V} cm³ ${m[0]} part (density ${m[1]} g/cm³${m[1] > 2 ? "" : `, ${infill * 100}% infill`})?`, a: mass, unit: "g", ex: `m = V × ρ${m[1] > 2 ? "" : " × infill"} = ${sig(mass)} g` };
      return { q: `${m[0]} costs £${m[2]}/kg. Material cost for ${sig(mass)} g?`, a: mass / 1000 * m[2], unit: "£", tol: { abs: 0.02 }, ex: `${sig(mass / 1000)} kg × £${m[2]} = £${fix(mass / 1000 * m[2], 2)}` };
    } },
    { id: "mf-mat", name: "AM materials", desc: "Polymers, metals and properties.", gen: quiz(QMAT) },
    { id: "mf-dfam", name: "Design for AM", desc: "Supports, lattices, orientation.", gen: quiz(QDFAM) },
    { id: "mf-qual", name: "Qualification and digital thread", desc: "Inspection, certification, data.", gen: quiz(QQUAL) },
    { id: "mf-biz", name: "AM business", desc: "Costs and when AM pays.", gen: quiz(QBIZ) },
    { id: "mf-cost", name: "Break-even", desc: "AM vs moulding cost.", gen() {
      const tool = ri(5, 60) * 1000, cm = rf(1, 10, 2), ca = rf(8, 60, 2);
      return { q: `Moulding: £${tool} tooling + £${cm}/part. AM: £${ca}/part, no tooling. Break-even quantity?`, a: tool / (ca - cm), tol: { abs: 1 }, ex: `N = tooling/(AM − moulding) = ${tool}/(${fix(ca - cm, 2)}) = ${sig(tool / (ca - cm))} parts. Below this, AM is cheaper.` };
    } },
  ]);
})();

// Engineering Statistics trainers (OpenStax, Introductory Statistics 2e).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const erf = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
  const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
  const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  const data = n => Array.from({ length: n }, () => ri(1, 50));

  const QSAMP = [
    ["A statistic describes a…", "sample", "population", "parameter", "census", "A parameter describes the whole population."],
    ["A simple random sample gives every…", "group of n members an equal chance", "first n members", "volunteer a place", "member two chances", "Avoids selection bias."],
    ["Stratified sampling…", "samples from each subgroup", "takes every kth item", "uses whole clusters", "uses volunteers", "Systematic takes every kth item."],
    ["Quantitative continuous data example:", "a shaft diameter", "number of defects", "colour", "batch ID", "Counts are discrete."],
    ["Bias in sampling means…", "the method favours some outcomes", "random error", "large samples", "no error", "Bigger samples don't fix bias."],
  ];
  const QDESC = [
    ["The median is resistant to…", "outliers", "sample size", "units", "rounding", "The mean is pulled by extremes."],
    ["Standard deviation measures…", "spread about the mean", "the centre", "the most common value", "skewness only", "Same units as the data."],
    ["In a right-skewed distribution, usually…", "mean > median", "mean < median", "mean = median", "no median", "The tail pulls the mean."],
    ["The IQR is…", "Q3 − Q1", "max − min", "Q2 − Q1", "the mean of quartiles", "Middle 50% spread."],
    ["An outlier by the 1.5 × IQR rule lies…", "beyond Q1 − 1.5IQR or Q3 + 1.5IQR", "beyond 1 SD", "at the median", "inside the box", "Shown as points on a box plot."],
  ];
  const QPROB = [
    ["P(A or B) for mutually exclusive events is…", "P(A) + P(B)", "P(A)P(B)", "P(A) − P(B)", "1", "They can't happen together."],
    ["Independent events satisfy…", "P(A and B) = P(A)P(B)", "P(A and B) = 0", "P(A) = P(B)", "P(A|B) = 0", "Knowing one tells you nothing about the other."],
    ["A binomial experiment needs…", "fixed n, two outcomes, constant p, independent trials", "continuous data", "a normal curve", "no trials", "Count successes in n trials."],
    ["The Poisson distribution models…", "counts of events in a fixed interval", "heights", "proportions only", "continuous times", "Mean = variance = λ."],
    ["For a continuous variable, P(X = exact value) is…", "0", "1", "0.5", "the pdf value", "Probabilities are areas over intervals."],
    ["The exponential distribution is often used for…", "time between random failures", "counts", "test scores", "dice", "Memoryless."],
  ];
  const QINF = [
    ["The central limit theorem says sample means are approximately…", "normal for large n", "uniform", "exponential", "identical", "Whatever the population shape."],
    ["Standard error of the mean is…", "σ/√n", "σ√n", "σ/n", "σ²", "Bigger samples give tighter estimates."],
    ["A 95% confidence interval means…", "95% of such intervals would contain the true mean", "the mean is 95% likely to be here", "95% of data lie inside", "the test failed", "It's about the method."],
    ["Rejecting a true null hypothesis is a…", "Type I error", "Type II error", "correct decision", "p-value", "Its probability is α."],
    ["A p-value below α means…", "reject H₀", "accept H₀ as true", "the test is invalid", "the data are normal", "Evidence against the null."],
    ["Use a t-distribution instead of z when…", "σ is unknown and estimated from the sample", "n is huge", "data are categorical", "σ is known", "Degrees of freedom n − 1."],
    ["A chi-square goodness-of-fit test compares…", "observed and expected counts", "two means", "variances only", "correlations", "χ² = Σ(O − E)²/E."],
    ["ANOVA tests whether…", "several group means are equal", "two variances are equal", "data are normal", "a slope is zero", "Uses the F distribution."],
    ["The correlation coefficient r ranges from…", "−1 to 1", "0 to 1", "0 to 100", "−∞ to ∞", "r² is the fraction of variation explained."],
    ["Correlation does not imply…", "causation", "association", "linearity", "a relationship", "Watch for lurking variables."],
  ];

  ER.addTrainers("stats", [
    { id: "st-samp", name: "Sampling and data", desc: "Types of data and sampling.", gen: quiz(QSAMP) },
    { id: "st-desc", name: "Mean, median, SD", desc: "Describe a small data set.", gen() {
      const d = data(ri(5, 8)), k = pick(["mean", "med", "sd", "range"]), s = d.slice().sort((a, b) => a - b), n = d.length;
      const mean = d.reduce((a, b) => a + b, 0) / n, med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, sd = Math.sqrt(d.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1));
      const L = `Data: ${d.join(", ")}.`;
      if (k === "mean") return { q: `${L} Mean?`, a: mean, ex: `Σx/n = ${d.reduce((a, b) => a + b, 0)}/${n} = ${sig(mean)}` };
      if (k === "med") return { q: `${L} Median?`, a: med, ex: `Sorted: ${s.join(", ")} → median ${med}` };
      if (k === "range") return { q: `${L} Range?`, a: s[n - 1] - s[0], ex: `${s[n - 1]} − ${s[0]} = ${s[n - 1] - s[0]}` };
      return { q: `${L} Sample standard deviation?`, a: sd, ex: `s = √(Σ(x − x̄)²/(n − 1)) with x̄ = ${sig(mean)} → s = ${sig(sd)}` };
    } },
    { id: "st-descq", name: "Descriptive statistics ideas", desc: "Centre, spread, skew.", gen: quiz(QDESC) },
    { id: "st-prob", name: "Probability rules", desc: "And, or, complement, conditional.", gen() {
      const a = rf(0.1, 0.8, 2), b = rf(0.1, 0.8, 2), k = pick(["ind", "or", "comp", "cond"]);
      if (k === "ind") return { q: `Independent events: P(A) = ${a}, P(B) = ${b}. P(A and B)?`, a: a * b, tol: { abs: 0.002 }, ex: `${a} × ${b} = ${fix(a * b, 4)}` };
      if (k === "or") return { q: `Independent events: P(A) = ${a}, P(B) = ${b}. P(A or B)?`, a: a + b - a * b, tol: { abs: 0.002 }, ex: `P(A) + P(B) − P(A)P(B) = ${fix(a + b - a * b, 4)}` };
      if (k === "comp") { const n = ri(2, 10); return { q: `A component fails with probability ${fix(a / 4, 3)}. Chance that none of ${n} independent components fail?`, a: (1 - a / 4) ** n, tol: { abs: 0.002 }, ex: `(1 − ${fix(a / 4, 3)})^${n} = ${fix((1 - a / 4) ** n, 4)}` }; }
      const ab = +(Math.min(a, b) * rf(0.2, 0.9, 2)).toFixed(3); return { q: `P(A and B) = ${ab}, P(B) = ${b}. P(A | B)?`, a: ab / b, tol: { abs: 0.002 }, ex: `P(A|B) = P(A and B)/P(B) = ${fix(ab / b, 4)}` };
    } },
    { id: "st-binom", name: "Binomial and Poisson", desc: "Discrete distributions.", gen() {
      const k = pick(["b", "bm", "p"]);
      if (k === "b") { const n = ri(4, 12), p = rf(0.05, 0.5, 2), x = ri(0, Math.min(n, 4)); const P = C(n, x) * p ** x * (1 - p) ** (n - x); return { q: `n = ${n} trials, p = ${p}. P(X = ${x})?`, a: P, tol: { abs: 0.002 }, ex: `C(${n},${x}) p^${x}(1 − p)^${n - x} = ${fix(P, 4)}` }; }
      if (k === "bm") { const n = ri(10, 500), p = rf(0.01, 0.5, 2); return { q: `Binomial n = ${n}, p = ${p}. Mean and SD: give the SD.`, a: Math.sqrt(n * p * (1 - p)), ex: `μ = np = ${sig(n * p)}; σ = √(np(1 − p)) = ${sig(Math.sqrt(n * p * (1 - p)))}` }; }
      const l = rf(0.5, 6, 1), x = ri(0, 5); let f = 1; for (let i = 2; i <= x; i++) f *= i; const P = Math.exp(-l) * l ** x / f;
      return { q: `Defects occur at an average of ${l} per batch (Poisson). P(exactly ${x})?`, a: P, tol: { abs: 0.002 }, ex: `e^(−λ)λ^x/x! = ${fix(P, 4)}` };
    } },
    { id: "st-probq", name: "Probability ideas", desc: "Rules and distributions.", gen: quiz(QPROB) },
    { id: "st-normal", name: "Normal distribution", desc: "z-scores and probabilities.", gen() {
      const mu = ri(20, 200), sd = ri(2, 20), x = mu + rf(-2.5, 2.5, 1) * sd, k = pick(["z", "below", "between"]), z = (x - mu) / sd;
      if (k === "z") return { q: `μ = ${mu}, σ = ${sd}. z-score of x = ${fix(x, 1)}?`, a: z, tol: { abs: 0.01 }, ex: `z = (x − μ)/σ = ${fix(z, 3)}` };
      if (k === "below") return { q: `Shaft diameters ~ N(${mu}, ${sd}²). P(X < ${fix(x, 1)})?`, a: Phi(z), tol: { abs: 0.003 }, ex: `z = ${fix(z, 2)} → Φ(z) = ${fix(Phi(z), 4)}` };
      const a = mu - sd * rf(0.5, 2, 1), b = mu + sd * rf(0.5, 2, 1); return { q: `X ~ N(${mu}, ${sd}²). P(${fix(a, 1)} < X < ${fix(b, 1)})?`, a: Phi((b - mu) / sd) - Phi((a - mu) / sd), tol: { abs: 0.003 }, ex: `Φ(${fix((b - mu) / sd, 2)}) − Φ(${fix((a - mu) / sd, 2)}) = ${fix(Phi((b - mu) / sd) - Phi((a - mu) / sd), 4)}` };
    } },
    { id: "st-ci", name: "Confidence intervals", desc: "Margin of error and n.", gen() {
      const sd = ri(2, 30), n = ri(16, 400), xb = ri(50, 500), z = pick([[90, 1.645], [95, 1.96], [99, 2.576]]), k = pick(["moe", "lo", "n"]);
      const E = z[1] * sd / Math.sqrt(n);
      if (k === "moe") return { q: `σ = ${sd}, n = ${n}. Margin of error for a ${z[0]}% interval?`, a: E, ex: `E = z σ/√n = ${z[1]} × ${sd}/√${n} = ${sig(E)}` };
      if (k === "lo") return { q: `x̄ = ${xb}, σ = ${sd}, n = ${n}. Lower limit of the ${z[0]}% CI?`, a: xb - E, ex: `x̄ − zσ/√n = ${xb} − ${sig(E)} = ${sig(xb - E)}` };
      const Et = rf(0.5, 5, 1); return { q: `σ = ${sd}. Sample size for a ${z[0]}% margin of error of ${Et}?`, a: Math.ceil((z[1] * sd / Et) ** 2), tol: { abs: 1.1 }, ex: `n = (zσ/E)² = ${sig((z[1] * sd / Et) ** 2)} → round up to ${Math.ceil((z[1] * sd / Et) ** 2)}` };
    } },
    { id: "st-test", name: "Hypothesis tests", desc: "Test statistics.", gen() {
      const mu0 = ri(50, 200), sd = ri(3, 25), n = ri(10, 100), xb = mu0 + rf(-3, 3, 1) * sd / Math.sqrt(n), z = (xb - mu0) / (sd / Math.sqrt(n));
      return { q: `H₀: μ = ${mu0}. Sample: n = ${n}, x̄ = ${fix(xb, 2)}, σ = ${sd}. Test statistic z?`, a: z, tol: { abs: 0.02 }, ex: `z = (x̄ − μ₀)/(σ/√n) = ${fix(z, 3)}. At α = 0.05 (two-tailed) ${Math.abs(z) > 1.96 ? "reject" : "do not reject"} H₀.` };
    } },
    { id: "st-reg", name: "Regression", desc: "Least-squares line.", gen() {
      const n = ri(4, 6), m = rf(-3, 3, 1), c = ri(-10, 20), xs = Array.from({ length: n }, (_, i) => i + 1), ys = xs.map(x => Math.round(m * x + c + rf(-2, 2, 0)));
      const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
      const b = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0), k = pick(["b", "a"]);
      if (k === "b") return { q: `x: ${xs.join(", ")}; y: ${ys.join(", ")}. Least-squares slope?`, a: b, tol: { abs: 0.01 }, ex: `b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)² = ${fix(b, 3)}` };
      return { q: `x: ${xs.join(", ")}; y: ${ys.join(", ")}. Intercept of the least-squares line?`, a: my - b * mx, tol: { abs: 0.02 }, ex: `a = ȳ − b x̄ = ${fix(my, 3)} − ${fix(b, 3)} × ${fix(mx, 2)} = ${fix(my - b * mx, 3)}` };
    } },
    { id: "st-chi", name: "Chi-square", desc: "Goodness of fit statistic.", gen() {
      const k = ri(3, 5), E = ri(20, 60), O = Array.from({ length: k }, () => E + ri(-12, 12)), chi = O.reduce((s, o) => s + (o - E) ** 2 / E, 0);
      return { q: `Observed counts ${O.join(", ")}; each expected ${E}. χ² statistic?`, a: chi, tol: { abs: 0.02 }, ex: `Σ(O − E)²/E = ${fix(chi, 3)} with ${k - 1} degrees of freedom` };
    } },
    { id: "st-infq", name: "Inference ideas", desc: "CLT, CIs, tests, regression.", gen: quiz(QINF) },
  ]);
})();

(function () {
  const ER = window.ER;
  const all = Object.keys(ER.trainers).flatMap(f => ER.trainers[f]);
  window.ERT = { ER, U: ER.U, all, byId: Object.fromEntries(all.map(t => [t.id, t])) };
})();
