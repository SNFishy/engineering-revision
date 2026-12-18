---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 129
page: "simple"
field: "ac"
tags: ["oc/ch129", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 129"]]})
```

> [!tabs]
> [[129 Source Notes|Source]] **Simple** [[129 Trainers|Trainers]] [[129 Derivations|Derivs]] [[129 Flashcards|Flashcards]] [[129 Practice Questions|Questions]] [[129 Exam Paper|Paper]] [[129 Definitions|Defs]] [[129 Equations|Eqns]] [[128 Simple Notes|◀ 128]] [[130 Simple Notes|130 ▶]]

# 129 · Polyphase AC Circuits (simple)

> [!lede]
> Notes for chapter 129 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 129, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 129, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 129})
```

> [!oneline] In one sentence
> Three-phase power uses three AC voltages 120° apart, which delivers constant power, needs less conductor material and drives motors smoothly, connected either in star (Y) or delta (Δ).

## The big ideas
- **Three phases** 120° apart; the sum of balanced phase voltages is zero.
- **Star (Y)**: V_line = √3 × V_phase, I_line = I_phase; has a neutral.
- **Delta (Δ)**: V_line = V_phase, I_line = √3 × I_phase.
- **Power**: P = √3 V_L I_L cos φ.
- **Advantages**: constant total power (smooth motors), less copper than single-phase for the same power, rotating fields for motors.
- **Phase sequence** (ABC vs ACB) sets motor rotation direction.

## Common mistakes
- Forgetting the √3 between line and phase values.
- Swapping star and delta relationships.

## Why three phases
Most power is generated and distributed as **three-phase** AC: three sine waves of equal size, 120° apart. Three-phase systems deliver power more smoothly than single-phase (the total power is constant, not pulsing), use less conductor material for the same power, and produce rotating magnetic fields that make induction motors simple and self-starting.

## Star (wye) and delta connections
The three windings of a generator, motor or transformer can be connected in two ways:
- **Star (wye)**: one end of each winding joins at a common neutral point. The **line voltage** (between two lines) is √3 times the **phase voltage** (across one winding), and line current equals phase current. A neutral wire can supply single-phase loads.
- **Delta**: the windings form a triangle. Line voltage equals phase voltage, and line current is √3 times phase current.

*Worked example.* In the UK, the phase voltage to neutral is 230 V, so the line voltage is 230 × √3 ≈ 400 V. A balanced star load drawing 10 A per line takes P = √3 × 400 × 10 × pf watts; at unity power factor, about 6.9 kW.

## Power in three-phase systems
For a balanced load, total power P = √3 × V_line × I_line × power factor. Equivalently, 3 × V_phase × I_phase × power factor. Using line values is convenient because they are what you measure.

## Phase sequence
The order in which phases reach their peaks (A-B-C or A-C-B) is the **phase sequence**. Swapping any two lines reverses it, which reverses the rotation of three-phase motors. Phase sequence is checked before connecting motors and when paralleling generators.

## Balanced and unbalanced loads
In a balanced star system, the neutral current is zero, because the three currents cancel. Unbalanced loads (for example, unequal single-phase loads on each phase) cause neutral current and unequal voltages. Harmonics, especially the third, add up in the neutral rather than cancelling, which can overheat neutral conductors in buildings with many electronic loads.

> [!summary]- Key points from the book
> - Single phase power systems are defined by having an AC source with only one voltage waveform.
> - A split-phase power system is one with multiple (in-phase) AC voltage sources connected in series, delivering power to loads at more than one voltage, with more than two wires. They are used primarily to achieve balance between system efficiency (low conductor currents) and safety (low load voltages).
> - Split-phase AC sources can be easily created by center-tapping the coil windings of transformers or alternators.
> - A single-phase power system is one where there is only one AC voltage source (one source voltage waveform).
> - A split-phase power system is one where there are two voltage sources, 180o phase-shifted from each other, powering two series-connected loads. The advantage of this is the ability to have lower conductor currents while maintaining low load voltages for safety reasons.
> - A polyphase power system uses multiple voltage sources at different phase angles from each other (many “phases” of voltage waveforms at work). A polyphase power system can deliver more power at less voltage with smaller-gage conductors than single- or splitphase systems.
> - The phase-shifted voltage sources necessary for a polyphase power system are created in alternators with multiple sets of wire windings. These winding sets are spaced around the circumference of the rotor’s rotation at the desired angle(s).
> - Phase rotation, or phase sequence, is the order in which the voltage waveforms of a polyphase AC source reach their respective peaks. For a three-phase system, there are only two possible phase sequences: 1-2-3 and 3-2-1, corresponding to the two possible directions of alternator rotation.
> - Phase rotation has no impact on resistive loads, but it will have impact on unbalanced reactive loads, as shown in the operation of a phase rotation detector circuit.
> - Phase rotation can be reversed by swapping any two of the three “hot” leads supplying three-phase power to a three-phase load.
> - The conductors connected to the three points of a three-phase source or load are called lines.
> - The three components comprising a three-phase source or load are called phases.
> - Line voltage is the voltage measured between any two lines in a three-phase circuit.
> - Phase voltage is the voltage measured across a single component in a three-phase source or load.
> - Line current is the current through any one line between a three-phase source and load.
> - Phase current is the current through any one component comprising a three-phase source or load.
> - In balanced “Y” circuits, line voltage is equal to phase voltage times the square root of 3, while line current is equal to phase current.
> - Nonlinear components are those that draw a non-sinusoidal (non-sine-wave) current waveform when energized by a sinusoidal (sine-wave) voltage. Since any distortion of an originally pure sine-wave constitutes harmonic frequencies, we can say that nonlinear components generate harmonic currents.
> - When the sine-wave distortion is symmetrical above and below the average centerline of the waveform, the only harmonics present will be odd-numbered, not even-numbered.
> - The 3rd harmonic, and integer multiples of it (6th, 9th, 12th, 15th) are known as triplen harmonics. They are in phase with each other, despite the fact that their respective fundamental waveforms are 120o out of phase with each other.
> - In a 4-wire Y-Y system, triplen harmonic currents add within the neutral conductor.
> - Triplen harmonic currents in a ∆-connected set of components circulate within the loop formed by the ∆.

> [!pagefoot]
> [[129 Source Notes|← Source notes]] [[129 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
