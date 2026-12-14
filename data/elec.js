// Electrical & Electronics: notes, question bank, flashcards.
ER.addNotes("elec", [
{ id: "basics", title: "Charge, current, voltage and resistance", sub: "Ohm's law, power, resistivity, the colour code", trainers: ["e-ohm", "e-power", "e-resistivity", "e-colour", "e-energycost"], md: String.raw`
## The four basic quantities
- **Charge** $Q$, coulombs (C). An electron carries $1.6\times10^{-19}$ C.
- **Current** $I = Q/t$, amperes (A): rate of flow of charge. Conventional current flows from + to −; electrons go the other way.
- **Voltage** (potential difference) $V$, volts (V): energy per unit charge, $V = W/Q$.
- **Resistance** $R$, ohms (Ω): opposition to current.

## Ohm's law and power
$$V = IR$$
$$P = VI = I^2R = \frac{V^2}{R}$$
Energy used: $E = Pt$. Electricity bills use kilowatt-hours: 1 kWh = 3.6 MJ.

> [!tip] The power triangle trick
> If you know any two of V, I, R, P you can find the other two. $I^2R$ is the heating loss in a cable, which is why power is transmitted at high voltage and low current.

## Resistivity
$$R = \frac{\rho L}{A}$$
Copper $\rho \approx 1.7\times10^{-8}$ Ω·m, aluminium $2.8\times10^{-8}$ Ω·m. Resistance rises with temperature in metals: $R_T = R_0(1 + \alpha\Delta T)$, with $\alpha \approx 0.0039$ /°C for copper. Thermistors (NTC) fall in resistance as they heat.

## Resistor colour code
| Colour | Digit | Multiplier |
|---|---|---|
| Black | 0 | ×1 |
| Brown | 1 | ×10 |
| Red | 2 | ×100 |
| Orange | 3 | ×1k |
| Yellow | 4 | ×10k |
| Green | 5 | ×100k |
| Blue | 6 | ×1M |
| Violet | 7 | ×10M |
| Grey | 8 | |
| White | 9 | |

On a 4-band resistor: digit, digit, multiplier, tolerance (gold ±5%, silver ±10%, brown ±1%). Yellow-violet-red-gold = 47 × 100 = 4.7 kΩ ±5%. Preferred values (E12 series): 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82.

## Sources and meters
Ideal voltage sources hold their voltage whatever the current; real ones have internal resistance $r$, so terminal voltage $= E - Ir$. Ammeters go in series and should have near-zero resistance; voltmeters go in parallel and should have very high resistance.
`},
{ id: "networks", title: "Series, parallel and network theorems", sub: "KVL, KCL, dividers, Thévenin, superposition", trainers: ["e-series", "e-parallel", "e-divider", "e-thevenin", "e-kcl", "e-wheatstone"], md: String.raw`
## Series and parallel
**Series**: same current, voltages add.
$$R_T = R_1 + R_2 + \dots$$
**Parallel**: same voltage, currents add.
$$\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2} + \dots \qquad \text{two resistors: } R_T = \frac{R_1R_2}{R_1+R_2}$$
Parallel resistance is always less than the smallest branch.

## Kirchhoff's laws
- **KCL**: the sum of currents into a node is zero (current in = current out). Conservation of charge.
- **KVL**: the sum of voltages around any closed loop is zero. Conservation of energy.

**Nodal analysis**: choose a reference node (ground), write KCL at every other node in terms of node voltages, solve. **Mesh analysis**: assign loop currents, write KVL round each mesh.

## Dividers
Voltage divider (two series resistors across $V_{in}$):
$$V_{out} = V_{in}\frac{R_2}{R_1 + R_2}$$
Current divider (two parallel branches): $I_1 = I_T\dfrac{R_2}{R_1+R_2}$. Note the *other* resistor on top.

A loaded divider sags because the load is in parallel with $R_2$. Keep the load resistance at least ten times $R_2$.

## Thévenin and Norton
Any linear two-terminal network can be replaced by:
- **Thévenin**: a voltage source $V_{Th}$ (the open-circuit voltage) in series with $R_{Th}$.
- **Norton**: a current source $I_N$ (the short-circuit current) in parallel with $R_N = R_{Th}$.

Find $R_{Th}$ by switching off sources (voltage sources → short, current sources → open) and finding the resistance between the terminals. $V_{Th} = I_N R_{Th}$.

## Superposition
In a linear circuit with several sources, the response is the sum of the responses to each source acting alone (others switched off).

## Maximum power transfer
A load receives most power when $R_L = R_{Th}$, giving $P_{max} = V_{Th}^2/4R_{Th}$. Efficiency is then only 50%, so power systems don't do this, but signal and RF circuits do (impedance matching).

## Wheatstone bridge
Balanced (no current through the meter) when $\dfrac{R_1}{R_2} = \dfrac{R_3}{R_4}$. Strain gauges use bridges to turn tiny resistance changes into measurable voltages.
`},
{ id: "transients", title: "Capacitors, inductors and transients", sub: "Energy storage, time constants, charging curves", trainers: ["e-rc", "e-capseries", "e-capenergy", "e-rlc"], md: String.raw`
## Capacitors
A capacitor stores charge on two plates: $Q = CV$, capacitance in farads (F). Parallel-plate capacitance $C = \varepsilon_0\varepsilon_r A/d$.
- Energy stored: $E = \tfrac12 CV^2$.
- **Parallel** capacitors add: $C_T = C_1 + C_2$.
- **Series** capacitors combine like parallel resistors: $\frac{1}{C_T} = \frac{1}{C_1} + \frac{1}{C_2}$.
- Current $i = C\,dv/dt$: voltage across a capacitor cannot change instantly. It blocks DC once charged.

## Inductors
An inductor stores energy in a magnetic field: $v = L\,di/dt$, inductance in henries (H). Energy $E = \tfrac12 LI^2$. Current through an inductor cannot change instantly; breaking an inductive circuit causes a voltage spike, which is why relays and motors need flyback diodes. Series inductors add like resistors.

## RC transients
Charging a capacitor through $R$ from a supply $V_s$:
$$v_C = V_s\left(1 - e^{-t/RC}\right), \qquad i = \frac{V_s}{R}e^{-t/RC}$$
Discharging: $v_C = V_0 e^{-t/RC}$. The **time constant** $\tau = RC$.

| Time | Charged to |
|---|---|
| $1\tau$ | 63.2% |
| $2\tau$ | 86.5% |
| $3\tau$ | 95.0% |
| $5\tau$ | 99.3% (treated as fully charged) |

## RL transients
Current rises as $i = \frac{V}{R}(1 - e^{-t/\tau})$ with $\tau = L/R$.

## Uses
Smoothing in power supplies, timing (555 timer: $t = 1.1RC$ for a monostable), filtering (an RC low-pass filter has cut-off $f_c = 1/(2\pi RC)$), decoupling capacitors next to every IC to supply sudden current demands, and debouncing switches.
`},
{ id: "ac", title: "AC circuits", sub: "RMS, reactance, impedance, resonance, power factor", trainers: ["e-rms", "e-reactance", "e-impedance", "e-resonance", "e-pf", "e-filter"], md: String.raw`
## Sine waves
$v = V_p\sin(\omega t)$, with $\omega = 2\pi f$ and period $T = 1/f$. UK mains is 230 V RMS at 50 Hz; US is 120 V at 60 Hz.
$$V_{rms} = \frac{V_p}{\sqrt2} \approx 0.707V_p, \qquad V_{pp} = 2V_p$$
RMS is the DC value that would give the same heating. Meters read RMS.

## Reactance
| Component | Reactance | Phase |
|---|---|---|
| Resistor | $R$ | V and I in phase |
| Inductor | $X_L = 2\pi fL$ | V leads I by 90° (CIVIL: in an L, V before I) |
| Capacitor | $X_C = \dfrac{1}{2\pi fC}$ | I leads V by 90° (in a C, I before V) |

Inductors pass low frequencies and block high; capacitors do the opposite.

## Impedance
Series RL, RC or RLC:
$$Z = \sqrt{R^2 + (X_L - X_C)^2}, \qquad \phi = \tan^{-1}\frac{X_L - X_C}{R}, \qquad I = \frac{V}{Z}$$
In complex form $Z = R + jX$; phasors make AC analysis just like DC with complex numbers.

## Resonance
In a series RLC circuit $X_L = X_C$ at
$$f_0 = \frac{1}{2\pi\sqrt{LC}}$$
Impedance is a minimum ($Z = R$) and current a maximum. Quality factor $Q = \frac{1}{R}\sqrt{L/C}$; bandwidth $= f_0/Q$. Tuned circuits in radios select stations this way.

## Power in AC
- Real power $P = VI\cos\phi$ (W): does useful work.
- Reactive power $Q = VI\sin\phi$ (VAR): sloshes back and forth.
- Apparent power $S = VI$ (VA).
- **Power factor** $= \cos\phi = P/S$.

Motors and fluorescent ballasts make lagging power factor. Low power factor means more current for the same real power, so bigger cables and losses; capacitors are added to correct it.

## Filters
RC low-pass: passes below $f_c = 1/(2\pi RC)$; at $f_c$ the output is 0.707 of the input (−3 dB). Swap R and C for a high-pass filter. Decibels: gain in dB $= 20\log_{10}(V_{out}/V_{in})$.
`},
{ id: "machines", title: "Transformers, three-phase and motors", sub: "Turns ratio, line and phase values, synchronous speed", trainers: ["e-transformer", "e-3phase", "e-syncspeed", "e-motorpower"], md: String.raw`
## Transformers
An alternating current in the primary makes a changing flux in the core, which induces voltage in the secondary (Faraday's law). Ideal transformer:
$$\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s}$$
Power in = power out (ideal), so stepping voltage up steps current down. Real transformers are 95–99% efficient; losses are copper ($I^2R$) and iron (hysteresis and eddy currents, reduced by laminating the core). Transformers only work on AC.

## Three-phase power
Three sine waves 120° apart. It delivers constant power, needs less conductor than single-phase for the same power, and makes rotating fields for motors.
- **Star (wye)**: $V_L = \sqrt3 V_{ph}$, $I_L = I_{ph}$. A neutral is available. 400 V line gives 230 V phase in the UK.
- **Delta**: $V_L = V_{ph}$, $I_L = \sqrt3 I_{ph}$.
- Power: $P = \sqrt3 V_L I_L\cos\phi$.

## DC motors
Torque is proportional to current, back-EMF to speed: $T = k_t I$, $E_b = k_e\omega$, $V = E_b + IR_a$. Brushed DC motors are simple to control; brushless DC (BLDC) motors use electronic commutation and last longer.

## AC induction motors
The stator's rotating field turns at **synchronous speed**
$$n_s = \frac{120 f}{p} \text{ rpm}$$
where $p$ is the number of poles. The rotor runs slightly slower; **slip** $s = (n_s - n_r)/n_s$, typically 2–6%. Rugged, cheap and the workhorse of industry. Speed control uses variable frequency drives (VFDs).

## Generators and the grid
Generators turn mechanical work into electricity. Power stations generate at about 11–25 kV, step up to 132–400 kV for transmission, then step down through substations to 11 kV and finally 400/230 V for homes.

## Protection
Fuses and circuit breakers (MCBs) protect cables from overcurrent. RCDs trip on earth leakage (typically 30 mA) to protect people. Earthing gives fault current a safe path.
`},
{ id: "semis", title: "Semiconductors and analogue electronics", sub: "Diodes, rectifiers, transistors, op-amps", trainers: ["e-led", "e-rectifier", "e-zener", "e-bjt", "e-opamp"], md: String.raw`
## Diodes
A PN junction conducts in one direction. Silicon diodes drop about 0.7 V when forward biased (Schottky about 0.3 V).
- **Half-wave rectifier**: one diode, conducts on half the cycle.
- **Full-wave bridge rectifier**: four diodes, both halves used; peak output $\approx V_p - 1.4$ V.
- A **smoothing capacitor** holds the voltage up between peaks. Ripple $\Delta V \approx I/(fC)$ for half-wave (use $2f$ for full-wave).
- **Zener diodes** conduct in reverse at a set breakdown voltage; used as simple voltage references and regulators.
- **LEDs** drop 1.8–3.3 V depending on colour. Always use a series resistor: $R = (V_s - V_f)/I_f$, with $I_f$ typically 10–20 mA.

## Bipolar junction transistors (BJT)
NPN and PNP. A small base current controls a larger collector current: $I_C = \beta I_B$ (β, or $h_{FE}$, often 100–300). $V_{BE} \approx 0.7$ V when on.
- As a **switch**: drive the base hard so the transistor saturates ($V_{CE} \approx 0.2$ V). Base resistor $R_B = (V_{in} - 0.7)/I_B$, choosing $I_B$ a few times $I_C/\beta$.
- As an **amplifier**: biased in its active region.

## MOSFETs
Voltage controlled: a gate voltage above the threshold $V_{GS(th)}$ turns the channel on with low resistance $R_{DS(on)}$. Almost no gate current in steady state, so they are the standard choice for switching motors, LEDs and power supplies. Logic-level MOSFETs switch fully at 3.3–5 V.

## Operational amplifiers
An ideal op-amp has infinite gain and input impedance and zero output impedance. With negative feedback, the inputs are held at the same voltage (the **virtual short**).
- **Inverting amplifier**: $G = -\dfrac{R_f}{R_{in}}$
- **Non-inverting amplifier**: $G = 1 + \dfrac{R_f}{R_1}$
- **Voltage follower** (buffer): $G = 1$
- **Comparator**: no feedback; output swings to a rail depending on which input is higher.
- Summing amplifiers, integrators and differentiators come from the same rules.

## Voltage regulation
Linear regulators (e.g. 7805, LDOs) are simple and quiet but waste $(V_{in} - V_{out})\times I$ as heat. Switching regulators (buck, boost) are 85–95% efficient.
`},
{ id: "digital", title: "Digital electronics", sub: "Number systems, logic gates, Boolean algebra, flip-flops", trainers: ["e-binary", "e-hex", "e-gates", "e-boolean", "e-adc", "e-twos"], md: String.raw`
## Number systems
- **Binary** (base 2): each place is a power of 2. $1011_2 = 8 + 0 + 2 + 1 = 11$.
- **Hexadecimal** (base 16): digits 0–9 then A–F. One hex digit = 4 bits. $0x2F = 47$.
- **Two's complement** for signed numbers: invert all bits and add 1 to negate. An 8-bit signed range is −128 to +127.
- **BCD** stores each decimal digit in 4 bits.

## Logic gates
| Gate | Output is 1 when… | Boolean |
|---|---|---|
| AND | all inputs are 1 | $A \cdot B$ |
| OR | any input is 1 | $A + B$ |
| NOT | input is 0 | $\bar A$ |
| NAND | not all inputs are 1 | $\overline{A\cdot B}$ |
| NOR | no input is 1 | $\overline{A+B}$ |
| XOR | inputs differ | $A \oplus B$ |
| XNOR | inputs are the same | $\overline{A\oplus B}$ |

NAND and NOR are **universal**: any logic can be built from either alone.

## Boolean algebra
- $A + 0 = A$, $A\cdot 1 = A$, $A + 1 = 1$, $A\cdot 0 = 0$
- $A + A = A$, $A\cdot\bar A = 0$, $A + \bar A = 1$
- Absorption: $A + AB = A$
- **De Morgan**: $\overline{A\cdot B} = \bar A + \bar B$ and $\overline{A + B} = \bar A\cdot\bar B$

**Karnaugh maps** group adjacent 1s in blocks of 1, 2, 4 or 8 to find the simplest sum-of-products expression.

## Combinational building blocks
Half adder (sum = XOR, carry = AND), full adder, multiplexer (selects one of many inputs), decoder, encoder, comparator.

## Sequential logic
Outputs depend on past inputs as well as present ones.
- **SR latch**, **D flip-flop** (stores D on the clock edge), **JK flip-flop** (toggles when J = K = 1).
- Counters (ripple and synchronous) and shift registers are built from flip-flops. An $n$-bit counter counts $2^n$ states.
- Microcontrollers combine a CPU, memory, timers, GPIO, ADCs and serial interfaces (UART, I²C, SPI) on one chip.

## ADCs and DACs
An $n$-bit ADC splits its reference range into $2^n$ steps. Resolution $= V_{ref}/2^n$. A 10-bit ADC with a 5 V reference resolves about 4.9 mV. Sample at more than twice the highest signal frequency (**Nyquist**) to avoid aliasing.
`},
{ id: "pcb", title: "Schematics, PCBs and wiring", sub: "Symbols, netlists, footprints, trace width, Gerbers, cables", trainers: ["e-trace", "e-cabledrop", "e-pcbquiz", "e-symbols"], md: String.raw`
## Schematics
A schematic shows how components connect logically, not physically. Good practice:
- Signal flow left to right, higher voltages at the top, ground at the bottom.
- Use **net labels** and power symbols instead of long wires.
- Every component has a **reference designator** (R1, C3, U2, Q1, D4, J1) and a value.
- Junction dots show connections; crossing wires without a dot are not connected.
- Run an **electrical rules check (ERC)** to catch unconnected pins and conflicting outputs.

## From schematic to PCB (ECAD workflow)
1. Draw the schematic and assign a **footprint** to each symbol (the copper pad pattern, e.g. 0805, SOIC-8, TO-220).
2. Export the **netlist**; the PCB editor shows unrouted connections as a **ratsnest**.
3. Place components: connectors on edges, decoupling capacitors right next to IC power pins, keep high-current and noisy parts away from sensitive analogue.
4. Route traces, add a ground plane (pour), stitch with vias.
5. Run **design rule checks (DRC)**: clearances, trace widths, drill sizes, annular rings.
6. Export **Gerber** files (one per copper, mask and silkscreen layer), drill files, a bill of materials (BOM) and pick-and-place files for assembly.

KiCad, Altium Designer, Eagle/Fusion Electronics and OrCAD are common ECAD tools.

## PCB anatomy
- **Substrate**: FR-4 glass-epoxy, usually 1.6 mm thick.
- **Copper**: weight in oz/ft²; 1 oz ≈ 35 µm thick.
- **Layers**: 2-layer for simple boards; 4-layer (signal–ground–power–signal) gives better noise performance.
- **Solder mask** (usually green) insulates copper; **silkscreen** prints labels.
- **Vias** connect layers: through-hole, blind and buried.
- Surface-mount (SMD) parts are smaller and machine placed; through-hole (THT) parts are stronger for connectors.

## Trace width
Wider traces carry more current with less heating. IPC-2221 for external traces:
$$I = 0.048\,\Delta T^{0.44} A^{0.725}$$
with $A$ the cross-section in mil², $\Delta T$ the allowed rise in °C. Rule of thumb: about 10 mil (0.25 mm) per 0.5 A for a 10 °C rise on 1 oz copper; internal layers need roughly double. Keep clearance to suit voltage.

## Wiring and cabling layouts
- Size cables for current (heating) **and** voltage drop: $V_{drop} = I \times R_{cable}$, with $R = \rho L/A$ and $L$ the out-and-back length (twice the run).
- UK building wiring typically limits drop to 3% for lighting and 5% for other uses.
- Wiring diagrams and harness drawings show physical routing, connector pinouts, wire colours and gauges (AWG or mm²).
- Separate power and signal cables; use twisted pairs and shielding for noisy environments.
`},
]);

ER.addQuestions("elec", [
{ q: "Ohm's law is…", choices: ["V = IR", "P = IR", "V = I/R", "I = VR"], a: 0 },
{ q: "Power dissipated in a resistor can be written as…", choices: ["I²R", "IR²", "V²R", "I/R"], a: 0 },
{ q: "1 kWh equals…", choices: ["3.6 MJ", "1 MJ", "3600 J", "36 MJ"], a: 0 },
{ q: "Doubling the length of a wire (same area) ___ its resistance.", choices: ["Doubles", "Halves", "Quadruples", "Doesn't change"], a: 0 },
{ q: "Doubling a wire's diameter makes its resistance…", choices: ["A quarter", "Half", "Double", "Four times"], a: 0 },
{ q: "Brown-black-red-gold is…", choices: ["1 kΩ ±5%", "10 kΩ ±5%", "100 Ω ±5%", "1.2 kΩ ±10%"], a: 0 },
{ q: "An ammeter should be connected…", choices: ["In series with very low resistance", "In parallel with high resistance", "In parallel with low resistance", "Across the supply"], a: 0 },
{ q: "Resistors in parallel: the total is…", choices: ["Less than the smallest", "More than the largest", "The average", "The sum"], a: 0 },
{ q: "Kirchhoff's current law is based on conservation of…", choices: ["Charge", "Energy", "Momentum", "Power"], a: 0 },
{ q: "Kirchhoff's voltage law is based on conservation of…", choices: ["Energy", "Charge", "Mass", "Current"], a: 0 },
{ q: "To find Thévenin resistance you replace voltage sources with…", choices: ["Short circuits", "Open circuits", "Resistors", "Current sources"], a: 0 },
{ q: "Maximum power transfer happens when…", choices: ["R_load = R_Thévenin", "R_load = 0", "R_load is infinite", "R_load = 2R_Th"], a: 0 },
{ q: "Capacitors in parallel…", choices: ["Add directly", "Add as reciprocals", "Multiply", "Cancel"], a: 0 },
{ q: "Energy stored in a capacitor is…", choices: ["½CV²", "CV", "½CV", "C²V"], a: 0 },
{ q: "After one time constant a charging capacitor reaches about…", choices: ["63%", "37%", "50%", "99%"], a: 0 },
{ q: "The time constant of an RL circuit is…", choices: ["L/R", "RL", "R/L", "1/RL"], a: 0 },
{ q: "Why are flyback diodes fitted across relay coils?", choices: ["To absorb the voltage spike when current is switched off", "To increase speed", "To rectify AC", "To limit current at turn-on"], a: 0 },
{ q: "UK mains is…", choices: ["230 V RMS, 50 Hz", "120 V, 60 Hz", "230 V peak, 60 Hz", "400 V, 50 Hz single phase"], a: 0 },
{ q: "Peak voltage of 230 V RMS mains is about…", choices: ["325 V", "230 V", "163 V", "460 V"], a: 0 },
{ q: "Inductive reactance ___ with frequency.", choices: ["Increases", "Decreases", "Stays constant", "Becomes zero"], a: 0 },
{ q: "In a capacitor, current ___ voltage by 90°.", choices: ["Leads", "Lags", "Is in phase with", "Is opposite to"], a: 0 },
{ q: "At series resonance the impedance is…", choices: ["Minimum, equal to R", "Maximum", "Zero always", "Infinite"], a: 0 },
{ q: "Power factor is…", choices: ["Real power ÷ apparent power", "Apparent ÷ real", "Reactive ÷ real", "Voltage ÷ current"], a: 0 },
{ q: "Power factor correction for motors usually adds…", choices: ["Capacitors", "Inductors", "Resistors", "Diodes"], a: 0 },
{ q: "A transformer steps 230 V down to 23 V. If N_p = 1000, N_s is…", choices: ["100", "10", "1000", "10 000"], a: 0 },
{ q: "Transformer cores are laminated to reduce…", choices: ["Eddy current losses", "Copper losses", "Turns ratio", "Weight only"], a: 0 },
{ q: "In star connection, line voltage equals…", choices: ["√3 × phase voltage", "Phase voltage", "3 × phase voltage", "Phase voltage ÷ √3"], a: 0 },
{ q: "A 4-pole motor on 50 Hz has synchronous speed…", choices: ["1500 rpm", "3000 rpm", "1000 rpm", "750 rpm"], a: 0 },
{ q: "An RCD trips when it detects…", choices: ["Earth leakage current", "Overvoltage", "Low frequency", "High temperature"], a: 0 },
{ q: "Forward voltage of a silicon diode is about…", choices: ["0.7 V", "0.3 V", "1.4 V", "5 V"], a: 0 },
{ q: "A bridge rectifier uses ___ diodes.", choices: ["4", "1", "2", "6"], a: 0 },
{ q: "A Zener diode is used in ___ bias to regulate voltage.", choices: ["Reverse", "Forward", "Zero", "AC"], a: 0 },
{ q: "In a BJT, I_C equals…", choices: ["β × I_B", "I_B ÷ β", "I_E × β", "V_BE ÷ R"], a: 0 },
{ q: "Why are MOSFETs popular for switching?", choices: ["Voltage driven with very low on-resistance", "They need large base current", "They only work on AC", "They have no threshold"], a: 0 },
{ q: "Gain of a non-inverting op-amp amplifier is…", choices: ["1 + Rf/R1", "−Rf/Rin", "Rf/R1", "1"], a: 0 },
{ q: "The 'virtual short' in op-amp circuits means…", choices: ["Both inputs sit at the same voltage with negative feedback", "The output is shorted", "The inputs are connected by a wire", "Gain is zero"], a: 0 },
{ q: "Binary 1101 in decimal is…", choices: ["13", "11", "14", "9"], a: 0 },
{ q: "Hex 0xFF in decimal is…", choices: ["255", "256", "15", "240"], a: 0 },
{ q: "Which gates are universal?", choices: ["NAND and NOR", "AND and OR", "XOR and XNOR", "NOT only"], a: 0 },
{ q: "De Morgan: NOT(A AND B) equals…", choices: ["(NOT A) OR (NOT B)", "(NOT A) AND (NOT B)", "A OR B", "A XOR B"], a: 0 },
{ q: "An XOR gate output is 1 when…", choices: ["Inputs differ", "Inputs are both 1", "Inputs are both 0", "Any input is 1"], a: 0 },
{ q: "A D flip-flop stores D…", choices: ["On the clock edge", "Continuously", "When D changes", "Only at reset"], a: 0 },
{ q: "Resolution of a 10-bit ADC with 5 V reference is about…", choices: ["4.9 mV", "49 mV", "0.49 mV", "5 mV exactly"], a: 0 },
{ q: "Nyquist says you must sample at more than…", choices: ["Twice the highest signal frequency", "The signal frequency", "Ten times the frequency", "Half the frequency"], a: 0 },
{ q: "The PCB file format sent to manufacturers for copper layers is…", choices: ["Gerber", "STEP", "DXF", "STL"], a: 0 },
{ q: "A footprint in ECAD is…", choices: ["The copper pad pattern for a component", "The schematic symbol", "The BOM entry", "A silkscreen logo"], a: 0 },
{ q: "Where should decoupling capacitors go?", choices: ["As close as possible to IC power pins", "On the board edge", "Near the connector only", "Anywhere"], a: 0 },
{ q: "The ratsnest in a PCB editor shows…", choices: ["Unrouted connections", "Copper pours", "Drill holes", "Silkscreen"], a: 0 },
{ q: "1 oz copper on a PCB is about ___ thick.", choices: ["35 µm", "1 mm", "3.5 µm", "350 µm"], a: 0 },
{ q: "Which check finds clearance and trace-width violations on a PCB?", choices: ["DRC", "ERC", "BOM", "Netlist"], a: 0 },
{ q: "A 12 V supply feeds a 470 Ω resistor. Current in mA?", num: 25.5, unit: "mA", tol: { rel: 0.03 } },
{ q: "Two 10 kΩ resistors in parallel, in kΩ?", num: 5, unit: "kΩ" },
{ q: "Time constant of 10 kΩ and 100 µF, in seconds?", num: 1, unit: "s" },
]);

ER.addCards("elec", [
["Current", "Rate of flow of charge, $I = Q/t$, amperes."],
["Voltage", "Energy per unit charge (potential difference), volts."],
["Resistance", "Opposition to current, $R = V/I$, ohms."],
["Resistivity", "Material property; $R = \\rho L/A$. Copper ≈ $1.7\\times10^{-8}$ Ω·m."],
["Ohm's law", "$V = IR$ for ohmic conductors at constant temperature."],
["Internal resistance", "Resistance inside a source; terminal voltage $= E - Ir$."],
["KCL", "Kirchhoff's current law: currents into a node sum to zero."],
["KVL", "Kirchhoff's voltage law: voltages round a loop sum to zero."],
["Voltage divider", "$V_{out} = V_{in}R_2/(R_1+R_2)$."],
["Thévenin equivalent", "Any linear network = a voltage source $V_{Th}$ in series with $R_{Th}$."],
["Norton equivalent", "Any linear network = a current source $I_N$ in parallel with $R_N$."],
["Superposition", "Total response = sum of responses to each source acting alone."],
["Maximum power transfer", "Load gets maximum power when $R_L = R_{Th}$."],
["Wheatstone bridge", "Balanced when $R_1/R_2 = R_3/R_4$; used with strain gauges."],
["Capacitance", "$C = Q/V$, farads. Stores energy $\\tfrac12CV^2$."],
["Inductance", "$v = L\\,di/dt$, henries. Stores energy $\\tfrac12LI^2$."],
["Time constant", "$\\tau = RC$ or $L/R$; 63% of the way to the final value after one $\\tau$."],
["RMS", "Effective value of AC; $V_p/\\sqrt2$ for a sine wave."],
["Reactance", "AC opposition from L or C: $X_L = 2\\pi fL$, $X_C = 1/(2\\pi fC)$."],
["Impedance", "Total AC opposition, $Z = \\sqrt{R^2 + X^2}$."],
["Resonant frequency", "$f_0 = 1/(2\\pi\\sqrt{LC})$, where $X_L = X_C$."],
["Power factor", "$\\cos\\phi$ = real power ÷ apparent power."],
["Apparent power", "$S = VI$, volt-amperes (VA)."],
["Reactive power", "$Q = VI\\sin\\phi$, VAR; no net work done."],
["Cut-off frequency", "Where a filter's output falls to 0.707 (−3 dB); RC: $1/(2\\pi RC)$."],
["Turns ratio", "$V_s/V_p = N_s/N_p$ in an ideal transformer."],
["Eddy currents", "Circulating currents in a core; reduced by lamination."],
["Star connection", "Three-phase, $V_L = \\sqrt3V_{ph}$, $I_L = I_{ph}$, neutral available."],
["Delta connection", "Three-phase, $V_L = V_{ph}$, $I_L = \\sqrt3I_{ph}$."],
["Synchronous speed", "$n_s = 120f/p$ rpm."],
["Slip", "$(n_s - n_r)/n_s$ for an induction motor; a few percent."],
["Back-EMF", "Voltage generated by a spinning motor, proportional to speed."],
["RCD", "Residual current device; trips on earth leakage (e.g. 30 mA) to protect people."],
["PN junction", "Boundary between p- and n-type semiconductor; conducts one way."],
["Bridge rectifier", "Four diodes giving full-wave rectification."],
["Zener diode", "Conducts in reverse at a set breakdown voltage; used as a reference."],
["BJT", "Bipolar junction transistor; current controlled, $I_C = \\beta I_B$."],
["MOSFET", "Voltage-controlled transistor with low $R_{DS(on)}$; standard power switch."],
["Op-amp", "High-gain differential amplifier used with feedback."],
["Inverting amplifier", "Op-amp circuit with gain $-R_f/R_{in}$."],
["Two's complement", "Signed binary: invert bits and add 1 to negate."],
["NAND gate", "Output 0 only when all inputs are 1; universal gate."],
["De Morgan's theorem", "$\\overline{AB} = \\bar A + \\bar B$; $\\overline{A+B} = \\bar A\\bar B$."],
["Karnaugh map", "Grid for simplifying Boolean expressions by grouping 1s."],
["Flip-flop", "1-bit memory element clocked on an edge (D, JK, T)."],
["ADC resolution", "$V_{ref}/2^n$ for an n-bit converter."],
["Nyquist rate", "Sample above twice the highest frequency to avoid aliasing."],
["Netlist", "List of all electrical connections exported from a schematic."],
["Footprint", "PCB land pattern (pads, outline) for a component."],
["Gerber file", "Standard manufacturing file for each PCB layer."],
["Via", "Plated hole connecting copper layers on a PCB."],
["DRC", "Design rule check: clearances, widths, drills on a PCB."],
["ERC", "Electrical rules check on a schematic: unconnected pins, conflicts."],
["Ground plane", "Large copper area at ground potential; lowers noise and impedance."],
]);
