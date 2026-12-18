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
