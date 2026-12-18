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
