// Digital & Logic trainers (Kuphaldt, Lessons in Electric Circuits Vol. IV: Digital).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const bin = (n, w) => n.toString(2).padStart(w || 1, "0");
  const GATES = { AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b, XNOR: (a, b) => 1 - (a ^ b) };

  const QNUM = [
    ["Hexadecimal uses base…", "16", "8", "2", "10", "Digits 0–9 and A–F."],
    ["One hex digit represents how many bits?", "4", "8", "2", "16", "A nibble."],
    ["BCD stands for…", "binary-coded decimal", "base conversion digit", "bit count display", "byte carry digit", "Each decimal digit gets its own 4 bits."],
    ["Two's complement is used to represent…", "negative binary numbers", "fractions", "letters", "hex digits", "Invert the bits and add one."],
    ["An 8-bit unsigned number can hold values up to…", "255", "256", "127", "1024", "2⁸ − 1."],
    ["Overflow in signed addition happens when…", "the result is too large for the bit width", "a carry-in occurs", "the numbers are equal", "you add zero", "e.g. two positives giving a negative."],
  ];
  const QGATE = [
    ["A NAND gate output is 0 only when…", "all inputs are 1", "any input is 1", "all inputs are 0", "inputs differ", "NOT-AND."],
    ["An XOR gate outputs 1 when…", "the inputs differ", "both are 1", "both are 0", "always", "Exclusive OR."],
    ["NAND and NOR are called universal gates because…", "any logic function can be built from either one", "they are cheapest", "they are fastest", "they have three inputs", "You can make NOT, AND and OR from NANDs alone."],
    ["TTL logic normally runs from…", "5 V", "12 V", "3.3 V only", "24 V", "CMOS runs from 3 to 15 V or lower."],
    ["CMOS logic draws very little current when…", "it isn't switching", "it is switching", "it is hot", "outputs are high", "Static power is tiny."],
    ["An open-collector output…", "can only pull low; it needs a pull-up resistor", "can only pull high", "is always high", "is tri-state", "Used for wired-AND buses."],
    ["A tri-state output has states 0, 1 and…", "high impedance (disconnected)", "2", "undefined", "−1", "Lets many devices share a bus."],
    ["Fan-out is…", "how many inputs one output can drive", "the number of gate inputs", "heat output", "speed", "Exceed it and logic levels fail."],
  ];
  const QBOOL = [
    ["De Morgan: NOT(A AND B) equals…", "(NOT A) OR (NOT B)", "(NOT A) AND (NOT B)", "A OR B", "A AND B", "Break the bar, change the sign."],
    ["A + 1 in Boolean algebra equals…", "1", "A", "0", "A + A", "OR with 1 is always 1."],
    ["A · A̅ equals…", "0", "1", "A", "A̅", "A thing and its complement can't both be true."],
    ["A + AB simplifies to…", "A", "B", "AB", "A + B", "Absorption."],
    ["In a Karnaugh map, adjacent cells differ by…", "one variable", "two variables", "nothing", "all variables", "Gray-code ordering."],
    ["K-map groups must contain…", "a power of 2 cells (1, 2, 4, 8…)", "any number of cells", "exactly 3 cells", "odd numbers", "Bigger groups give simpler terms."],
    ["A 'don't care' cell can be treated as…", "0 or 1, whichever helps", "always 1", "always 0", "an error", "Shown as X or d."],
    ["Sum-of-products form is a…", "set of AND terms ORed together", "set of OR terms ANDed together", "single gate", "truth table", "Product-of-sums is the reverse."],
  ];
  const QRELAY = [
    ["In ladder logic, rungs are drawn between…", "two vertical power rails", "two horizontal lines", "two relays", "the PLC and the PC", "L1 and L2 (or + and −)."],
    ["A normally open (NO) contact…", "closes when the coil is energised", "opens when energised", "is always closed", "is a fuse", "Normally means de-energised state."],
    ["A seal-in (latching) circuit uses…", "a contact from the coil in parallel with the start button", "two coils", "a fuse", "a timer only", "The coil keeps itself on after the button is released."],
    ["Interlocks in motor control stop…", "forward and reverse contactors closing together", "the motor starting", "overload", "lights", "Each contactor's NC contact is in the other's circuit."],
    ["A time-delay relay with TON behaviour…", "closes its contact after a delay when energised", "opens instantly", "never closes", "counts pulses", "On-delay timer."],
    ["Switch bounce is…", "rapid on-off chatter as contacts close", "the switch breaking", "a slow switch", "noise in relays only", "Debounce with RC filters, flip-flops or software."],
  ];
  const QSEQ = [
    ["A flip-flop stores…", "one bit", "one byte", "an analogue voltage", "nothing", "The basic memory cell."],
    ["An SR latch's invalid state is…", "S = 1 and R = 1 (for a NOR latch)", "S = 0, R = 0", "S = 1, R = 0", "S = 0, R = 1", "Both outputs would be forced the same."],
    ["A D flip-flop copies D to Q…", "on the clock edge", "continuously", "never", "when Q is 1", "Edge-triggered storage."],
    ["A JK flip-flop with J = K = 1…", "toggles on each clock", "resets", "sets", "holds", "Used to build counters."],
    ["A ripple counter's main drawback is…", "propagation delay adding up through stages", "it can't count", "it needs no clock", "it uses too few flip-flops", "Synchronous counters clock all stages together."],
    ["A shift register moves data…", "one position per clock pulse", "randomly", "only at power-up", "two bits at once always", "Used for serial ↔ parallel conversion."],
    ["A 555 timer in astable mode produces…", "a continuous square wave", "one pulse", "DC", "a sine wave", "Monostable gives a single timed pulse."],
    ["A mod-10 counter counts…", "0 to 9 then resets", "0 to 10", "0 to 15", "in tens", "Decade counter."],
  ];
  const QDAC = [
    ["The resolution of an n-bit ADC is…", "full scale / 2ⁿ", "full scale × n", "2n", "n/full scale", "More bits, smaller steps."],
    ["A successive-approximation ADC…", "tests each bit from MSB down", "counts up from zero every time", "uses no DAC", "is the slowest type", "n steps for n bits."],
    ["A flash ADC is…", "the fastest, using a comparator per level", "the slowest", "single-comparator", "only 1-bit", "2ⁿ − 1 comparators."],
    ["The Nyquist rate requires sampling at…", "more than twice the highest frequency", "the same frequency", "half the frequency", "10 Hz", "Otherwise aliasing occurs."],
    ["Aliasing is prevented by…", "an anti-aliasing low-pass filter before the ADC", "a high-pass filter after", "more bits", "a faster CPU", "Remove frequencies above half the sample rate."],
    ["An R-2R ladder is a type of…", "DAC", "ADC", "counter", "memory", "Only two resistor values needed."],
  ];
  const QCOMMS = [
    ["Serial communication sends bits…", "one after another on one line", "all at once on many lines", "as analogue voltages", "only wirelessly", "Parallel uses many lines."],
    ["Baud rate is…", "symbols per second", "bytes per minute", "voltage", "bits per byte", "For simple binary signalling it equals bits per second."],
    ["RS-232 uses…", "single-ended voltages relative to ground", "differential pairs", "light", "current loops only", "RS-485 is differential and longer range."],
    ["A parity bit detects…", "single-bit errors", "all errors", "no errors", "lost packets", "Even or odd parity."],
    ["Half-duplex means…", "both directions, but one at a time", "one direction only", "both directions at once", "no communication", "Full duplex is simultaneous."],
    ["RAM is…", "volatile read/write memory", "permanent memory", "read-only", "magnetic tape", "Loses data without power."],
    ["EEPROM and flash memory are…", "non-volatile and electrically erasable", "volatile", "write-once", "mechanical", "Keep data with no power."],
    ["The ALU in a CPU…", "performs arithmetic and logic operations", "stores programs", "fetches instructions only", "drives the display", "Arithmetic Logic Unit."],
    ["A look-up table (LUT) can replace logic by…", "storing outputs at each input address", "using relays", "adding gates", "averaging", "Memory as a function generator; FPGAs use them."],
  ];

  ER.addTrainers("digital", [
    { id: "dg-conv", name: "Number conversions", desc: "Binary, decimal, hex, octal.", gen() {
      const n = ri(1, 255), k = pick(["d2b", "b2d", "d2h", "h2d", "d2o"]), h = n.toString(16).toUpperCase();
      if (k === "d2b") return { q: `Convert ${n} to binary.`, accept: [bin(n), bin(n, 8)], ex: `${n} = ${bin(n, 8)}₂` };
      if (k === "b2d") return { q: `Convert ${bin(n, 8)}₂ to decimal.`, a: n, ex: `Add the place values: ${n}` };
      if (k === "d2h") return { q: `Convert ${n} to hexadecimal.`, accept: [h, "0x" + h, h.padStart(2, "0")], ex: `${n} = 0x${h.padStart(2, "0")}` };
      if (k === "h2d") return { q: `Convert 0x${h} to decimal.`, a: n, ex: `0x${h} = ${n}` };
      return { q: `Convert ${n} to octal.`, accept: [n.toString(8)], ex: `${n} = ${n.toString(8)}₈` };
    } },
    { id: "dg-arith", name: "Binary arithmetic", desc: "Addition and two's complement.", gen() {
      const k = pick(["add", "tc", "tcv"]);
      if (k === "add") { const a = ri(1, 120), b = ri(1, 120); return { q: `Add ${bin(a, 8)} + ${bin(b, 8)} (give the binary result).`, accept: [bin(a + b), bin(a + b, 8)], ex: `${a} + ${b} = ${a + b} = ${bin(a + b, 8)}` }; }
      if (k === "tc") { const n = ri(1, 127); return { q: `8-bit two's complement of −${n}?`, accept: [bin(256 - n, 8)], ex: `${bin(n, 8)} → invert → add 1 → ${bin(256 - n, 8)}` }; }
      const v = ri(128, 255); return { q: `Value of the signed 8-bit number ${bin(v, 8)}?`, a: v - 256, ex: `MSB is 1, so it's negative: ${v} − 256 = ${v - 256}` };
    } },
    { id: "dg-numq", name: "Number system ideas", desc: "Bases, BCD, complements.", gen: quiz(QNUM) },
    { id: "dg-gate", name: "Gate outputs", desc: "Evaluate logic gates.", gen() {
      const g = pick(Object.keys(GATES)), a = ri(0, 1), b = ri(0, 1);
      return { q: `Output of a 2-input ${g} gate with A = ${a}, B = ${b}?`, a: GATES[g](a, b), tol: { abs: 0.1 }, ex: `${g}(${a}, ${b}) = ${GATES[g](a, b)}` };
    } },
    { id: "dg-expr", name: "Evaluate expressions", desc: "Boolean expressions with values.", gen() {
      const A = ri(0, 1), B = ri(0, 1), C = ri(0, 1), n = x => 1 - x;
      const E = pick([["A·B + C", (A & B) | C], ["(A + B)·C̅", (A | B) & n(C)], ["A̅·B + A·C", (n(A) & B) | (A & C)], ["A ⊕ B ⊕ C", A ^ B ^ C], ["(A·B)̅ + B·C", n(A & B) | (B & C)], ["A·(B + C̅)", A & (B | n(C))]]);
      return { q: `Evaluate ${E[0]} for A = ${A}, B = ${B}, C = ${C}.`, a: E[1], tol: { abs: 0.1 }, ex: `Substitute and work inside out: result ${E[1]}.` };
    } },
    { id: "dg-gateq", name: "Gate ideas", desc: "Gate types and logic families.", gen: quiz(QGATE) },
    { id: "dg-bool", name: "Boolean algebra", desc: "Laws and K-maps.", gen: quiz(QBOOL) },
    { id: "dg-ladder", name: "Relays and ladder logic", desc: "Contacts, seal-in, interlocks.", gen: quiz(QRELAY) },
    { id: "dg-seq", name: "Flip-flops and counters", desc: "Latches, counters, registers.", gen: quiz(QSEQ) },
    { id: "dg-count", name: "Counter maths", desc: "Modulus, states, frequency division.", gen() {
      const k = pick(["ff", "div", "max"]);
      if (k === "ff") { const m = ri(3, 200); return { q: `Minimum number of flip-flops for a mod-${m} counter?`, a: Math.ceil(Math.log2(m)), ex: `2ⁿ ≥ ${m} → n = ${Math.ceil(Math.log2(m))}` }; }
      if (k === "div") { const f = ri(1, 50) * 100, n = ri(2, 8); return { q: `A ${f} Hz clock drives a ${n}-stage binary ripple counter. Frequency at the last output?`, a: f / 2 ** n, unit: "Hz", ex: `Each stage halves it: ${f}/2^${n} = ${sig(f / 2 ** n)} Hz` }; }
      const n = ri(2, 12); return { q: `Highest count of a ${n}-bit binary counter?`, a: 2 ** n - 1, ex: `2^${n} − 1 = ${2 ** n - 1}` };
    } },
    { id: "dg-555", name: "555 timer", desc: "Astable frequency and duty.", gen() {
      const R1 = pick([1, 2.2, 4.7, 10, 22]) * 1000, R2 = pick([4.7, 10, 22, 47, 100]) * 1000, C = pick([10, 22, 47, 100]) * 1e-9, k = pick(["f", "d"]);
      const f = 1.44 / ((R1 + 2 * R2) * C);
      if (k === "f") return { q: `555 astable: R1 = ${R1 / 1000} kΩ, R2 = ${R2 / 1000} kΩ, C = ${C * 1e9} nF. Frequency?`, a: f, unit: "Hz", ex: `f = 1.44/((R1 + 2R2)C) = ${sig(f)} Hz` };
      return { q: `555 astable: R1 = ${R1 / 1000} kΩ, R2 = ${R2 / 1000} kΩ. Duty cycle (%)?`, a: 100 * (R1 + R2) / (R1 + 2 * R2), unit: "%", tol: { abs: 0.3 }, ex: `D = (R1 + R2)/(R1 + 2R2) = ${fix(100 * (R1 + R2) / (R1 + 2 * R2), 1)}%` };
    } },
    { id: "dg-adc", name: "ADC and DAC maths", desc: "Resolution, codes, sampling.", gen() {
      const n = pick([8, 10, 12, 16]), V = pick([3.3, 5, 10]), k = pick(["res", "code", "volt", "nyq"]);
      const step = V / 2 ** n;
      if (k === "res") return { q: `Step size of a ${n}-bit ADC with ${V} V full scale (mV)?`, a: step * 1000, unit: "mV", ex: `V/2ⁿ = ${V}/${2 ** n} = ${sig(step * 1000)} mV` };
      if (k === "code") { const vin = +(Math.random() * V).toFixed(2); return { q: `${n}-bit ADC, ${V} V full scale. Output code (decimal) for ${vin} V?`, a: Math.floor(vin / step), tol: { abs: 1.1 }, ex: `code = floor(${vin}/${sig(step)}) = ${Math.floor(vin / step)}` }; }
      if (k === "volt") { const c = ri(0, 2 ** n - 1); return { q: `${n}-bit DAC with ${V} V reference. Output for code ${c}?`, a: c * step, unit: "V", ex: `V = code × V_ref/2ⁿ = ${c} × ${sig(step)} = ${sig(c * step)} V` }; }
      const f = pick([3, 4, 8, 15, 20]); return { q: `Minimum sampling rate for a ${f} kHz signal (kHz)?`, a: 2 * f, unit: "kHz", ex: `Nyquist: more than 2 × ${f} = ${2 * f} kHz` };
    } },
    { id: "dg-adcq", name: "Conversion ideas", desc: "ADC types, Nyquist, DACs.", gen: quiz(QDAC) },
    { id: "dg-comms", name: "Communication, memory and computing", desc: "Serial links, memory types, CPUs.", gen: quiz(QCOMMS) },
    { id: "dg-mem", name: "Memory size", desc: "Address lines and capacity.", gen() {
      const a = ri(8, 32), w = pick([1, 4, 8, 16, 32]), k = pick(["loc", "bits"]);
      if (k === "loc") return { q: `How many locations can ${a} address lines select?`, a: 2 ** a, ex: `2^${a} = ${(2 ** a).toLocaleString("en-GB")}` };
      return { q: `A memory has ${a} address lines and ${w}-bit words. Total size in kilobits (1 kb = 1024 bits)?`, a: 2 ** a * w / 1024, unit: "kb", ex: `2^${a} × ${w} = ${(2 ** a * w).toLocaleString("en-GB")} bits = ${sig(2 ** a * w / 1024)} kb` };
    } },
  ]);
})();
