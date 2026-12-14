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
