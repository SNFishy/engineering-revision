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
