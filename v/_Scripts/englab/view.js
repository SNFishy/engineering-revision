// Interactive engineering labs for Explore: sliders drive a live canvas and a readout panel.
//   await dv.view("_Scripts/englab", {mode: "engine" | "flight" | "beam" | "circuit" | "arm" | "control" | "gear"})
if (typeof dv !== "undefined") {
  const o = (typeof input === "object" && input) || {};
  const box = dv.container.createDiv({ cls: "ot el" });
  const f = (x, d = 3) => { if (!isFinite(x)) return "—"; const a = Math.abs(x); return a !== 0 && (a >= 1e5 || a < 1e-3) ? x.toExponential(2) : (+x.toPrecision(d)).toLocaleString(); };
  const css = n => getComputedStyle(document.body).getPropertyValue(n).trim();
  const COL = { a: "#a99bff", b: "#2dd4bf", c: "#f472b6", d: "#60a5fa", e: "#fb923c" };

  const LABS = {
    engine: {
      title: "Otto and Brayton cycles", sliders: [["r", "Compression ratio r", 4, 14, 0.5, 9], ["g", "γ (ratio of specific heats)", 1.2, 1.67, 0.01, 1.4], ["q", "Heat added per kg (kJ)", 300, 2000, 50, 1200], ["t1", "Intake temperature (K)", 250, 330, 1, 288]],
      calc: v => { const cv = 0.718, R = 0.287, p1 = 101.3, v1 = R * v.t1 / p1, v2 = v1 / v.r, t2 = v.t1 * v.r ** (v.g - 1), p2 = p1 * v.r ** v.g, t3 = t2 + v.q / cv, p3 = p2 * t3 / t2, t4 = t3 / v.r ** (v.g - 1), p4 = p3 / v.r ** v.g;
        const eta = 1 - 1 / v.r ** (v.g - 1), w = eta * v.q, rp = v.r ** v.g, etaB = 1 - 1 / rp ** ((v.g - 1) / v.g);
        return { pts: [[v1, p1], [v2, p2], [v2, p3], [v1, p4]], v1, v2, t2, t3, out: [["Otto efficiency", `${f(100 * eta)} %`, "η = 1 − 1/r^(γ−1)"], ["Net work per kg", `${f(w)} kJ`, "W = ηQ"], ["Peak temperature T₃", `${f(t3)} K`, "after combustion"], ["Peak pressure p₃", `${f(p3 / 1000)} MPa`, ""], ["Mean effective pressure", `${f(w / (v1 - v2))} kPa`, "W / swept volume"], ["Brayton η at pressure ratio r^γ", `${f(100 * etaB)} %`, "1 − 1/rp^((γ−1)/γ)"]] }; },
      draw: (c, W, H, v, r) => { const mx = r.v1 * 1.1, my = Math.max(...r.pts.map(p => p[1])) * 1.1, X = x => 50 + (W - 70) * x / mx, Y = y => H - 30 - (H - 50) * y / my;
        axes(c, W, H, "V (m³/kg)", "p (kPa)"); c.strokeStyle = COL.a; c.lineWidth = 2.5; c.beginPath();
        const [a, b, cc, d] = r.pts; const curve = (P, Q, first) => { for (let i = 0; i <= 40; i++) { const vv = P[0] + (Q[0] - P[0]) * i / 40, pp = P[1] * (P[0] / vv) ** v.g; i || !first ? c.lineTo(X(vv), Y(pp)) : c.moveTo(X(vv), Y(pp)); } };
        curve(a, b, true); c.lineTo(X(cc[0]), Y(cc[1])); curve(cc, d, false); c.closePath(); c.fillStyle = "rgba(169, 155, 255,.15)"; c.fill(); c.stroke();
        ["1", "2", "3", "4"].forEach((t, i) => dot(c, X(r.pts[i][0]), Y(r.pts[i][1]), t)); }
    },
    flight: {
      title: "Lift, drag and thrust", sliders: [["v", "Airspeed (m/s)", 20, 120, 1, 60], ["a", "Angle of attack (°)", -4, 18, 0.5, 5], ["rho", "Air density (kg/m³)", 0.4, 1.3, 0.005, 1.225], ["s", "Wing area (m²)", 5, 40, 0.5, 16], ["m", "Aircraft mass (kg)", 500, 3000, 10, 1100]],
      calc: v => { const stall = 15, cl = v.a <= stall ? 0.1 * (v.a + 2) : Math.max(0.3, 0.1 * (stall + 2) - 0.12 * (v.a - stall)), cd = 0.025 + 0.045 * cl * cl, q = 0.5 * v.rho * v.v ** 2, L = q * v.s * cl, D = q * v.s * cd, Wt = v.m * 9.81;
        const vs = Math.sqrt(2 * Wt / (v.rho * v.s * 0.1 * (stall + 2)));
        return { cl, cd, L, D, Wt, out: [["Lift coefficient C_L", f(cl), v.a > stall ? "stalled!" : "≈ 0.1 per degree"], ["Lift", `${f(L / 1000)} kN`, "L = ½ρv²SC_L"], ["Weight", `${f(Wt / 1000)} kN`, L >= Wt ? "lift ≥ weight: climbs" : "lift < weight: sinks"], ["Drag", `${f(D)} N`, "D = ½ρv²SC_D"], ["L/D", f(L / D), "glide ratio"], ["Stall speed", `${f(vs)} m/s`, "at C_L,max"], ["Power to overcome drag", `${f(D * v.v / 1000)} kW`, "P = Dv"]] }; },
      draw: (c, W, H, v, r) => { const cx = W / 2, cy = H / 2 + 10, ang = -v.a * Math.PI / 180; c.save(); c.translate(cx, cy); c.rotate(ang); c.fillStyle = css("--text-muted") || "#aaa";
        c.beginPath(); c.moveTo(-120, 0); c.bezierCurveTo(-90, -26, 60, -18, 130, 0); c.bezierCurveTo(60, 6, -90, 10, -120, 0); c.fill(); c.restore();
        for (let i = -3; i <= 3; i++) { c.strokeStyle = "rgba(96,165,250,.35)"; c.beginPath(); for (let x = 20; x < W - 20; x += 6) { const d = (x - cx) / 140, bump = Math.exp(-d * d) * (i <= 0 ? -1 : 0.4) * 14 * Math.min(1, r.cl); const y = cy + i * 26 + bump; x === 20 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
        const k = 70 / Math.max(r.L, r.Wt, 1); arrow(c, cx, cy, cx, cy - r.L * k, COL.b, "L"); arrow(c, cx, cy, cx, cy + r.Wt * k, COL.c, "W"); arrow(c, cx, cy, cx + Math.min(120, r.D * k * 5), cy, COL.e, "D"); }
    },
    beam: {
      title: "Simply supported beam", sliders: [["L", "Span L (m)", 2, 12, 0.5, 6], ["P", "Point load P (kN)", 1, 100, 1, 20], ["x", "Load position a (m)", 0, 12, 0.1, 3], ["w", "UDL w (kN/m)", 0, 20, 0.5, 2], ["d", "Section depth (mm)", 100, 600, 10, 300]],
      calc: v => { const a = Math.min(v.x, v.L), b = v.L - a, RA = v.P * b / v.L + v.w * v.L / 2, RB = v.P * a / v.L + v.w * v.L / 2, E = 200e9, bw = v.d * 0.5 / 1000, dd = v.d / 1000, I = bw * dd ** 3 / 12;
        const M = x => RA * x - v.w * x * x / 2 - (x > a ? v.P * (x - a) : 0), V = x => RA - v.w * x - (x > a ? v.P : 0);
        let Mmax = 0, xm = 0; for (let i = 0; i <= 200; i++) { const x = v.L * i / 200, m = M(x); if (Math.abs(m) > Math.abs(Mmax)) { Mmax = m; xm = x; } }
        const dP = v.P * 1e3 * b * (v.L ** 2 - b * b) ** 1.5 / (9 * Math.sqrt(3) * E * I * v.L), dW = 5 * v.w * 1e3 * v.L ** 4 / (384 * E * I), sig = Mmax * 1e3 * (dd / 2) / I / 1e6;
        return { M, V, Mmax, a, RA, RB, out: [["Reaction R_A", `${f(RA)} kN`, "moments about B"], ["Reaction R_B", `${f(RB)} kN`, "R_A + R_B = total load"], ["Max bending moment", `${f(Mmax)} kN m`, `at x = ${f(xm)} m`], ["Max bending stress", `${f(sig)} MPa`, "σ = My/I (steel, b = d/2)"], ["Max deflection (approx.)", `${f(1000 * (dP + dW))} mm`, "point + UDL formulae"], ["Span/deflection", f(v.L / (dP + dW + 1e-12), 2), "aim for > 360"]] }; },
      draw: (c, W, H, v, r) => { const x0 = 50, x1 = W - 30, X = x => x0 + (x1 - x0) * x / v.L, yb = 60; c.fillStyle = css("--text-muted") || "#aaa"; c.fillRect(x0, yb - 6, x1 - x0, 12);
        tri(c, x0, yb + 6); tri(c, x1, yb + 6); arrow(c, X(r.a), yb - 50, X(r.a), yb - 8, COL.c, `${v.P} kN`); if (v.w) for (let x = 0; x <= v.L; x += v.L / 12) arrow(c, X(x), yb - 22, X(x), yb - 8, COL.e, "");
        const plot = (fn, y0, hh, col, lab) => { let mx = 0; for (let i = 0; i <= 200; i++) mx = Math.max(mx, Math.abs(fn(v.L * i / 200))); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 200; i++) { const x = v.L * i / 200, y = y0 - hh * fn(x) / (mx || 1); i ? c.lineTo(X(x), y) : c.moveTo(X(x), y); } c.stroke(); c.strokeStyle = "rgba(128,128,128,.4)"; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.stroke(); c.fillStyle = col; c.fillText(lab, 8, y0 - 4); };
        plot(r.V, 160, 40, COL.b, "V"); plot(x => -r.M(x), 230, 45, COL.a, "M"); }
    },
    circuit: {
      title: "Resistors and an RC circuit", sliders: [["V", "Supply voltage V (V)", 1, 24, 0.5, 12], ["R1", "R₁ (kΩ)", 0.1, 20, 0.1, 4.7], ["R2", "R₂ (kΩ)", 0.1, 20, 0.1, 10], ["C", "Capacitor C (µF)", 1, 1000, 1, 100], ["par", "R₂ in parallel with R₁? (0 = series, 1 = parallel)", 0, 1, 1, 0]],
      calc: v => { const R1 = v.R1 * 1e3, R2 = v.R2 * 1e3, Rt = v.par ? R1 * R2 / (R1 + R2) : R1 + R2, I = v.V / Rt, tau = Rt * v.C * 1e-6;
        return { tau, out: [["Total resistance", `${f(Rt / 1000)} kΩ`, v.par ? "1/R = 1/R₁ + 1/R₂" : "R = R₁ + R₂"], ["Supply current", `${f(I * 1000)} mA`, "I = V/R"], [v.par ? "Current in R₁" : "Voltage across R₂", v.par ? `${f(v.V / R1 * 1000)} mA` : `${f(v.V * R2 / (R1 + R2))} V`, v.par ? "same V across each" : "divider V·R₂/(R₁+R₂)"], ["Power from supply", `${f(v.V * I * 1000)} mW`, "P = VI"], ["Time constant τ", `${f(tau * 1000)} ms`, "τ = RC"], ["Charged to 99%", `${f(5 * tau * 1000)} ms`, "≈ 5τ"]] }; },
      draw: (c, W, H, v, r) => { axes(c, W, H, "t (ms)", "V_C (V)"); const T = 5 * r.tau, X = t => 50 + (W - 70) * t / T, Y = y => H - 30 - (H - 50) * y / (v.V * 1.05);
        c.strokeStyle = COL.b; c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i <= 100; i++) { const t = T * i / 100, y = v.V * (1 - Math.exp(-t / r.tau)); i ? c.lineTo(X(t), Y(y)) : c.moveTo(X(t), Y(y)); } c.stroke();
        c.strokeStyle = COL.c; c.setLineDash([5, 4]); c.beginPath(); for (let i = 0; i <= 100; i++) { const t = T * i / 100, y = v.V * Math.exp(-t / r.tau); i ? c.lineTo(X(t), Y(y)) : c.moveTo(X(t), Y(y)); } c.stroke(); c.setLineDash([]);
        for (let k = 1; k <= 5; k++) { c.fillStyle = "rgba(128,128,128,.7)"; c.fillText(`${k}τ`, X(k * r.tau) - 8, H - 14); }
        c.fillStyle = COL.b; c.fillText("charging", W - 110, H / 2); c.fillStyle = COL.c; c.fillText("discharging", W - 110, H / 2 + 16); }
    },
    arm: {
      title: "Planar 2R robot arm", sliders: [["L1", "Link 1 length L₁", 0.5, 2, 0.05, 1.2], ["L2", "Link 2 length L₂", 0.3, 2, 0.05, 0.9], ["x", "Target x", -3, 3, 0.02, 1.2], ["y", "Target y", -3, 3, 0.02, 0.9], ["up", "Elbow up? (0 = down, 1 = up)", 0, 1, 1, 1]],
      calc: v => { const c2 = (v.x ** 2 + v.y ** 2 - v.L1 ** 2 - v.L2 ** 2) / (2 * v.L1 * v.L2), ok = Math.abs(c2) <= 1, s2 = (v.up ? -1 : 1) * Math.sqrt(Math.max(0, 1 - c2 * c2)), t2 = Math.atan2(s2, Math.max(-1, Math.min(1, c2))), t1 = Math.atan2(v.y, v.x) - Math.atan2(v.L2 * Math.sin(t2), v.L1 + v.L2 * Math.cos(t2));
        const det = v.L1 * v.L2 * Math.sin(t2), D = x => (x * 180 / Math.PI).toFixed(1) + "°";
        return { ok, t1, t2, out: [["Reachable?", ok ? "yes" : "no", `|cos θ₂| ${ok ? "≤" : ">"} 1`], ["θ₁", ok ? D(t1) : "—", "atan2(y,x) − atan2(L₂s₂, L₁+L₂c₂)"], ["θ₂", ok ? D(t2) : "—", "cosine rule"], ["det J", ok ? f(det) : "—", Math.abs(det) < 0.05 ? "near singular!" : "L₁L₂ sin θ₂"], ["Reach", `${f(Math.abs(v.L1 - v.L2))} to ${f(v.L1 + v.L2)}`, "annulus workspace"], ["Distance to target", f(Math.hypot(v.x, v.y)), ""]] }; },
      draw: (c, W, H, v, r) => { const S = Math.min(W, H) / 7, cx = W / 2, cy = H / 2 + 20, P = (x, y) => [cx + S * x, cy - S * y];
        c.strokeStyle = "rgba(128,128,128,.35)"; c.beginPath(); c.arc(cx, cy, S * (v.L1 + v.L2), 0, 7); c.stroke(); c.beginPath(); c.arc(cx, cy, S * Math.abs(v.L1 - v.L2), 0, 7); c.stroke();
        const [tx, ty] = P(v.x, v.y); c.strokeStyle = COL.c; c.beginPath(); c.moveTo(tx - 8, ty); c.lineTo(tx + 8, ty); c.moveTo(tx, ty - 8); c.lineTo(tx, ty + 8); c.stroke();
        if (!r.ok) return; const e = [v.L1 * Math.cos(r.t1), v.L1 * Math.sin(r.t1)], t = [e[0] + v.L2 * Math.cos(r.t1 + r.t2), e[1] + v.L2 * Math.sin(r.t1 + r.t2)];
        c.lineCap = "round"; c.lineWidth = 12; c.strokeStyle = COL.d; c.beginPath(); c.moveTo(...P(0, 0)); c.lineTo(...P(...e)); c.stroke(); c.strokeStyle = COL.b; c.beginPath(); c.moveTo(...P(...e)); c.lineTo(...P(...t)); c.stroke(); c.lineWidth = 1;
        dot(c, ...P(0, 0), ""); dot(c, ...P(...e), ""); }
    },
    control: {
      title: "PD control of a joint", sliders: [["kp", "Proportional gain K_p", 1, 400, 1, 100], ["kd", "Derivative gain K_d", 0, 60, 0.5, 10], ["ki", "Integral gain K_i", 0, 200, 1, 0], ["g", "Gravity disturbance", 0, 50, 1, 10]],
      calc: v => { const wn = Math.sqrt(v.kp), z = v.kd / (2 * wn), os = z < 1 ? 100 * Math.exp(-Math.PI * z / Math.sqrt(1 - z * z)) : 0, ts = 4 / (z * wn);
        const sim = []; let x = 0, xd = 0, I = 0; const dt = 0.002; for (let i = 0; i <= 1500; i++) { const e = 1 - x; I += e * dt; const a = v.kp * e - v.kd * xd + v.ki * I - v.g; xd += a * dt; x += xd * dt; if (i % 5 === 0) sim.push(x); }
        return { sim, out: [["Natural frequency ωₙ", `${f(wn)} rad/s`, "√K_p"], ["Damping ratio ζ", f(z), z < 1 ? "under-damped" : z === 1 ? "critical" : "over-damped"], ["Overshoot", `${f(os)} %`, "e^(−πζ/√(1−ζ²))"], ["Settling time (2%)", `${f(ts)} s`, "≈ 4/(ζωₙ)"], ["Steady-state error", v.ki ? "→ 0" : f(v.g / v.kp), v.ki ? "integral removes it" : "g / K_p"]] }; },
      draw: (c, W, H, v, r) => { axes(c, W, H, "t (s)", "θ"); const mx = Math.max(1.2, ...r.sim) * 1.05, X = i => 50 + (W - 70) * i / (r.sim.length - 1), Y = y => H - 30 - (H - 50) * y / mx;
        c.strokeStyle = "rgba(128,128,128,.6)"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(50, Y(1)); c.lineTo(W - 20, Y(1)); c.stroke(); c.setLineDash([]);
        c.strokeStyle = COL.a; c.lineWidth = 2.5; c.beginPath(); r.sim.forEach((y, i) => i ? c.lineTo(X(i), Y(y)) : c.moveTo(X(i), Y(y))); c.stroke(); }
    },
    gear: {
      title: "Pulleys, gears and springs", sliders: [["n1", "Driver speed N₁ (rpm)", 100, 3000, 10, 1450], ["d1", "Driver diameter / teeth", 10, 100, 1, 20], ["d2", "Driven diameter / teeth", 10, 100, 1, 60], ["T1", "Input torque (N m)", 1, 100, 1, 10], ["wd", "Spring wire d (mm)", 0.5, 6, 0.1, 2], ["cd", "Spring mean coil D (mm)", 5, 60, 1, 20], ["nc", "Active coils n", 2, 30, 1, 8]],
      calc: v => { const ratio = v.d2 / v.d1, n2 = v.n1 / ratio, T2 = v.T1 * ratio, G = 79.3e9, k = G * (v.wd / 1000) ** 4 / (8 * (v.cd / 1000) ** 3 * v.nc);
        return { ratio, n2, out: [["Velocity ratio", `${f(ratio)} : 1`, "D₂/D₁ (or teeth)"], ["Driven speed N₂", `${f(n2)} rpm`, "N₂ = N₁D₁/D₂"], ["Output torque (no losses)", `${f(T2)} N m`, "T₂ = T₁ × ratio"], ["Power", `${f(v.T1 * v.n1 * 2 * Math.PI / 60)} W`, "P = Tω, same both shafts"], ["Spring stiffness k", `${f(k / 1000)} N/mm`, "Gd⁴ / 8D³n"], ["Spring index C", f(v.cd / v.wd), "D/d, aim for 4–12"]] }; },
      draw: (c, W, H, v, r) => { const t = performance.now() / 1000, s = Math.min(W / 2.6, H) / 110, r1 = v.d1 * s * 0.5 + 6, r2 = v.d2 * s * 0.5 + 6, cx1 = W / 2 - (r1 + r2) / 2 - 4, cx2 = cx1 + r1 + r2 + 8, cy = H / 2;
        const wheel = (x, rr, a, col, n) => { c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(x, cy, rr, 0, 7); c.stroke(); for (let i = 0; i < n; i++) { const b = a + i * 2 * Math.PI / n; c.beginPath(); c.moveTo(x, cy); c.lineTo(x + rr * Math.cos(b), cy + rr * Math.sin(b)); c.stroke(); } c.lineWidth = 1; };
        const w1 = v.n1 / 600; wheel(cx1, r1, t * w1, COL.a, 4); wheel(cx2, r2, -t * w1 / r.ratio, COL.b, 6);
        c.fillStyle = "rgba(128,128,128,.8)"; c.fillText(`${Math.round(v.n1)} rpm`, cx1 - 22, cy + r1 + 18); c.fillText(`${Math.round(r.n2)} rpm`, cx2 - 22, cy + r2 + 18); }, anim: true
    },
  };
  function axes(c, W, H, xl, yl) { c.strokeStyle = "rgba(128,128,128,.6)"; c.lineWidth = 1; c.beginPath(); c.moveTo(50, 20); c.lineTo(50, H - 30); c.lineTo(W - 20, H - 30); c.stroke(); c.fillStyle = "rgba(128,128,128,.9)"; c.fillText(xl, W - 70, H - 10); c.fillText(yl, 6, 16); }
  function dot(c, x, y, t) { c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); if (t) { c.fillStyle = "rgba(200,200,200,.95)"; c.fillText(t, x + 7, y - 7); } }
  function tri(c, x, y) { c.fillStyle = "rgba(128,128,128,.8)"; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 10, y + 16); c.lineTo(x + 10, y + 16); c.fill(); }
  function arrow(c, x0, y0, x1, y1, col, lab) { c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); const a = Math.atan2(y1 - y0, x1 - x0); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - 9 * Math.cos(a - .4), y1 - 9 * Math.sin(a - .4)); c.lineTo(x1 - 9 * Math.cos(a + .4), y1 - 9 * Math.sin(a + .4)); c.fill(); c.lineWidth = 1; if (lab) c.fillText(lab, x1 + 6, y1 + (y1 > y0 ? 12 : -4)); }

  const L = LABS[o.mode] || LABS.engine, KEY = "oc-englab-" + (o.mode || "engine");
  let vals = {}; try { vals = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  for (const [k, , , , , d] of L.sliders) if (vals[k] == null) vals[k] = d;
  box.innerHTML = `<div class="el-wrap"><div class="ot-panel el-stage"><div class="ot-k">${L.title}</div><canvas class="el-cv"></canvas></div>
    <div class="el-side"><div class="ot-panel el-ctl">${L.sliders.map(([k, lab, mn, mx, st]) => `<label class="el-sl"><span>${lab}<b data-v="${k}"></b></span><input type="range" min="${mn}" max="${mx}" step="${st}" value="${vals[k]}" data-k="${k}"></label>`).join("")}
    <button class="el-reset">Reset</button></div><div class="ot-panel el-out"></div></div></div>`;
  const cv = box.querySelector(".el-cv"), out = box.querySelector(".el-out");
  const render = () => {
    const r = L.calc(vals), w = cv.clientWidth || 560, h = Math.round(Math.min(360, Math.max(240, w * 0.6))), dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.height = h + "px"; }
    const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); c.font = "12px system-ui, sans-serif"; L.draw(c, w, h, vals, r);
    out.innerHTML = `<div class="ot-k">Results</div>` + r.out.map(([a, b, n]) => `<div class="el-row"><span>${a}</span><b>${b}</b>${n ? `<em>${n}</em>` : ""}</div>`).join("");
    box.querySelectorAll("[data-v]").forEach(e => e.textContent = " " + (+vals[e.dataset.v]).toLocaleString());
  };
  box.querySelectorAll("input[data-k]").forEach(i => i.oninput = () => { vals[i.dataset.k] = +i.value; localStorage.setItem(KEY, JSON.stringify(vals)); render(); });
  box.querySelector(".el-reset").onclick = () => { for (const [k, , , , , d] of L.sliders) vals[k] = d; localStorage.removeItem(KEY); box.querySelectorAll("input[data-k]").forEach(i => i.value = vals[i.dataset.k]); render(); };
  render();
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => render()).observe(cv);
  if (L.anim) { const tick = () => { if (!box.isConnected) return; render(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
}
