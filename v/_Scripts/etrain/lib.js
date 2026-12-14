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

(function () {
  const ER = window.ER;
  const all = Object.keys(ER.trainers).flatMap(f => ER.trainers[f]);
  window.ERT = { ER, U: ER.U, all, byId: Object.fromEntries(all.map(t => [t.id, t])) };
})();
