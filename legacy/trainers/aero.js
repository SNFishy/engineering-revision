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
