---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 137
page: "simple"
field: "semi"
tags: ["oc/ch137", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 137"]]})
```

> [!tabs]
> [[137 Source Notes|Source]] **Simple** [[137 Trainers|Trainers]] [[137 Derivations|Derivs]] [[137 Flashcards|Flashcards]] [[137 Practice Questions|Questions]] [[137 Exam Paper|Paper]] [[137 Definitions|Defs]] [[137 Equations|Eqns]] [[136 Simple Notes|◀ 136]] [[138 Simple Notes|138 ▶]]

# 137 · Bipolar Junction Transistors (simple)

> [!lede]
> Notes for chapter 137 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 137, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 137, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 137})
```

> [!oneline] In one sentence
> A bipolar junction transistor (NPN or PNP) uses a small base current to control a much larger collector current, I_C = βI_B, so it can work as a switch or an amplifier.

## The big ideas
- **Three terminals**: base, collector, emitter. NPN arrow points out of the emitter.
- **Current gain** β = I_C/I_B, typically 50–300. I_E = I_B + I_C.
- **Regions**: cut-off (off), active (amplifier), saturation (fully on switch).
- **Base-emitter** junction drops about 0.7 V when on.
- **Configurations**: common-emitter (voltage and current gain, inverts), common-collector/emitter follower (buffer, gain ≈ 1), common-base.
- **Biasing** sets the quiescent point so the signal swings without clipping.

## Common mistakes
- Forgetting the 0.7 V base-emitter drop.
- Driving a switch without enough base current to saturate it.

## Structure of a BJT
A **bipolar junction transistor (BJT)** has three layers, either NPN or PNP, forming two junctions. The terminals are the **emitter**, **base** and **collector**. The base is very thin and lightly doped. In an NPN transistor, a small current into the base allows a much larger current to flow from collector to emitter.

## How it works
With the base–emitter junction forward biased (about 0.7 V) and the collector–base junction reverse biased, electrons from the emitter cross the thin base, and most of them are swept into the collector. The collector current is proportional to the base current: **I_C = βI_B**, where β (or h_FE) is the current gain, typically 50–300. The emitter current is I_E = I_C + I_B.

*Worked example.* With β = 100 and I_B = 20 µA, I_C = 2 mA and I_E = 2.02 mA.

## Regions of operation
- **Cut-off**: no base current, no collector current; the transistor is an open switch.
- **Active**: collector current controlled by base current; used for amplification.
- **Saturation**: base current is so large that the collector current is limited by the external circuit; the transistor acts as a closed switch with a small voltage (about 0.2 V) across it.

## Transistor as a switch
To switch a load (like a relay or LED), the transistor is driven between cut-off and saturation. The base resistor is chosen to supply enough base current to saturate it: I_B greater than I_C/β, with a safety margin. A flyback diode is added for inductive loads.

## Amplifier configurations
- **Common emitter**: high voltage and current gain, output inverted. The most common amplifier stage.
- **Common collector** (emitter follower): voltage gain near 1, but high input and low output impedance, used as a buffer.
- **Common base**: high voltage gain, low input impedance, used at high frequencies.

## Biasing
To amplify without distortion, the transistor must be biased so its **quiescent point** sits in the middle of the active region. **Voltage-divider bias** with an emitter resistor gives a stable operating point that doesn't depend much on β or temperature, which vary widely between transistors.

> [!summary]- Key points from the book
> - Bipolar transistors are so named because the controlled current must go through two types of semiconductor material: P and N. The current consists of both electron and hole flow, in different parts of the transistor.
> - Bipolar transistors consist of either a P-N-P or an N-P-N semiconductor “sandwich” structure.
> - The three leads of a bipolar transistor are called the Emitter, Base, and Collector.
> - Transistors function as current regulators by allowing a small current to control a larger current. The amount of current allowed between collector and emitter is primarily determined by the amount of current moving between base and emitter.
> - In order for a transistor to properly function as a current regulator, the controlling (base) current and the controlled (collector) currents must be going in the proper directions: meshing additively at the emitter and going against the emitter arrow symbol.
> - Transistors may be used as switching elements to control DC power to a load. The switched (controlled) current goes between emitter and collector; the controlling current goes between emitter and base.
> - When a transistor has zero current through it, it is said to be in a state of cutoff (fully nonconducting).
> - When a transistor has maximum current through it, it is said to be in a state of saturation (fully conducting).
> - Tested with a multimeter in the “resistance” or “diode check” modes, a transistor behaves like two back-to-back PN (diode) junctions.
> - The emitter-base PN junction has a slightly greater forward voltage drop than the collectorbase PN junction, because of heavier doping of the emitter semiconductor layer.
> - The reverse-biased base-collector junction normally blocks any current from going through the transistor between emitter and collector. However, that junction begins to conduct if current is drawn through the base wire. Base current may be thought of as “opening a gate” for a certain, limited amount of current through the collector.
> - A transistor is said to be in its active mode if it is operating somewhere between fully on (saturated) and fully off (cutoff).
> - Base current regulates collector current. By regulate, we mean that no more collector current can exist than what is allowed by the base current.
> - The ratio between collector current and base current is called “Beta” (β) or “hfe”.
> - β ratios are different for every transistor, and
> - β changes for different operating conditions.
> - Common-emitter transistor amplifiers are so-called because the input and output voltage points share the emitter lead of the transistor in common with each other, not considering any power supplies.
> - Transistors are essentially DC devices: they cannot directly handle voltages or currents that reverse direction. To make them work for amplifying AC signals, the input signal must be offset with a DC voltage to keep the transistor in its active mode throughout the entire cycle of the wave. This is called biasing.
> - If the output voltage is measured between emitter and collector on a common-emitter amplifier, it will be 180o out of phase with the input voltage waveform. Thus, the commonemitter amplifier is called an inverting amplifier circuit.
> - The current gain of a common-emitter transistor amplifier with the load connected in series with the collector is equal to β. The voltage gain of a common-emitter transistor amplifier is approximately given here:
> - Common-collector transistor amplifiers are so-called because the input and output voltage points share the collector lead of the transistor in common with each other, not con- sidering any power supplies.
> - Common-base transistor amplifiers are so-called because the input and output voltage points share the base lead of the transistor in common with each other, not considering any power supplies.
> - The current gain of a common-base amplifier is always less than 1. The voltage gain is a function of input and output resistances, and also the internal resistance of the emitter-
> - A cascode amplifier consists of a common-emitter stage loaded by the emitter of a commonbase stage.
> - The heavily loaded C-E stage has a low gain of 1, overcoming the Miller effect
> - A cascode amplifier has a high gain, moderately high input impedance, a high output impedance, and a high bandwidth.
> - Class A operation is an amplifier biased to be in the active mode throughout the entire waveform cycle, thus faithfully reproducing the whole waveform.
> - Class AB operation is an amplifier is biased at a point somewhere between class A and class B.
> - Class D operation requires an advanced circuit design, and functions on the principle of representing instantaneous input signal amplitude by the duty cycle of a high-frequency squarewave. The output transistor(s) never operate in active mode, only cutoff and saturation. Little heat energy dissipated makes energy efficiency high.
> - DC bias voltage on the input signal, necessary for certain classes of operation (especially class A and class C), may be obtained through the use of a voltage divider and coupling capacitor rather than a battery connected in series with the AC signal source.
> - Select bias circuit configuration
> - Select RC and IE for the intended application. The values for RC and IE should normally set collector voltage VC to 1/2 of VCC.
> - Calculate base resistor RB to achieve desired emitter current.
> - Recalculate emitter current IE for standard value resistors if necessary.
> - For voltage divider bias, perform emitter-bias calculations first, then determine R1 and R2.
> - For AC amplifiers, a bypass capacitor in parallel with RE improves AC gain. Set XC≤0.10RE for lowest frequency.
> - Capacitive coupling acts like a high-pass filter on the input of an amplifier. This tends to make the amplifier’s voltage gain decrease at lower signal frequencies. Capacitivecoupled amplifiers are all but unresponsive to DC input signals.
> - Direct coupling with a series resistor instead of a series capacitor avoids the problem of frequency-dependent gain, but has the disadvantage of reducing amplifier gain for all signal frequencies by attenuating the input signal.
> - Transformers and capacitors may be used to couple the output of an amplifier to a load, to eliminate DC voltage from getting to the load.
> - Multi-stage amplifiers often make use of capacitive coupling between stages to eliminate problems with the bias from one stage affecting the bias of another.

> [!pagefoot]
> [[137 Source Notes|← Source notes]] [[137 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
