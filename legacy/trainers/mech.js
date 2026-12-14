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
