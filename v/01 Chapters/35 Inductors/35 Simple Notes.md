---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 35
page: "simple"
field: "elec"
tags: ["oc/ch35", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 35"]]})
```

> [!tabs]
> [[35 Source Notes|Source]] **Simple** [[35 Trainers|Trainers]] [[35 Derivations|Derivs]] [[35 Flashcards|Flashcards]] [[35 Practice Questions|Questions]] [[35 Exam Paper|Paper]] [[35 Definitions|Defs]] [[35 Equations|Eqns]] [[34 Simple Notes|◀ 34]] [[36 Simple Notes|36 ▶]]

# 35 · Inductors (simple)

> [!lede]
> Notes for chapter 35 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 35, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 35, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 35})
```

> [!oneline] In one sentence
> An inductor stores energy in its magnetic field and opposes changes in current, with voltage $v = L\,di/dt$; its inductance depends on turns, core material, area and length, and inductors combine like resistors.

## Magnetic fields and inductance (15.1)
- A coil's own changing current changes its flux, which induces a voltage that opposes the change ([[35 Definitions#Self-inductance|self-inductance]]). That opposing voltage is the "back EMF".
- [[35 Definitions#Inductance|Inductance]] L is measured in henries (H). Energy stored $W = \tfrac12 LI^2$.
- Opening a switch on an inductor forces the current to collapse quickly, so a huge voltage spike appears (the basis of ignition coils, and why relays need flyback diodes).

## Inductors and calculus (15.2)
- $v = L\dfrac{di}{dt}$: voltage appears only while current is **changing**. Steady DC → no voltage across an ideal inductor (it acts as a wire).
- The current through an inductor cannot change instantly.

## Factors affecting inductance (15.3)
- $L = \dfrac{N^2\mu A}{l}$: inductance rises with the **square** of turns, with core permeability and area, and falls with coil length.
- Iron cores raise L but can saturate; air cores are linear.

## Series and parallel inductors (15.4)
- With no mutual coupling, series inductors **add** and parallel inductors combine with reciprocals, exactly like resistors.

## Practical considerations (15.5)
- Real inductors have winding resistance, capacitance between turns, saturation current ratings and losses in the core.
- Inductors are often called chokes when used to block AC or smooth current.

## What an inductor is
An inductor is a coil of wire, often wound on an iron or ferrite core. When current through it changes, the changing magnetic field induces a voltage in the coil itself that opposes the change. This property is **inductance**, measured in henries: v = L di/dt. A large inductance means a large opposing voltage for a given rate of change of current.

## How inductors behave
An inductor opposes *changes* in current, in the same way a capacitor opposes changes in voltage. It stores energy in its magnetic field: E = ½LI². In steady DC, once the current has settled, an ideal inductor behaves like a plain wire with zero resistance. But if you try to change the current quickly, it fights back with a voltage.

## The danger of switching inductors off
If the current through an inductor is suddenly interrupted, for example by opening a switch, di/dt becomes huge, and the inductor generates a very large voltage spike trying to keep the current flowing. This can arc across switch contacts and destroy transistors. The fix is to give the current a safe path, for example a **flyback diode** across a relay coil, which lets the stored energy die away gradually.

## What decides inductance
Inductance increases with more turns (it goes up with the *square* of the number of turns), larger coil area, shorter coil length and a core with higher permeability. Iron-cored inductors have large inductance but can saturate at high currents, losing most of their inductance.

## Series and parallel inductors
Inductors combine like resistors (assuming their magnetic fields don't interact): in **series** their inductances add, and in **parallel** 1/L_total = 1/L₁ + 1/L₂ + ... If two coils share magnetic flux, there is **mutual inductance**, which is the principle behind transformers.

## Where inductors are used
Inductors are used in filters to block high-frequency noise, in switch-mode power supplies to store and release energy efficiently, in ignition coils to produce high voltages, and in tuned circuits together with capacitors to select radio frequencies.

> [!mistake] Common mistakes
> - Expecting a voltage across an inductor with steady current.
> - Forgetting the N² in the inductance formula (doubling turns gives four times L).
> - Breaking inductive current without a path, which causes destructive spikes.

> [!summary]- Key points from the book
> - Inductors react against changes in current by dropping voltage in the polarity necessary to oppose the change.
> - When an inductor is faced with an increasing current, it acts as a load: dropping voltage as it absorbs energy (negative on the current entry side and positive on the current exit side, like a resistor).
> - When an inductor is faced with a decreasing current, it acts as a source: creating voltage as it releases stored energy (positive on the current entry side and negative on the current exit side, like a battery).
> - The ability of an inductor to store energy in the form of a magnetic field (and consequently to oppose changes in current) is called inductance. It is measured in the unit of the Henry (H).
> - Inductors used to be commonly known by another term: choke. In large power applications, they are sometimes referred to as reactors.
> - Inductances add in series.
> - Inductances diminish in parallel.

> [!pagefoot]
> [[35 Source Notes|← Source notes]] [[35 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
