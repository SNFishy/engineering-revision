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
