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
