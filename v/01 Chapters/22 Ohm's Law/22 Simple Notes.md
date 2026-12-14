---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 22
page: "simple"
field: "elec"
tags: ["oc/ch22", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 22"]]})
```

> [!tabs]
> [[22 Source Notes|Source]] **Simple** [[22 Trainers|Trainers]] [[22 Derivations|Derivs]] [[22 Flashcards|Flashcards]] [[22 Practice Questions|Questions]] [[22 Exam Paper|Paper]] [[22 Definitions|Defs]] [[22 Equations|Eqns]] [[21 Simple Notes|◀ 21]] [[23 Simple Notes|23 ▶]]

# 22 · Ohm's Law (simple)

> [!lede]
> Short notes for chapter 22: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 22, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 22, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 22})
```

> [!oneline] In one sentence
> Voltage, current and resistance are tied together by Ohm's law, $E = IR$ (the book writes voltage as E), and power, the rate energy is used, is $P = IE = I^2R = E^2/R$.

## How voltage, current and resistance relate (2.1)
- The book uses **E** for voltage (electromotive force) and I for current (intensity). Units: volt (V), ampere (A), ohm (Ω).
- [[22 Definitions#Ohm's law|Ohm's law]]: $E = IR$, so $I = E/R$ and $R = E/I$. Cover the one you want in the triangle E over I × R.
- Double the voltage across a fixed resistance and the current doubles. Double the resistance at fixed voltage and the current halves.
- Always use base units (volts, amps, ohms) or matching prefixes (V, mA, kΩ work together).

## An analogy for Ohm's law (2.2)
- Water in a pipe: pressure ↔ voltage, flow ↔ current, a narrow pipe ↔ resistance. More pressure gives more flow; a narrower pipe gives less.
- The analogy breaks down in places (wires don't leak when open), so use it only for intuition.

## Power in electric circuits (2.3)
- [[22 Definitions#Power|Power]] is the rate of doing work, measured in watts: $P = IE$.
- Voltage alone or current alone does not tell you power: you need both. High voltage at tiny current can be low power.
- 1 horsepower ≈ 746 W.

## Calculating electric power (2.4)
- Combine with Ohm's law: $P = I^2R$ and $P = E^2/R$. Pick the version that uses the two values you know.
- Doubling the voltage across a fixed resistor **quadruples** the power ($E^2$).
- Energy = power × time. Bills use [[22 Definitions#Kilowatt-hour|kilowatt-hours]]: 1 kWh = 3.6 MJ.

## Resistors (2.5)
- A [[22 Definitions#Resistor|resistor]] is a component made to have a set resistance. It also has a **power rating**: exceed it and it overheats.
- Values are marked with colour bands or printed codes; the size of the body relates to power rating, not resistance.
- [[22 Definitions#Potentiometer|Potentiometers]] and rheostats are variable resistors.

## Nonlinear conduction (2.6)
- Ohm's law only holds for **linear** (ohmic) components whose resistance stays constant.
- Lamp filaments rise in resistance as they heat; gases (neon) conduct only above an ionisation voltage; [[22 Definitions#Negative resistance|negative resistance]] devices pass less current as voltage rises over part of their range.

## Circuit wiring (2.7) and polarity of voltage drops (2.8)
- Wires on a schematic join points of equal potential; you can redraw them freely as long as the connections stay the same.
- Across a resistor, the end where conventional current **enters** is positive. Polarity marks (+ and −) matter when adding voltages around a loop.

## Computer simulation (2.9)
- SPICE describes a circuit as a [[22 Definitions#Netlist|netlist]] of components between numbered nodes (node 0 is ground) and calculates the voltages and currents.

> [!mistake] Common mistakes
> - Mixing units: 12 V across 4.7 kΩ gives 2.55 **mA**, not 2.55 A.
> - Using $P = IE$ with a voltage that is not across the same component as the current.
> - Applying Ohm's law to a lamp at different brightnesses as if R were constant.
> - Thinking a bigger resistor body means more ohms. It means a bigger power rating.

> [!pagefoot]
> [[22 Source Notes|← Source notes]] [[22 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
