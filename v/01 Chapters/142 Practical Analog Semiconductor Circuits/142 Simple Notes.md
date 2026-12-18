---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 142
page: "simple"
field: "semi"
tags: ["oc/ch142", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 142"]]})
```

> [!tabs]
> [[142 Source Notes|Source]] **Simple** [[142 Trainers|Trainers]] [[142 Derivations|Derivs]] [[142 Flashcards|Flashcards]] [[142 Practice Questions|Questions]] [[142 Exam Paper|Paper]] [[142 Definitions|Defs]] [[142 Equations|Eqns]] [[141 Simple Notes|◀ 141]] [[143 Simple Notes|143 ▶]]

# 142 · Practical Analog Semiconductor Circuits (simple)

> [!lede]
> Notes for chapter 142 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 142, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 142, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 142})
```

> [!oneline] In one sentence
> Practical analogue circuits combine diodes, transistors and op-amps into power supplies, regulators, amplifiers, oscillators and current sources, and good design means managing heat, noise and stability.

## The big ideas
- **Power supply chain**: transformer → rectifier → smoothing capacitor → regulator.
- **Linear regulators** (78xx) are simple but waste the dropout voltage as heat; **switching regulators** are efficient.
- **Oscillators** need positive feedback with loop gain ≥ 1 at one frequency (Barkhausen).
- **Heatsinks**: P = (V_in − V_out) × I must be removed; thermal resistance in °C/W.
- **Decoupling capacitors** near chips stop supply noise.
- **Current mirrors and sources** set steady bias currents.

## Common mistakes
- Undersizing heatsinks on linear regulators.
- Leaving out decoupling capacitors.

## Putting it all together
This chapter applies the devices from earlier chapters to practical circuits: power supplies, amplifiers, oscillators and interfaces. Real circuits combine several building blocks, and understanding each block makes complex circuits manageable.

## Power supplies
A linear DC power supply typically has a **transformer** to step down the mains, a **bridge rectifier**, a **filter capacitor** to smooth the output, and a **regulator** to hold the voltage constant despite changes in load and supply. Integrated regulators (such as the 78xx series) are simple to use. **Switch-mode** supplies switch transistors on and off at high frequency, using inductors and capacitors to convert voltages efficiently, and are smaller and lighter; nearly all modern chargers use them.

## Amplifier stages
Practical amplifiers often use several stages: a high-input-impedance first stage, gain stages, and an output stage able to drive a load such as a loudspeaker. **Coupling capacitors** pass signals between stages while blocking DC, and **negative feedback** stabilises gain and reduces distortion.

## Oscillators
An **oscillator** produces a repeating waveform without an input. It is an amplifier with **positive feedback** through a frequency-selective network. The **Barkhausen criterion** says oscillation is sustained when the loop gain is 1 and the phase shift round the loop is 360°. Examples include RC phase-shift and Wien-bridge oscillators for audio frequencies, LC oscillators for radio, and **crystal oscillators** for precise frequencies in clocks and computers.

## Interfacing
Circuits often need to connect low-power control electronics to high-power loads: transistors and MOSFETs switch loads; relays provide isolation; optocouplers transfer signals through light while keeping circuits electrically separate. Protection components such as fuses, TVS diodes and flyback diodes guard against faults and spikes.

## Troubleshooting
Practical circuit work involves troubleshooting: checking power supply voltages first, then following the signal through each stage with a meter or oscilloscope until the fault is found. Knowing what each stage should do, and the expected voltages at key points, is the key.

> [!pagefoot]
> [[142 Source Notes|← Source notes]] [[142 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
