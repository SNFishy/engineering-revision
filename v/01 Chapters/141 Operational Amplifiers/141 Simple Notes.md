---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 141
page: "simple"
field: "semi"
tags: ["oc/ch141", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 141"]]})
```

> [!tabs]
> [[141 Source Notes|Source]] **Simple** [[141 Trainers|Trainers]] [[141 Derivations|Derivs]] [[141 Flashcards|Flashcards]] [[141 Practice Questions|Questions]] [[141 Exam Paper|Paper]] [[141 Definitions|Defs]] [[141 Equations|Eqns]] [[140 Simple Notes|◀ 140]] [[142 Simple Notes|142 ▶]]

# 141 · Operational Amplifiers (simple)

> [!lede]
> Notes for chapter 141 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 141, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 141, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 141})
```

> [!oneline] In one sentence
> An op-amp is a very high-gain differential amplifier, and with negative feedback its gain is set only by resistors, so it can build inverting and non-inverting amplifiers, summers, integrators and comparators.

## The big ideas
- **Ideal op-amp**: infinite gain and input impedance, zero output impedance.
- **Golden rules with negative feedback**: inputs draw no current; output does whatever makes V+ = V−.
- **Inverting amplifier**: A = −R_f/R_in.
- **Non-inverting amplifier**: A = 1 + R_f/R_in. **Voltage follower**: A = 1.
- **Summing amplifier**, **integrator** (capacitor in feedback), **differentiator**.
- **Comparator** (no feedback): output saturates high or low.
- **Limits**: slew rate, bandwidth (gain-bandwidth product), output can't exceed supply rails.

## Common mistakes
- Forgetting the 1 + in the non-inverting gain.
- Applying the golden rules to a comparator with no feedback.

## What an op-amp is
An **operational amplifier (op-amp)** is an integrated circuit amplifier with two inputs (inverting − and non-inverting +) and one output. It amplifies the *difference* between its inputs with a huge **open-loop gain** (often over 100,000). On its own this is too much to be useful, but with **negative feedback**, op-amps become precise, predictable building blocks.

## The golden rules
For an op-amp with negative feedback, two rules make analysis easy:
1. The output does whatever is needed to make the **voltage difference between the inputs zero**.
2. The inputs draw **no current**.
These rules come from the very high gain and input impedance.

## Basic circuits
- **Inverting amplifier**: input through R_in to the − input, feedback resistor R_f from output to − input, + input grounded. Gain = −R_f/R_in.
- **Non-inverting amplifier**: input to the + input, resistors from output to − input to ground. Gain = 1 + R_f/R_1.
- **Voltage follower** (buffer): output connected directly to − input. Gain = 1, but very high input impedance and low output impedance.
- **Summing amplifier**: several inputs, each through a resistor, to the − input; the output is the weighted sum of the inputs.
- **Differential amplifier**: amplifies the difference between two inputs, rejecting signals common to both.

*Worked example.* An inverting amplifier with R_in = 10 kΩ and R_f = 47 kΩ has a gain of −4.7. An input of 0.5 V gives −2.35 V.

## Comparators
Without feedback, an op-amp acts as a **comparator**: its output swings to the positive or negative supply depending on which input is higher. Adding **positive feedback** gives hysteresis (a Schmitt trigger), which prevents chattering with noisy inputs.

## Integrators and differentiators
Replacing resistors with capacitors gives **integrators** (output proportional to the integral of the input, used in timers and control) and **differentiators** (output proportional to the rate of change).

## Real limitations
Real op-amps have limited **bandwidth** (the gain–bandwidth product is constant), limited **slew rate** (how fast the output can change), small **offset voltages** and bias currents, and outputs that can't quite reach the supply rails. These limits matter in precise or fast circuits.

> [!summary]- Key points from the book
> - A ”shorthand” symbol for an electronic amplifier is a triangle, the wide end signifying the input side and the narrow end signifying the output. Power supply lines are often omitted in the drawing for simplicity.
> - To facilitate true AC output from an amplifier, we can use what is called a split or dual power supply, with two DC voltage sources connected in series with the middle point grounded, giving a positive voltage to ground (+V) and a negative voltage to ground (-V). Split power supplies like this are frequently used in differential amplifier circuits.
> - Most amplifiers have one input and one output. Differential amplifiers have two inputs and one output, the output signal being proportional to the difference in signals between the two inputs.
> - The voltage output of a differential amplifier is determined by the following equation: Vout = AV (Vnoninv - Vinv)
> - A triangle shape is the generic symbol for an amplifier circuit, the wide end signifying the input and the narrow end signifying the output.
> - Unless otherwise specified, all voltages in amplifier circuits are referenced to a common ground point, usually connected to one terminal of the power supply. This way, we can speak of a certain amount of voltage being ”on” a single wire, while realizing that voltage is always measured between two points.
> - A differential amplifier is one amplifying the voltage difference between two signal inputs. In such a circuit, one input tends to drive the output voltage to the same polarity of the input signal, while the other input does just the opposite. Consequently, the first input is called the noninverting (+) input and the second is called the inverting (-) input.
> - An operational amplifier (or op-amp for short) is a differential amplifier with an extremely high voltage gain (AV = 200,000 or more). Its name hails from its original use in analog computer circuitry (performing mathematical operations).
> - Op-amps typically have very high input impedances and fairly low output impedances.
> - Sometimes op-amps are used as signal comparators, operating in full cutoff or saturation mode depending on which input (inverting or noninverting) has the greatest voltage. Comparators are useful in detecting ”greater-than” signal conditions (comparing one to the other).
> - One comparator application is called the pulse-width modulator, and is made by comparing a sine-wave AC signal against a DC reference voltage. As the DC reference voltage is adjusted, the square-wave output of the comparator changes its duty cycle (positive versus negative times). Thus, the DC reference voltage controls, or modulates the pulse width of the output voltage.
> - Connecting the output of an op-amp to its inverting (-) input is called negative feedback. This term can be broadly applied to any dynamic system where the output signal is ”fed back” to the input somehow so as to reach a point of equilibrium (balance).
> - When the output of an op-amp is directly connected to its inverting (-) input, a voltage follower will be created. Whatever signal voltage is impressed upon the noninverting (+) input will be seen on the output.
> - An op-amp with negative feedback will try to drive its output voltage to whatever level necessary so that the differential voltage between the two inputs is practically zero. The higher the op-amp differential gain, the closer that differential voltage will be to zero.
> - Some op-amps cannot produce an output voltage equal to their supply voltage when saturated. The model 741 is one of these. The upper and lower limits of an op-amp’s output voltage swing are known as positive saturation voltage and negative saturation voltage, respectively.
> - By connecting the inverting (-) input of an op-amp directly to the output, we get negative feedback, which gives us a voltage follower circuit. By connecting that negative feedback through a resistive voltage divider (feeding back a fraction of the output voltage to the inverting input), the output voltage becomes a multiple of the input voltage.
> - A negative-feedback op-amp circuit with the input signal going to the noninverting (+) input is called a noninverting amplifier. The output voltage will be the same polarity as the input. Voltage gain is given by the following equation: AV = (R2/R1) + 1
> - Voltage signals are relatively easy to produce directly from transducer devices, whereas accurate current signals are not. Op-amps can be used to ”convert” a voltage signal into a current signal quite easily. In this mode, the op-amp will output whatever voltage is necessary to maintain current through the signaling circuit at the proper value.
> - A summer circuit is one that sums, or adds, multiple analog voltage signals together. There are two basic varieties of op-amp summer circuits: noninverting and inverting.
> - An instrumentation amplifier is a differential op-amp circuit providing high input impedances with ease of gain adjustment through the variation of a single resistor.
> - A differentiator circuit produces a constant output voltage for a steadily changing input voltage.
> - An integrator circuit produces a steadily changing output voltage for a constant input voltage.
> - Both types of devices are easily constructed, using reactive components (usually capacitors rather than inductors) in the feedback part of the circuit.
> - Negative feedback creates a condition of equilibrium (balance). Positive feedback creates a condition of hysteresis (the tendency to ”latch” in one of two extreme states).
> - An oscillator is a device producing an alternating or pulsing output voltage.
> - Op-amp inputs usually conduct very small currents, called bias currents, needed to properly bias the first transistor amplifier stage internal to the op-amps’ circuitry. Bias currents are small (in the microamp range), but large enough to cause problems in some applications.
> - Bias currents in both inputs must have paths to flow to either one of the power supply ”rails” or to ground. It is not enough to just have a conductive path from one input to the other.
> - To cancel any offset voltages caused by bias current flowing through resistances, just add an equivalent resistance in series with the other op-amp input (called a compensating resistor). This corrective measure is based on the assumption that the two input bias currents will be equal.
> - Any inequality between bias currents in an op-amp constitutes what is called an input offset current.
> - It is essential for proper op-amp operation that there be a ground reference on some terminal of the power supply, to form complete paths for bias currents, feedback current(s), and load current.
> - Op-amps, being semiconductor devices, are susceptible to variations in temperature. Any variations in amplifier performance resulting from changes in temperature is known as drift. Drift is best minimized with environmental temperature control.
> - Due to capacitances within op-amps, their differential voltage gain tends to decrease as the input frequency increases. Frequency response curves for op-amps are available from the manufacturer.

> [!pagefoot]
> [[141 Source Notes|← Source notes]] [[141 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
