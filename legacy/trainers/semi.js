// Electronics trainers (Kuphaldt, Lessons in Electric Circuits Vol. III: Semiconductors).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
  const rE = (lo, hi) => pick(E12) * Math.pow(10, ri(lo, hi) - 1);
  const ohm = r => r >= 1e6 ? sig(r / 1e6) + " MΩ" : r >= 1e3 ? sig(r / 1e3) + " kΩ" : sig(r) + " Ω";

  const QAMP = [
    ["Gain in decibels for a power ratio is…", "10 log(P_out/P_in)", "20 log(P_out/P_in)", "P_out/P_in", "log(P_in/P_out)", "Voltage gain in dB uses 20 log."],
    ["An active device can…", "control a larger power with a smaller signal", "only dissipate power", "store charge only", "generate energy from nothing", "Transistors and tubes are active; resistors are passive."],
    ["A gain of −3 dB means the power has…", "halved", "doubled", "dropped to zero", "tripled", "10 log(0.5) ≈ −3."],
    ["Cascaded stage gains in dB are…", "added", "multiplied", "divided", "averaged", "That's why dB is handy."],
  ];
  const QSS = [
    ["Silicon has how many valence electrons?", "4", "3", "5", "8", "Doping with 3- or 5-valent atoms makes P- or N-type."],
    ["N-type semiconductor is doped with…", "pentavalent atoms (e.g. phosphorus)", "trivalent atoms (e.g. boron)", "copper", "nothing", "The extra electron is a free carrier."],
    ["The majority carriers in P-type material are…", "holes", "electrons", "ions", "photons", "Trivalent dopants create holes."],
    ["The depletion region of a PN junction…", "has no free carriers", "is full of electrons", "conducts well", "only exists in metals", "Diffusion leaves fixed ions and a barrier potential."],
    ["The barrier potential of a silicon junction is about…", "0.7 V", "0.3 V", "1.5 V", "5 V", "Germanium is about 0.3 V."],
    ["Raising temperature in a semiconductor…", "lowers its resistance", "raises its resistance", "has no effect", "stops conduction", "More carriers are freed (negative temperature coefficient)."],
  ];
  const QDIODE = [
    ["A diode conducts when…", "forward biased above about 0.7 V (silicon)", "reverse biased", "at any voltage", "only with AC", "Anode positive with respect to cathode."],
    ["A Zener diode is used mainly as a…", "voltage reference/regulator", "rectifier", "light source", "amplifier", "It holds a steady reverse breakdown voltage."],
    ["A full-wave bridge rectifier uses…", "four diodes", "one diode", "two transistors", "a transformer only", "Two diodes conduct on each half-cycle."],
    ["The filter capacitor after a rectifier…", "smooths the ripple", "raises the frequency", "blocks DC", "acts as a fuse", "Larger C means less ripple."],
    ["An LED emits light when…", "forward biased", "reverse biased", "open circuit", "heated", "Electrons recombine with holes and release photons."],
    ["A clamper circuit…", "shifts a waveform's DC level", "cuts the peaks off", "rectifies", "amplifies", "A clipper cuts the peaks."],
    ["PIV (peak inverse voltage) is the…", "maximum reverse voltage a diode must withstand", "forward drop", "current rating", "LED colour", "Choose a diode rated above it."],
  ];
  const QBJT = [
    ["The three terminals of a BJT are…", "emitter, base, collector", "source, gate, drain", "anode, cathode, gate", "input, output, ground", "FETs have source, gate and drain."],
    ["In a BJT, a small base current controls a…", "larger collector current", "smaller collector current", "gate voltage", "base voltage only", "I_C = βI_B."],
    ["A BJT used as a switch operates in…", "cutoff and saturation", "the active region only", "breakdown", "reverse bias", "Fully off or fully on."],
    ["The common-emitter amplifier…", "inverts the signal and gives voltage gain", "has no gain", "is a voltage follower", "doesn't invert", "180° phase shift."],
    ["An emitter follower (common collector) has voltage gain of about…", "1", "β", "100", "0", "Used as a buffer: high input, low output impedance."],
    ["Voltage-divider bias is popular because it…", "makes the Q point stable against β changes", "uses no resistors", "needs no supply", "raises gain to infinity", "The base voltage is set by the divider."],
  ];
  const QFET = [
    ["A JFET is controlled by…", "gate-source voltage", "base current", "drain current", "temperature", "It's a voltage-controlled device."],
    ["A MOSFET's gate is…", "insulated from the channel by oxide", "connected directly", "a PN junction", "the drain", "Very high input impedance."],
    ["An enhancement-mode MOSFET is…", "normally off until gate voltage is applied", "normally on", "always on", "a diode", "Depletion mode is normally on."],
    ["MOSFETs are sensitive to…", "static discharge", "light", "magnetism", "humidity only", "The thin gate oxide can be punctured."],
    ["Pinch-off in a JFET is where…", "the channel narrows so drain current levels off", "the device fails", "the gate conducts", "current reverses", "I_D saturates at I_DSS when V_GS = 0."],
  ];
  const QTHY = [
    ["An SCR, once triggered, stays on until…", "current falls below the holding current", "the gate signal is removed", "voltage rises", "it cools", "It latches."],
    ["A TRIAC can conduct…", "in both directions", "in one direction only", "only DC", "never", "Used in AC dimmers and motor speed control."],
    ["A DIAC is often used to…", "trigger a TRIAC", "rectify", "amplify", "store energy", "It breaks over at a set voltage."],
    ["Phase-angle control varies power by…", "changing when in each half-cycle the device turns on", "changing frequency", "changing voltage", "adding resistance", "Later firing means less power."],
  ];
  const QOPAMP = [
    ["An ideal op-amp has…", "infinite gain and input impedance, zero output impedance", "unity gain", "zero input impedance", "no output", "Real op-amps come close."],
    ["With negative feedback, an op-amp drives its inputs to…", "the same voltage (virtual short)", "opposite voltages", "zero current output", "the supply rails", "Golden rules: V+ = V−, no input current."],
    ["A voltage follower has a gain of…", "1", "0", "−1", "infinity", "Output connected straight to inverting input."],
    ["A comparator op-amp circuit uses…", "no negative feedback", "negative feedback", "a capacitor in feedback", "a Zener", "Output swings to a rail."],
    ["An integrator has a…", "capacitor in the feedback path", "resistor in the feedback path", "diode", "inductor", "The output is proportional to the integral of the input."],
    ["Slew rate limits…", "how fast the output can change", "the DC gain", "input impedance", "noise", "Measured in V/µs."],
  ];
  const QPRAC = [
    ["A linear voltage regulator wastes power as…", "heat in the pass transistor", "light", "sound", "RF", "P = (V_in − V_out) × I."],
    ["A switching (switch-mode) supply is more efficient because…", "its transistor is fully on or off", "it uses no inductor", "it runs at 50 Hz", "it has no capacitor", "Little voltage across while conducting, little current while off."],
    ["Class A amplifiers conduct for…", "the full 360° of the signal", "180°", "less than 180°", "never", "Low distortion but poor efficiency."],
    ["Class B push-pull amplifiers suffer from…", "crossover distortion", "no distortion", "too much efficiency", "oscillation always", "Class AB biasing fixes it."],
    ["An oscillator needs positive feedback with a loop gain of…", "at least 1", "exactly 0", "less than 0.5", "−1", "Barkhausen criterion."],
  ];

  ER.addTrainers("semi", [
    { id: "sm-db", name: "Decibels", desc: "Power and voltage gain in dB.", gen() {
      const k = pick(["p", "v", "inv"]);
      if (k === "p") { const r = pick([2, 4, 10, 20, 50, 100, 1000, 0.5, 0.1]); return { q: `Power gain of ${r} in dB?`, a: 10 * Math.log10(r), unit: "dB", tol: { abs: 0.1 }, ex: `10 log ${r} = ${fix(10 * Math.log10(r), 2)} dB` }; }
      if (k === "v") { const r = pick([2, 5, 10, 31.6, 100, 0.5]); return { q: `Voltage gain of ${r} in dB?`, a: 20 * Math.log10(r), unit: "dB", tol: { abs: 0.1 }, ex: `20 log ${r} = ${fix(20 * Math.log10(r), 2)} dB` }; }
      const d = pick([3, 6, 10, 20, 30, 40]); return { q: `What power ratio is ${d} dB?`, a: 10 ** (d / 10), ex: `10^(${d}/10) = ${sig(10 ** (d / 10))}` };
    } },
    { id: "sm-amp", name: "Amplifier ideas", desc: "Gain and active devices.", gen: quiz(QAMP) },
    { id: "sm-ss", name: "Semiconductor theory", desc: "Doping, junctions, carriers.", gen: quiz(QSS) },
    { id: "sm-diode", name: "Diode circuits", desc: "Series resistor, LED current, ripple.", gen() {
      const k = pick(["led", "res", "rip"]);
      if (k === "led") { const Vs = pick([5, 9, 12, 24]), Vf = pick([1.8, 2.0, 2.2, 3.2]), I = pick([10, 15, 20]); return { q: `LED (V_f = ${Vf} V) at ${I} mA from ${Vs} V. Series resistor?`, a: (Vs - Vf) / (I / 1000), unit: "Ω", ex: `R = (V_s − V_f)/I = (${Vs} − ${Vf})/${I / 1000} = ${sig((Vs - Vf) / (I / 1000))} Ω` }; }
      if (k === "res") { const Vs = ri(3, 30), R = rE(2, 4); return { q: `A silicon diode in series with ${ohm(R)} across ${Vs} V (forward biased). Current in mA?`, a: (Vs - 0.7) / R * 1000, unit: "mA", ex: `I = (V − 0.7)/R = ${sig((Vs - 0.7) / R * 1000)} mA` }; }
      const I = rf(0.1, 3, 1), f = pick([50, 60]), C = pick([1000, 2200, 4700, 10000]); return { q: `Full-wave rectifier, ${f} Hz mains, load ${I} A, smoothing ${C} µF. Peak-to-peak ripple (V)?`, a: I / (2 * f * C * 1e-6), unit: "V", ex: `V_r ≈ I/(2fC) = ${I}/(2 × ${f} × ${C}×10⁻⁶) = ${sig(I / (2 * f * C * 1e-6))} V` };
    } },
    { id: "sm-zener", name: "Zener regulators", desc: "Series resistor and currents.", gen() {
      const Vin = pick([12, 15, 18, 24]), Vz = pick([5.1, 6.2, 9.1]), IL = ri(5, 50), Iz = ri(5, 20);
      return { q: `Zener regulator: ${Vin} V in, ${Vz} V Zener, ${IL} mA load, ${Iz} mA Zener current. Series resistor?`, a: (Vin - Vz) / ((IL + Iz) / 1000), unit: "Ω", ex: `R = (V_in − V_z)/(I_L + I_z) = ${fix(Vin - Vz, 2)}/${(IL + Iz) / 1000} = ${sig((Vin - Vz) / ((IL + Iz) / 1000))} Ω` };
    } },
    { id: "sm-diodeq", name: "Diode ideas", desc: "Rectifiers, Zeners, LEDs.", gen: quiz(QDIODE) },
    { id: "sm-bjt", name: "BJT calculations", desc: "β, switching, biasing.", gen() {
      const k = pick(["beta", "sw", "vce"]);
      if (k === "beta") { const b = ri(50, 300), IB = ri(5, 100); return { q: `A BJT with β = ${b} has ${IB} µA of base current. Collector current (mA)?`, a: b * IB / 1000, unit: "mA", ex: `I_C = βI_B = ${b} × ${IB} µA = ${sig(b * IB / 1000)} mA` }; }
      if (k === "sw") { const IC = ri(20, 500), b = ri(50, 200), Vin = pick([3.3, 5]); const IB = 5 * IC / b; return { q: `Switch a ${IC} mA load with a BJT (β = ${b}) from ${Vin} V logic, overdriving the base ×5. Base resistor?`, a: (Vin - 0.7) / (IB / 1000), unit: "Ω", ex: `I_B = 5 × ${IC}/${b} = ${sig(IB)} mA; R_B = (${Vin} − 0.7)/${sig(IB / 1000)} = ${sig((Vin - 0.7) / (IB / 1000))} Ω` }; }
      const Vcc = pick([9, 12, 15]), RC = rE(2, 3), IC = rf(0.5, Vcc / RC * 1000 * 0.9, 1); return { q: `V_CC = ${Vcc} V, R_C = ${ohm(RC)}, I_C = ${IC} mA. V_CE?`, a: Vcc - IC / 1000 * RC, unit: "V", ex: `V_CE = V_CC − I_C R_C = ${Vcc} − ${IC / 1000} × ${RC} = ${sig(Vcc - IC / 1000 * RC)} V` };
    } },
    { id: "sm-bjtq", name: "Transistor ideas", desc: "BJT regions and amplifiers.", gen: quiz(QBJT) },
    { id: "sm-fet", name: "FET ideas", desc: "JFETs and MOSFETs.", gen: quiz(QFET) },
    { id: "sm-jfet", name: "JFET current", desc: "Shockley's equation.", gen() {
      const Idss = ri(4, 20), Vp = -rf(2, 6, 1), Vgs = -rf(0, Math.abs(Vp) - 0.2, 1), I = Idss * (1 - Vgs / Vp) ** 2;
      return { q: `JFET: I_DSS = ${Idss} mA, V_P = ${Vp} V, V_GS = ${Vgs} V. Drain current (mA)?`, a: I, unit: "mA", ex: `I_D = I_DSS(1 − V_GS/V_P)² = ${Idss}(1 − ${Vgs}/${Vp})² = ${sig(I)} mA` };
    } },
    { id: "sm-thy", name: "Thyristor ideas", desc: "SCRs, TRIACs, DIACs.", gen: quiz(QTHY) },
    { id: "sm-opamp", name: "Op-amp gain", desc: "Inverting and non-inverting.", gen() {
      const Rf = rE(3, 5), Ri = rE(2, 4), k = pick(["inv", "non", "vo"]);
      if (k === "inv") return { q: `Inverting amplifier: R_f = ${ohm(Rf)}, R_in = ${ohm(Ri)}. Voltage gain?`, a: -Rf / Ri, ex: `A = −R_f/R_in = ${sig(-Rf / Ri)}` };
      if (k === "non") return { q: `Non-inverting amplifier: R_f = ${ohm(Rf)}, R_1 = ${ohm(Ri)}. Voltage gain?`, a: 1 + Rf / Ri, ex: `A = 1 + R_f/R_1 = ${sig(1 + Rf / Ri)}` };
      const Vin = rf(0.01, 0.5, 2); return { q: `Inverting amp, R_f = ${ohm(Rf)}, R_in = ${ohm(Ri)}, input ${Vin} V. Output (ignore saturation)?`, a: -Vin * Rf / Ri, unit: "V", ex: `V_out = −(R_f/R_in)V_in = ${sig(-Vin * Rf / Ri)} V` };
    } },
    { id: "sm-opq", name: "Op-amp ideas", desc: "Golden rules and circuits.", gen: quiz(QOPAMP) },
    { id: "sm-prac", name: "Practical circuit ideas", desc: "Regulators, amplifier classes, oscillators.", gen: quiz(QPRAC) },
    { id: "sm-reg", name: "Regulator power", desc: "Heat in a linear regulator.", gen() {
      const Vin = pick([9, 12, 15, 24]), Vo = pick([3.3, 5]), I = rf(0.05, 1.5, 2);
      return { q: `A linear regulator drops ${Vin} V to ${Vo} V at ${I} A. Power wasted as heat?`, a: (Vin - Vo) * I, unit: "W", ex: `P = (V_in − V_out) I = ${fix(Vin - Vo, 2)} × ${I} = ${sig((Vin - Vo) * I)} W; efficiency ${fix(100 * Vo / Vin, 0)}%` };
    } },
  ]);
})();
