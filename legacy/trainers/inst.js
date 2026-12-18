// Instrumentation & Control trainers (Kuphaldt, Lessons in Industrial Instrumentation).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, rs, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };

  const QINTRO = [
    ["The standard analogue instrument signal is…", "4–20 mA", "0–10 A", "0–230 V", "1–5 A", "A live zero at 4 mA lets you spot a broken wire."],
    ["The 3–15 psi signal standard is used in…", "pneumatic instruments", "electronic transmitters", "fieldbus", "thermocouples", "20% of 15 psi gives the live zero."],
    ["PV, SP and MV stand for…", "process variable, setpoint, manipulated variable", "pressure, speed, mass", "power, signal, meter", "primary, secondary, manual", "The controller compares PV with SP and adjusts MV."],
    ["A transmitter…", "converts a measurement into a standard signal", "controls the process", "is a valve", "stores data", "e.g. pressure → 4–20 mA."],
    ["The final control element is usually a…", "control valve", "transmitter", "recorder", "thermocouple", "It changes the process (flow, heat, etc.)."],
    ["A P&ID shows…", "piping, instruments and control loops", "wiring terminals only", "the plant's cost", "maintenance schedules", "Piping and Instrumentation Diagram."],
    ["In ISA tag 'FIC-101', the letters mean…", "Flow Indicating Controller", "Fuel Ignition Control", "Field Instrument Channel", "Fixed Integral Constant", "First letter = measured variable."],
    ["In ISA tags, 'T' as the first letter means…", "temperature", "transmitter", "time", "torque", "As a later letter T means transmitter."],
    ["A loop diagram shows…", "every wire and terminal in one control loop", "the plant layout", "the control strategy only", "pipe sizes", "Used for wiring and troubleshooting."],
    ["HART communication…", "superimposes a digital signal on a 4–20 mA loop", "replaces 4–20 mA wiring", "uses fibre optics", "is pneumatic", "FSK at 1200/2200 Hz."],
  ];
  const QDISC = [
    ["A discrete (on/off) sensor's 'normal' state means…", "its state with no stimulus present", "its usual operating state", "on", "off", "e.g. a normally open pressure switch at low pressure."],
    ["A proximity sensor detects…", "nearby objects without contact", "pressure", "temperature", "flow", "Inductive for metal, capacitive for most materials."],
    ["A sinking (NPN) sensor output…", "switches the load to ground", "switches the load to +V", "outputs 4–20 mA", "is pneumatic", "Sourcing (PNP) switches to +V."],
    ["A PLC scan cycle is…", "read inputs, execute program, write outputs", "random", "outputs first", "only on demand", "Repeats every few milliseconds."],
    ["In PLC ladder, an XIC instruction is true when…", "the bit is 1", "the bit is 0", "the input is broken", "the scan ends", "Examine If Closed."],
    ["A PLC TON timer…", "turns its done bit on after the preset time with the rung true", "counts pulses", "resets at power-up only", "inverts inputs", "On-delay."],
    ["A motor starter's overload relay protects against…", "sustained overcurrent", "short circuits only", "low voltage", "high speed", "Thermal or electronic heaters trip it."],
    ["A solenoid valve is a…", "discrete (on/off) control element", "modulating valve", "sensor", "transmitter", "An electromagnet opens or closes it."],
  ];
  const QANA = [
    ["A loop-powered transmitter gets its power from…", "the 4–20 mA loop itself", "a separate mains supply", "a battery always", "the PLC output", "Two-wire transmitters."],
    ["A 250 Ω resistor in a 4–20 mA loop gives…", "1–5 V", "0–10 V", "4–20 V", "0–5 V", "V = IR."],
    ["A pneumatic flapper-nozzle mechanism…", "converts small motion into a pressure change", "measures temperature", "drives motors", "is electrical", "Basis of pneumatic instruments."],
    ["An I/P transducer converts…", "current to pneumatic pressure", "pressure to current", "voltage to current", "flow to pressure", "Drives pneumatic valves from a 4–20 mA signal."],
    ["Calibration 'zero' adjusts the…", "output at the lowest range value", "slope of the response", "linearity", "noise", "Span adjusts the slope."],
    ["An 'as-found' record during calibration documents…", "the instrument's errors before adjustment", "after adjustment", "the purchase date", "the operator", "As-left records the result after adjustment."],
    ["Hysteresis error shows as…", "different readings going up and going down", "a constant offset", "a wrong slope", "random noise", "Often from friction or backlash."],
  ];
  const QMEAS = [
    ["A manometer measures pressure from…", "the height of a liquid column", "electrical resistance", "a spring", "temperature", "p = ρgh."],
    ["A Bourdon tube…", "straightens as internal pressure rises", "bends inward", "melts", "is a temperature sensor", "Classic pressure gauge element."],
    ["Differential-pressure level measurement uses…", "the hydrostatic head of the liquid", "ultrasound", "radar", "floats only", "h = Δp/(ρg)."],
    ["Radar and ultrasonic level sensors use…", "echo time of flight", "pressure", "weight", "conductivity", "Distance = speed × time / 2."],
    ["A thermocouple produces a voltage from…", "the junction of two dissimilar metals (Seebeck effect)", "resistance change", "light", "pressure", "Needs cold-junction compensation."],
    ["An RTD (e.g. Pt100) measures temperature by…", "resistance change of platinum", "voltage generated", "expansion of liquid", "infrared", "100 Ω at 0 °C."],
    ["An orifice plate flowmeter: flow is proportional to…", "√(Δp)", "Δp", "Δp²", "1/Δp", "So a square-root extractor is needed."],
    ["A magnetic flowmeter needs the fluid to be…", "electrically conductive", "a gas", "clean oil", "non-conductive", "Faraday's law: V = BLv."],
    ["Coriolis flowmeters measure…", "mass flow directly", "volume only", "level", "pressure", "Also give density."],
    ["A turbine flowmeter's pulse frequency is proportional to…", "volumetric flow rate", "pressure", "temperature", "density", "K-factor in pulses per unit volume."],
  ];
  const QVALVE = [
    ["A fail-closed (air-to-open) valve on air loss…", "closes", "opens", "stays where it is", "vibrates", "Chosen for safety."],
    ["A valve positioner…", "makes the valve stem match the control signal accurately", "measures flow", "replaces the actuator", "is a safety valve", "It overcomes friction and pressure forces."],
    ["Cavitation in a control valve occurs when…", "pressure drops below vapour pressure then recovers", "the valve is fully open", "flow stops", "the fluid is a gas", "Bubbles collapse and erode the trim."],
    ["Flow coefficient Cv is…", "US gal/min of water at 1 psi drop", "the valve's diameter", "pressure rating", "stem travel", "Q = Cv√(ΔP/SG)."],
    ["An equal-percentage valve characteristic…", "gives the same % flow change for each equal step in travel", "is linear", "opens quickly", "never closes", "Common in process control."],
    ["Variable-frequency drives control motor speed by…", "varying output frequency (and voltage)", "adding resistance", "changing poles", "reducing current only", "V/Hz control."],
  ];
  const QCTRL = [
    ["Proportional-only control usually leaves a…", "steady-state offset", "perfect result", "oscillation always", "zero gain", "Integral action removes it."],
    ["Integral action responds to…", "the accumulated error over time", "the rate of change of error", "the setpoint only", "noise", "Too much causes overshoot and oscillation."],
    ["Derivative action responds to…", "the rate of change of the error or PV", "the total error", "the setpoint", "the valve position", "Adds damping; amplifies noise."],
    ["A direct-acting controller…", "increases output as PV rises", "decreases output as PV rises", "has no output", "is manual only", "Choose action so the loop is negative feedback."],
    ["Proportional band (%) relates to gain by…", "PB = 100/K_p", "PB = K_p", "PB = 100 × K_p", "PB = K_p²", "Small PB means high gain."],
    ["Dead time in a process is…", "a delay before the PV starts to respond", "valve friction", "the setpoint", "noise", "Hard to control; limits gain."],
    ["Cascade control uses…", "a primary controller setting the setpoint of a secondary loop", "two valves in series", "feedforward only", "manual mode", "The inner loop fixes fast disturbances."],
    ["Feedforward control acts on…", "a measured disturbance before it affects the PV", "the PV error", "the output only", "nothing", "Usually combined with feedback."],
    ["Ratio control keeps…", "one flow in proportion to another", "temperature constant", "level constant", "pressure zero", "e.g. fuel to air."],
    ["The Ziegler–Nichols method is used for…", "tuning PID controllers", "calibrating transmitters", "sizing valves", "wiring loops", "Ultimate gain and period."],
  ];
  const QSAFE = [
    ["A Safety Instrumented System (SIS)…", "is separate from the basic control system", "replaces the controller", "is a valve", "is optional", "Independent layer of protection."],
    ["SIL stands for…", "Safety Integrity Level", "Standard Instrument Loop", "Signal Input Level", "System Interlock Logic", "SIL 1–4; higher is more reliable."],
    ["Intrinsic safety works by…", "limiting energy so it can't ignite a hazardous atmosphere", "a flameproof box", "purging with air", "using no electricity", "Barriers limit voltage and current."],
    ["A hazardous area Zone 0 has…", "explosive gas present continuously or for long periods", "no gas", "gas rarely", "only dust", "Zone 1 likely, Zone 2 unlikely."],
    ["2-out-of-3 (2oo3) voting…", "trips when any two of three sensors agree", "needs all three", "uses one sensor", "never trips", "Balances safety and false trips."],
    ["A rupture disc is a…", "one-time pressure relief device", "flow sensor", "valve positioner", "thermocouple", "Bursts at its rated pressure."],
  ];

  ER.addTrainers("inst", [
    { id: "in-ma", name: "4–20 mA scaling", desc: "Signal ↔ process value.", gen() {
      const lo = pick([0, 0, 50, -20, 100]), span = pick([100, 200, 250, 500, 1000, 150]), hi = lo + span, unit = pick(["°C", "kPa", "L/min", "%", "m³/h"]), k = pick(["toI", "toPV", "pct"]);
      if (k === "toI") { const pv = +(lo + Math.random() * span).toFixed(1); const I = 4 + 16 * (pv - lo) / span; return { q: `A transmitter ranged ${lo}–${hi} ${unit} reads ${pv} ${unit}. Loop current?`, a: I, unit: "mA", tol: { abs: 0.03 }, ex: `I = 4 + 16 × (${pv} − ${lo})/${span} = ${fix(I, 3)} mA` }; }
      if (k === "toPV") { const I = rf(4, 20, 2); return { q: `A ${lo}–${hi} ${unit} transmitter sends ${I} mA. Process value?`, a: lo + span * (I - 4) / 16, unit, ex: `PV = ${lo} + ${span} × (${I} − 4)/16 = ${sig(lo + span * (I - 4) / 16)} ${unit}` }; }
      const I = rf(4, 20, 2); return { q: `${I} mA is what percent of range?`, a: 100 * (I - 4) / 16, unit: "%", tol: { abs: 0.2 }, ex: `(${I} − 4)/16 × 100 = ${fix(100 * (I - 4) / 16, 2)}%` };
    } },
    { id: "in-psi", name: "3–15 psi scaling", desc: "Pneumatic signals.", gen() {
      const pct = ri(0, 100), k = pick(["toP", "toPct"]);
      if (k === "toP") return { q: `What pneumatic signal (psi) is ${pct}% of range?`, a: 3 + 12 * pct / 100, unit: "psi", tol: { abs: 0.05 }, ex: `3 + 12 × ${pct}/100 = ${fix(3 + 12 * pct / 100, 2)} psi` };
      const p = rf(3, 15, 1); return { q: `${p} psi is what % of a 3–15 psi range?`, a: 100 * (p - 3) / 12, unit: "%", tol: { abs: 0.2 }, ex: `(${p} − 3)/12 × 100 = ${fix(100 * (p - 3) / 12, 1)}%` };
    } },
    { id: "in-intro", name: "Instrumentation basics", desc: "Signals, loops, tags, documents.", gen: quiz(QINTRO) },
    { id: "in-disc", name: "Discrete devices and PLCs", desc: "Switches, sensors, ladder, timers.", gen: quiz(QDISC) },
    { id: "in-ana", name: "Analogue and pneumatic instruments", desc: "Transmitters, I/P, calibration.", gen: quiz(QANA) },
    { id: "in-cal", name: "Calibration error", desc: "Error as % of span.", gen() {
      const lo = 0, span = pick([100, 200, 250, 500]), pv = ri(0, span), I = 4 + 16 * pv / span, err = rf(-0.3, 0.3, 2), Im = I + err;
      return { q: `Calibrating a 0–${span} kPa transmitter: input ${pv} kPa, ideal ${fix(I, 2)} mA, measured ${fix(Im, 2)} mA. Error as % of span?`, a: 100 * err / 16, unit: "%", tol: { abs: 0.03 }, ex: `(${fix(Im, 2)} − ${fix(I, 2)})/16 × 100 = ${fix(100 * err / 16, 3)}%` };
    } },
    { id: "in-press", name: "Pressure and level", desc: "Hydrostatic head and units.", gen() {
      const k = pick(["h", "lvl", "conv"]);
      if (k === "h") { const h = rf(0.5, 20, 1), sg = pick([1, 0.8, 1.2, 0.7]); return { q: `Pressure at the bottom of ${h} m of liquid with SG ${sg} (kPa)?`, a: 1000 * sg * 9.81 * h / 1000, unit: "kPa", ex: `p = ρgh = ${1000 * sg} × 9.81 × ${h} = ${sig(sg * 9.81 * h)} kPa` }; }
      if (k === "lvl") { const dp = rf(5, 150, 1), sg = pick([1, 0.85, 1.1]); return { q: `A DP transmitter reads ${dp} kPa on a tank of SG ${sg}. Liquid level (m)?`, a: dp / (sg * 9.81), unit: "m", ex: `h = Δp/(ρg) = ${dp}/(${sg} × 9.81) = ${sig(dp / (sg * 9.81))} m` }; }
      const p = ri(5, 500); return { q: `Convert ${p} psi to kPa.`, a: p * 6.895, unit: "kPa", ex: `${p} × 6.895 = ${sig(p * 6.895)} kPa` };
    } },
    { id: "in-temp", name: "Temperature sensors", desc: "RTD resistance.", gen() {
      const T = ri(-50, 400), R = 100 * (1 + 0.00385 * T), k = pick(["R", "T"]);
      if (k === "R") return { q: `Resistance of a Pt100 RTD (α = 0.00385) at ${T} °C?`, a: R, unit: "Ω", tol: { abs: 0.1 }, ex: `R = 100(1 + 0.00385 × ${T}) = ${fix(R, 2)} Ω` };
      return { q: `A Pt100 (α = 0.00385) reads ${fix(R, 2)} Ω. Temperature?`, a: T, unit: "°C", tol: { abs: 0.3 }, ex: `T = (R/100 − 1)/0.00385 = ${T} °C` };
    } },
    { id: "in-flow", name: "Flow measurement", desc: "Square-root DP flow, K-factor.", gen() {
      const k = pick(["dp", "kf"]);
      if (k === "dp") { const Q1 = ri(50, 500), r = pick([0.25, 0.5, 2, 4, 0.81, 1.44]); return { q: `An orifice gives ${Q1} L/min at full DP. If DP changes to ${r}× full scale, flow?`, a: Q1 * Math.sqrt(r), unit: "L/min", ex: `Q ∝ √Δp: ${Q1} × √${r} = ${sig(Q1 * Math.sqrt(r))} L/min` }; }
      const K = ri(10, 500), f = ri(10, 2000); return { q: `A turbine meter has K = ${K} pulses/L and outputs ${f} Hz. Flow in L/min?`, a: f / K * 60, unit: "L/min", ex: `Q = f/K × 60 = ${sig(f / K * 60)} L/min` };
    } },
    { id: "in-meas", name: "Measurement ideas", desc: "Pressure, level, temperature, flow.", gen: quiz(QMEAS) },
    { id: "in-valve", name: "Valve sizing", desc: "Q = Cv√(ΔP/SG).", gen() {
      const Cv = ri(2, 200), dp = rf(1, 50, 1), sg = pick([1, 0.8, 1.2]), k = pick(["Q", "Cv"]);
      const Q = Cv * Math.sqrt(dp / sg);
      if (k === "Q") return { q: `Valve Cv = ${Cv}, ΔP = ${dp} psi, SG = ${sg}. Flow (US gal/min)?`, a: Q, unit: "gpm", ex: `Q = Cv√(ΔP/SG) = ${Cv} × √(${dp}/${sg}) = ${sig(Q)} gpm` };
      return { q: `What Cv passes ${sig(Q)} gpm of liquid (SG ${sg}) at ${dp} psi drop?`, a: Cv, ex: `Cv = Q/√(ΔP/SG) = ${Cv}` };
    } },
    { id: "in-valveq", name: "Valves and drives", desc: "Actuators, positioners, VFDs.", gen: quiz(QVALVE) },
    { id: "in-pid", name: "PID output", desc: "P, I and band calculations.", gen() {
      const k = pick(["p", "pb", "i"]);
      if (k === "p") { const Kp = rf(0.5, 4, 1), sp = ri(40, 60), pv = sp + ri(-10, 10), bias = 50; return { q: `P-only controller, gain ${Kp}, bias ${bias}%, SP ${sp}%, PV ${pv}% (reverse acting). Output %?`, a: bias + Kp * (sp - pv), unit: "%", tol: { abs: 0.1 }, ex: `Out = bias + K_p(SP − PV) = ${bias} + ${Kp} × ${sp - pv} = ${fix(bias + Kp * (sp - pv), 1)}%` }; }
      if (k === "pb") { const pb = pick([20, 25, 40, 50, 100, 200, 250]); return { q: `Gain of a controller with a proportional band of ${pb}%?`, a: 100 / pb, ex: `K_p = 100/PB = ${sig(100 / pb)}` }; }
      const Kp = rf(0.5, 3, 1), Ti = ri(1, 10), e = ri(1, 10), t = ri(1, 10); return { q: `PI controller K_p = ${Kp}, T_i = ${Ti} min. A constant error of ${e}% lasts ${t} min. How much has the integral term added (%)?`, a: Kp * e * t / Ti, unit: "%", tol: { abs: 0.05 }, ex: `ΔOut = K_p × e × t/T_i = ${Kp} × ${e} × ${t}/${Ti} = ${sig(Kp * e * t / Ti)}%` };
    } },
    { id: "in-ctrl", name: "Control loop ideas", desc: "PID, dynamics, strategies.", gen: quiz(QCTRL) },
    { id: "in-safe", name: "Process safety ideas", desc: "SIS, SIL, hazardous areas.", gen: quiz(QSAFE) },
  ]);
})();
