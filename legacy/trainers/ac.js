// AC Power & Machines trainers (Kuphaldt, Lessons in Electric Circuits Vol. II).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix, rad, deg } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
  const rE = (lo, hi) => pick(E12) * Math.pow(10, ri(lo, hi) - 1);
  const ohm = r => r >= 1e6 ? sig(r / 1e6) + " MΩ" : r >= 1e3 ? sig(r / 1e3) + " kΩ" : sig(r) + " Ω";
  const cap = c => c >= 1e-6 ? sig(c * 1e6) + " µF" : c >= 1e-9 ? sig(c * 1e9) + " nF" : sig(c * 1e12) + " pF";
  const ind = l => l >= 1 ? sig(l) + " H" : l >= 1e-3 ? sig(l * 1e3) + " mH" : sig(l * 1e6) + " µH";

  const QBASIC = [
    ["The RMS value of a sine wave is…", "0.707 × peak", "0.637 × peak", "peak", "2 × peak", "V_rms = V_peak/√2."],
    ["Average value of a full sine wave over one cycle is…", "zero", "0.637 × peak", "0.707 × peak", "peak", "The half-cycle average is 0.637 × peak."],
    ["UK mains is 230 V RMS. Its peak is about…", "325 V", "230 V", "460 V", "163 V", "230 × √2."],
    ["Frequency and period are related by…", "f = 1/T", "f = T", "f = 2πT", "f = T²", "50 Hz has a period of 20 ms."],
    ["In a purely inductive circuit, current…", "lags voltage by 90°", "leads voltage by 90°", "is in phase", "lags by 180°", "ELI the ICE man."],
    ["In a purely capacitive circuit, current…", "leads voltage by 90°", "lags by 90°", "is in phase", "is zero", "ICE: current before voltage in a capacitor."],
    ["Inductive reactance increases with…", "frequency", "resistance", "capacitance", "time", "X_L = 2πfL."],
    ["Capacitive reactance decreases as…", "frequency rises", "frequency falls", "voltage rises", "resistance rises", "X_C = 1/(2πfC)."],
    ["Impedance is measured in…", "ohms", "henries", "farads", "watts", "Z combines resistance and reactance."],
    ["j in AC circuit maths represents…", "a 90° rotation (√−1)", "current", "joules", "a constant", "Electrical engineers use j because i is current."],
  ];
  const QRES = [
    ["At resonance in a series LC circuit, impedance is…", "minimum (just R)", "maximum", "infinite", "zero always", "X_L and X_C cancel."],
    ["At resonance in an ideal parallel LC tank, impedance is…", "maximum (very high)", "minimum", "zero", "equal to R", "The tank currents circulate, drawing little from the source."],
    ["A high Q factor means…", "a sharp, narrow resonance", "a wide bandwidth", "high resistance in series", "no resonance", "Bandwidth = f₀/Q."],
    ["A low-pass filter passes…", "frequencies below its cutoff", "frequencies above its cutoff", "only DC", "a band in the middle", "Simple RC low-pass: R in series, C to ground."],
    ["At the cutoff frequency of a first-order filter, the output is…", "70.7% of the input (−3 dB)", "50%", "0%", "100%", "Half-power point."],
    ["A band-stop (notch) filter…", "rejects a narrow band of frequencies", "passes a narrow band", "passes all", "only passes DC", "Used to remove mains hum."],
    ["A square wave contains…", "the fundamental plus odd harmonics", "only one frequency", "even harmonics only", "no harmonics", "Fourier series: 1, 3, 5, 7…"],
  ];
  const QPOWER = [
    ["True power is measured in…", "watts", "VAR", "VA", "ohms", "Only resistance dissipates real power."],
    ["Reactive power is measured in…", "VAR", "watts", "VA", "joules", "Energy that sloshes back and forth."],
    ["Power factor equals…", "true power / apparent power", "apparent / true", "reactive / true", "voltage / current", "PF = cos φ."],
    ["Power factor correction for an inductive load adds…", "capacitors in parallel", "inductors in series", "resistors", "fuses", "The capacitor supplies the reactive current locally."],
    ["Low power factor is bad because it…", "increases line current for the same real power", "saves energy", "reduces voltage drop", "cools cables", "Extra current means more I²R loss."],
    ["Three-phase line voltage in a star (Y) system is…", "√3 × phase voltage", "equal to phase voltage", "3 × phase voltage", "phase voltage / √3", "400 V line from 230 V phase."],
    ["In a delta system, line current is…", "√3 × phase current", "equal to phase current", "3 × phase current", "zero", "Line voltage equals phase voltage."],
    ["Three-phase phase sequence determines…", "a motor's direction of rotation", "frequency", "voltage", "power factor", "Swap two lines to reverse a motor."],
  ];
  const QMACH = [
    ["A transformer works by…", "mutual induction between coils", "resistance", "capacitance", "permanent magnets", "Only changing current induces voltage, so it needs AC."],
    ["A step-up transformer has…", "more secondary turns than primary", "fewer secondary turns", "equal turns", "no secondary", "V_s/V_p = N_s/N_p."],
    ["Transformer eddy-current losses are reduced by…", "laminating the core", "a thicker core", "solid iron", "more turns", "Thin insulated sheets break the current loops."],
    ["Power is transmitted at high voltage to…", "reduce current and I²R losses", "make it safer", "increase frequency", "reduce insulation", "Same power, lower current."],
    ["An induction motor's rotor turns slightly slower than the field. This difference is…", "slip", "lag", "torque", "reactance", "Without slip no current is induced in the rotor."],
    ["Synchronous speed of a 4-pole motor on 50 Hz is…", "1500 rpm", "3000 rpm", "1000 rpm", "750 rpm", "n = 120f/p."],
    ["A squirrel-cage rotor has…", "bars shorted by end rings", "brushes and slip rings", "permanent magnets", "a commutator", "Robust and simple."],
    ["A synchronous motor runs at…", "exactly synchronous speed", "slightly less than synchronous", "any speed", "twice synchronous", "Its rotor locks to the rotating field."],
    ["Single-phase induction motors need a…", "starting winding or capacitor", "three-phase supply", "DC field", "brushes", "A single phase gives no rotating field by itself."],
    ["A current transformer (CT) is used to…", "measure large AC currents safely", "step up voltage", "store energy", "filter harmonics", "Never open-circuit a loaded CT."],
  ];
  const QTL = [
    ["Characteristic impedance of a transmission line depends on…", "its L and C per unit length", "its length", "the load", "the frequency only", "Z₀ = √(L/C) for a lossless line."],
    ["A line terminated in its characteristic impedance…", "has no reflections", "reflects everything", "is a short circuit", "has standing waves", "The load absorbs all the power."],
    ["A quarter-wave line shorted at the end looks like…", "an open circuit at the input", "a short", "a resistor", "a capacitor always", "Impedance inverts over λ/4."],
    ["Standing waves are caused by…", "reflections from a mismatched load", "a matched load", "DC", "losses", "SWR measures the mismatch."],
    ["Common coax impedances are…", "50 Ω and 75 Ω", "300 Ω and 600 Ω", "1 Ω", "1 kΩ", "50 Ω for RF, 75 Ω for video/TV."],
  ];

  ER.addTrainers("ac", [
    { id: "ac-rms", name: "RMS, peak and frequency", desc: "Sine wave values.", gen() {
      const k = pick(["rms", "peak", "pp", "T"]);
      if (k === "rms") { const Vp = ri(5, 400); return { q: `A sine wave has a peak of ${Vp} V. RMS value?`, a: Vp / Math.SQRT2, unit: "V", ex: `V_rms = V_p/√2 = ${sig(Vp / Math.SQRT2)} V` }; }
      if (k === "peak") { const V = pick([12, 24, 110, 120, 230, 240, 400]); return { q: `Peak value of a ${V} V RMS sine wave?`, a: V * Math.SQRT2, unit: "V", ex: `V_p = √2 × ${V} = ${sig(V * Math.SQRT2)} V` }; }
      if (k === "pp") { const V = ri(5, 240); return { q: `Peak-to-peak value of a ${V} V RMS sine wave?`, a: 2 * V * Math.SQRT2, unit: "V", ex: `V_pp = 2√2 × ${V} = ${sig(2 * V * Math.SQRT2)} V` }; }
      const f = pick([50, 60, 400, 1000, 2500, 10000]); return { q: `Period of a ${f} Hz signal in ms?`, a: 1000 / f, unit: "ms", ex: `T = 1/f = ${sig(1000 / f)} ms` };
    } },
    { id: "ac-react", name: "Reactance", desc: "X_L = 2πfL, X_C = 1/(2πfC).", gen() {
      const f = pick([50, 60, 400, 1000, 10000, 100000]), k = pick(["L", "C"]);
      if (k === "L") { const L = rE(-1, 1) * 1e-3; return { q: `Reactance of ${ind(L)} at ${f} Hz?`, a: 2 * Math.PI * f * L, unit: "Ω", ex: `X_L = 2πfL = 2π × ${f} × ${sig(L)} = ${sig(2 * Math.PI * f * L)} Ω` }; }
      const C = rE(-1, 3) * 1e-9; return { q: `Reactance of ${cap(C)} at ${f} Hz?`, a: 1 / (2 * Math.PI * f * C), unit: "Ω", ex: `X_C = 1/(2πfC) = ${sig(1 / (2 * Math.PI * f * C))} Ω` };
    } },
    { id: "ac-imp", name: "Series impedance", desc: "Z = √(R² + X²) and phase angle.", gen() {
      const R = rE(1, 3), X = rE(1, 3), k = pick(["Z", "ph", "I"]), Z = Math.hypot(R, X), ph = deg(Math.atan2(X, R));
      if (k === "Z") return { q: `Series R = ${ohm(R)} and X_L = ${ohm(X)}. Impedance magnitude?`, a: Z, unit: "Ω", ex: `Z = √(R² + X²) = ${ohm(Z)}` };
      if (k === "ph") return { q: `Series R = ${ohm(R)} and X_L = ${ohm(X)}. Phase angle (degrees)?`, a: ph, unit: "°", tol: { abs: 0.3 }, ex: `φ = atan(X/R) = ${fix(ph, 1)}°, current lagging` };
      const V = pick([12, 24, 120, 230]); return { q: `${V} V AC across series R = ${ohm(R)}, X_L = ${ohm(X)}. Current in mA?`, a: V / Z * 1000, unit: "mA", ex: `I = V/Z = ${V}/${sig(Z)} = ${sig(V / Z * 1000)} mA` };
    } },
    { id: "ac-complex", name: "Complex numbers", desc: "Polar ↔ rectangular.", gen() {
      const k = pick(["p2r", "r2p"]);
      if (k === "p2r") { const m = ri(2, 200), a = ri(-85, 85), part = pick(["real", "imaginary"]); const v = part === "real" ? m * Math.cos(rad(a)) : m * Math.sin(rad(a)); return { q: `${m}∠${a}° in rectangular form: the ${part} part?`, a: v, ex: `${m}(cos ${a}° + j sin ${a}°) = ${sig(m * Math.cos(rad(a)))} + j${sig(m * Math.sin(rad(a)))}` }; }
      const x = ri(-50, 50), y = ri(-50, 50); if (!x && !y) return this.gen(); return { q: `Magnitude of ${x} ${y < 0 ? "−" : "+"} j${Math.abs(y)}?`, a: Math.hypot(x, y), ex: `|z| = √(${x}² + ${y}²) = ${sig(Math.hypot(x, y))}, angle ${fix(deg(Math.atan2(y, x)), 1)}°` };
    } },
    { id: "ac-basics", name: "AC ideas", desc: "Waveforms, phase, reactance.", gen: quiz(QBASIC) },
    { id: "ac-reson", name: "Resonance", desc: "f₀ = 1/(2π√(LC)).", gen() {
      const L = rE(-1, 1) * 1e-3, C = rE(-1, 3) * 1e-9, f = 1 / (2 * Math.PI * Math.sqrt(L * C));
      return { q: `Resonant frequency of ${ind(L)} with ${cap(C)} (kHz)?`, a: f / 1000, unit: "kHz", ex: `f₀ = 1/(2π√(LC)) = ${sig(f / 1000)} kHz` };
    } },
    { id: "ac-filter", name: "RC and RL filters", desc: "Cutoff frequency.", gen() {
      const R = rE(2, 4), C = rE(-1, 3) * 1e-9, fc = 1 / (2 * Math.PI * R * C);
      return { q: `Cutoff frequency of an RC filter with R = ${ohm(R)} and C = ${cap(C)} (Hz)?`, a: fc, unit: "Hz", ex: `f_c = 1/(2πRC) = ${sig(fc)} Hz` };
    } },
    { id: "ac-resq", name: "Resonance and filters ideas", desc: "Q, bandwidth, harmonics.", gen: quiz(QRES) },
    { id: "ac-xfmr", name: "Transformers", desc: "Turns ratio, voltage and current.", gen() {
      const Np = ri(50, 2000), Ns = ri(20, 2000), Vp = pick([120, 230, 400, 11000]), k = pick(["V", "I", "n"]);
      const Vs = Vp * Ns / Np;
      if (k === "V") return { q: `A transformer has ${Np} primary turns and ${Ns} secondary turns. ${Vp} V in. Secondary voltage?`, a: Vs, unit: "V", ex: `V_s = V_p N_s/N_p = ${Vp} × ${Ns}/${Np} = ${sig(Vs)} V` };
      const Is = rf(0.5, 20, 1); if (k === "I") return { q: `Ideal transformer ${Np}:${Ns}. Secondary current ${Is} A. Primary current?`, a: Is * Ns / Np, unit: "A", ex: `I_p = I_s N_s/N_p = ${sig(Is * Ns / Np)} A` };
      const V2 = pick([6, 12, 24, 48]); return { q: `Turns ratio N_p/N_s to get ${V2} V from ${Vp} V?`, a: Vp / V2, ex: `N_p/N_s = V_p/V_s = ${sig(Vp / V2)}` };
    } },
    { id: "ac-3ph", name: "Three-phase", desc: "Star and delta, √3, power.", gen() {
      const k = pick(["line", "phase", "P"]);
      if (k === "line") { const Vp = pick([120, 220, 230, 240, 277]); return { q: `Star-connected supply, ${Vp} V per phase. Line voltage?`, a: Vp * Math.sqrt(3), unit: "V", ex: `V_L = √3 V_ph = ${sig(Vp * Math.sqrt(3))} V` }; }
      if (k === "phase") { const VL = pick([208, 400, 415, 480, 690]); return { q: `Star-connected, ${VL} V line voltage. Phase voltage?`, a: VL / Math.sqrt(3), unit: "V", ex: `V_ph = V_L/√3 = ${sig(VL / Math.sqrt(3))} V` }; }
      const VL = pick([400, 415, 480]), I = ri(5, 200), pf = rf(0.7, 1, 2); return { q: `Three-phase load: ${VL} V line, ${I} A line current, power factor ${pf}. True power (kW)?`, a: Math.sqrt(3) * VL * I * pf / 1000, unit: "kW", ex: `P = √3 V_L I_L cos φ = ${sig(Math.sqrt(3) * VL * I * pf / 1000)} kW` };
    } },
    { id: "ac-pf", name: "Power factor", desc: "P, Q, S and correction.", gen() {
      const S = ri(1, 500), pf = rf(0.5, 0.98, 2), k = pick(["P", "Q", "pf"]);
      const P = S * pf, Q = S * Math.sqrt(1 - pf * pf);
      if (k === "P") return { q: `Apparent power ${S} kVA at power factor ${pf}. True power?`, a: P, unit: "kW", ex: `P = S cos φ = ${sig(P)} kW` };
      if (k === "Q") return { q: `Apparent power ${S} kVA at power factor ${pf}. Reactive power?`, a: Q, unit: "kVAR", ex: `Q = S sin φ = ${S} × ${fix(Math.sqrt(1 - pf * pf), 3)} = ${sig(Q)} kVAR` };
      return { q: `A load uses ${sig(P)} kW and ${sig(Q)} kVAR. Power factor?`, a: pf, tol: { abs: 0.01 }, ex: `S = √(P² + Q²) = ${sig(S)} kVA; PF = P/S = ${pf}` };
    } },
    { id: "ac-powq", name: "Power and three-phase ideas", desc: "P, Q, S and polyphase.", gen: quiz(QPOWER) },
    { id: "ac-motor", name: "Motor speed and slip", desc: "n_s = 120f/p.", gen() {
      const f = pick([50, 60]), p = pick([2, 4, 6, 8]), ns = 120 * f / p, k = pick(["ns", "s"]);
      if (k === "ns") return { q: `Synchronous speed of a ${p}-pole motor on ${f} Hz (rpm)?`, a: ns, unit: "rpm", ex: `n_s = 120f/p = 120 × ${f}/${p} = ${ns} rpm` };
      const n = ns * (1 - rf(0.01, 0.06, 3)); return { q: `A ${p}-pole ${f} Hz induction motor runs at ${Math.round(n)} rpm. Slip (%)?`, a: 100 * (ns - Math.round(n)) / ns, unit: "%", tol: { abs: 0.1 }, ex: `s = (n_s − n)/n_s = (${ns} − ${Math.round(n)})/${ns} = ${fix(100 * (ns - Math.round(n)) / ns, 2)}%` };
    } },
    { id: "ac-machq", name: "Transformers and motors ideas", desc: "Induction, losses, motors.", gen: quiz(QMACH) },
    { id: "ac-tline", name: "Transmission lines", desc: "Z₀, reflections, wavelength.", gen() {
      const k = pick(["z0", "lam", "gam"]);
      if (k === "z0") { const L = rf(0.2, 0.6, 2), C = ri(40, 120); return { q: `A line has ${L} µH/m and ${C} pF/m. Characteristic impedance?`, a: Math.sqrt(L * 1e-6 / (C * 1e-12)), unit: "Ω", ex: `Z₀ = √(L/C) = ${sig(Math.sqrt(L * 1e-6 / (C * 1e-12)))} Ω` }; }
      if (k === "lam") { const f = pick([1, 10, 100, 433, 900]), vf = rf(0.66, 0.95, 2); return { q: `Wavelength in a cable at ${f} MHz with velocity factor ${vf} (m)?`, a: 3e8 * vf / (f * 1e6), unit: "m", ex: `λ = v/f = ${vf} × 3×10⁸/${f}×10⁶ = ${sig(3e8 * vf / (f * 1e6))} m` }; }
      const Z0 = pick([50, 75]), ZL = pick([25, 50, 75, 100, 150, 300]); return { q: `Reflection coefficient for a ${Z0} Ω line into a ${ZL} Ω load?`, a: (ZL - Z0) / (ZL + Z0), tol: { abs: 0.005 }, ex: `Γ = (Z_L − Z₀)/(Z_L + Z₀) = ${fix((ZL - Z0) / (ZL + Z0), 3)}` };
    } },
    { id: "ac-tlq", name: "Transmission line ideas", desc: "Matching and standing waves.", gen: quiz(QTL) },
  ]);
})();
