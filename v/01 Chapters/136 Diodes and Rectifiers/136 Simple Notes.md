---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 136
page: "simple"
field: "semi"
tags: ["oc/ch136", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 136"]]})
```

> [!tabs]
> [[136 Source Notes|Source]] **Simple** [[136 Trainers|Trainers]] [[136 Derivations|Derivs]] [[136 Flashcards|Flashcards]] [[136 Practice Questions|Questions]] [[136 Exam Paper|Paper]] [[136 Definitions|Defs]] [[136 Equations|Eqns]] [[135 Simple Notes|◀ 135]] [[137 Simple Notes|137 ▶]]

# 136 · Diodes and Rectifiers (simple)

> [!lede]
> Notes for chapter 136 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 136, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 136, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 136})
```

> [!oneline] In one sentence
> A diode lets current flow one way only, which makes rectifiers that turn AC into DC, plus voltage regulators (Zener), clippers, clampers and LEDs.

## The big ideas
- **Forward drop** ~0.7 V (silicon), ~0.3 V (germanium/Schottky).
- **Half-wave rectifier**: one diode, output pulses every other half-cycle.
- **Full-wave**: centre-tapped (2 diodes) or bridge (4 diodes); ripple at twice the supply frequency.
- **Smoothing capacitor** fills the gaps; ripple falls with bigger C and lighter loads.
- **Zener diode** breaks down at a set reverse voltage, used as a regulator.
- **LEDs** emit light; photodiodes detect it.
- **Peak inverse voltage** must not exceed the rating.

## Common mistakes
- Forgetting the two diode drops in a bridge rectifier.
- Connecting a Zener forward instead of reverse-biased.

## How a diode behaves
A **diode** is a PN junction that lets current flow easily in one direction (forward) and blocks it in the other (reverse). In forward bias, a silicon diode conducts once the voltage exceeds about **0.7 V**, after which the voltage across it stays nearly constant. In reverse, it blocks until its **peak inverse voltage (PIV)** rating is exceeded. The cathode is marked by a band on the diode body.

## Rectifiers
**Rectifiers** convert AC to DC.
- A **half-wave rectifier** uses one diode to pass only one half of each cycle. It's simple but wastes half the waveform and gives a lot of ripple.
- A **full-wave centre-tapped rectifier** uses two diodes and a centre-tapped transformer to use both halves.
- A **bridge rectifier** uses four diodes to use both halves without a centre tap. It's the most common arrangement.

## Smoothing
Rectified DC pulses up and down. A large **filter capacitor** across the output charges at each peak and supplies current between them, leaving a small **ripple**. Ripple voltage ≈ I/(fC), where f is the ripple frequency (twice the supply frequency for full-wave). Bigger capacitors or lighter loads give less ripple.

*Worked example.* A full-wave rectifier on 50 Hz mains (ripple at 100 Hz) supplying 0.5 A with a 2,200 µF capacitor has ripple about 0.5/(100 × 0.0022) ≈ 2.3 V peak-to-peak.

## Special diodes
- **Zener diodes** are designed to operate in reverse breakdown at a precise voltage and are used as simple voltage regulators and references.
- **LEDs** emit light when forward biased; their forward voltage (1.8–3.5 V) depends on colour. A series resistor limits the current.
- **Schottky diodes** have a lower forward voltage (about 0.3 V) and switch faster, used in power supplies.
- **Photodiodes** conduct when light falls on them, used as sensors.
- **Varactors** act as voltage-controlled capacitors for tuning.

## Other diode circuits
Diodes also **clip** signals (limiting voltage peaks), **clamp** them (shifting the DC level), protect circuits from reverse polarity, and suppress voltage spikes from inductive loads (**flyback diodes**). Voltage multipliers use diodes and capacitors to produce high DC voltages from AC.

> [!summary]- Key points from the book
> - A diode is an electrical component acting as a one-way valve for current.
> - When voltage is applied across a diode in such a way that the diode allows current, the diode is said to be forward-biased.
> - The voltage dropped across a conducting, forward-biased diode is called the forward voltage. Forward voltage for a diode varies only slightly for changes in forward current and temperature, and is fixed by the chemical composition of the P-N junction.
> - An ohmmeter may be used to qualitatively check diode function. There should be low resistance measured one way and very high resistance measured the other way. When using an ohmmeter for this purpose, be sure you know which test lead is positive and which is negative! The actual polarity may not follow the colors of the leads as you might expect, depending on the particular design of meter.
> - Rectification is the conversion of alternating current (AC) to direct current (DC).
> - A half-wave rectifier is a circuit that allows only one half-cycle of the AC voltage waveform to be applied to the load, resulting in one non-alternating polarity across it. The resulting DC delivered to the load “pulsates” significantly.
> - A full-wave rectifier is a circuit that converts both half-cycles of the AC voltage waveform to an unbroken series of voltage pulses of the same polarity. The resulting DC delivered to the load doesn’t “pulsate” as much.
> - Polyphase alternating current, when rectified, gives a much “smoother” DC waveform (less ripple voltage) than rectified single-phase AC.
> - A resistor and diode driven by an AC voltage source clips the signal observed across the diode.
> - A pair of anti-parallel Si diodes clip symmetrically at ±0.7V
> - The grounded end of a clipper diode(s) can be disconnected and wired to a DC voltage to clip at an arbitrary level.
> - A clipper can serve as a protective measure, preventing a signal from exceeding the clip limits.
> - A capacitively coupled signal alternates about its average DC level (0 V).
> - The signal out of a clamper appears the have one peak clamped to a DC voltage. Example: The negative peak is clamped to 0 VDC, the waveform appears to be shifted upward. The polarity of the diode determines which peak is clamped.
> - An application of a clamper, or DC restorer, is in clamping the sync pulses of composite video to a voltage corresponding to 100% of transmitter power.
> - A voltage multiplier produces a DC multiple (2,3,4, etc) of the AC peak input voltage.
> - The most basic multiplier is a half-wave doubler.
> - The full-wave double is a superior circuit as a doubler.
> - A tripler is a half-wave doubler and a conventional rectifier stage (peak detector).
> - A quadrupler is a pair of half-wave doublers
> - A long string of half-wave doublers is known as a Cockcroft-Walton multiplier.
> - Zener diodes are designed to be operated in reverse-bias mode, providing a relatively low, stable breakdown, or zener voltage at which they begin to conduct substantial reverse current.
> - Most solar cells are silicon single crystal or multicrystal because of their good efficiency and moderate cost.
> - Less efficient thin films of various amorphous or polycrystalline materials comprise the rest of the market.
> - Table 3.5 compares selected solar cells.
> - Diodes are described in SPICE by a diode component statement referring to .model statement. The .model statement contains parameters describing the diode. If parameters are not provided, the model takes on default values.
> - Static DC parameters include N, IS, and RS. Reverse breakdown parameters: BV, IBV.
> - Accurate dynamic timing requires TT and CJO parameters
> - Models provided by the manufacturer are highly recommended.

> [!pagefoot]
> [[136 Source Notes|← Source notes]] [[136 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
