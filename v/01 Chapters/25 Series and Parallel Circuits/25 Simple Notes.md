---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 25
page: "simple"
field: "elec"
tags: ["oc/ch25", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 25"]]})
```

> [!tabs]
> [[25 Source Notes|Source]] **Simple** [[25 Trainers|Trainers]] [[25 Derivations|Derivs]] [[25 Flashcards|Flashcards]] [[25 Practice Questions|Questions]] [[25 Exam Paper|Paper]] [[25 Definitions|Defs]] [[25 Equations|Eqns]] [[24 Simple Notes|◀ 24]] [[26 Simple Notes|26 ▶]]

# 25 · Series and Parallel Circuits (simple)

> [!lede]
> Notes for chapter 25 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 25, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 25, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 25})
```

> [!oneline] In one sentence
> In series there is one path, so current is the same everywhere and resistances add; in parallel every branch shares the same voltage, so currents add and the total resistance is smaller than the smallest branch.

## Series and parallel (5.1)
- [[25 Definitions#Series circuit|Series]]: components end to end, one path for current.
- [[25 Definitions#Parallel circuit|Parallel]]: components connected across the same two points, several paths.

## Simple series circuits (5.2)
- Current is the same through every component.
- Total resistance $R_T = R_1 + R_2 + \dots$
- Voltage divides: $E_T = E_1 + E_2 + \dots$, with each drop $E_n = IR_n$ (bigger resistor, bigger share).
- Use a table (E, I, R columns for each component and the total) and Ohm's law on one column at a time.

## Simple parallel circuits (5.3)
- Voltage is the same across every branch.
- Currents add: $I_T = I_1 + I_2 + \dots$
- $\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$; for two resistors $R_T = \dfrac{R_1R_2}{R_1+R_2}$; for n equal resistors $R/n$.
- $R_T$ is always less than the smallest branch.

## Conductance (5.4)
- [[25 Definitions#Conductance|Conductance]] $G = 1/R$ in siemens (S). In parallel, conductances simply add.

## Power (5.5)
- Total power is the sum of the individual powers, in series **and** parallel.

## Correct use of Ohm's law (5.6)
- Only combine E, I and R that belong to the **same** component (or the same total). Mixing them is the commonest error.

## Component failure (5.7)
- Series: an open component stops all current; a shorted one raises the current and the other drops.
- Parallel: an open branch only loses its own current; a shorted branch shorts the supply.

## Building circuits (5.8)
- On a breadboard, series means a chain of components; parallel means both ends share the same rows.

> [!mistake] Common mistakes
> - Adding parallel resistances directly.
> - Forgetting that the parallel total must be smaller than the smallest branch.
> - Using total voltage with one resistor's value in a series circuit.

> [!summary]- Key points from the book
> - In a series circuit, all components are connected end-to-end, forming a single path for electrons to flow.
> - In a parallel circuit, all components are connected across each other, forming exactly two sets of electrically common points.
> - A ”branch” in a parallel circuit is a path for electric current formed by one of the load components (such as a resistor).
> - Components in a series circuit share the same current: IT otal = I1 = I2 = . . . In
> - Total resistance in a series circuit is equal to the sum of the individual resistances: RT otal = R1 + R2 + . . . Rn
> - Total voltage in a series circuit is equal to the sum of the individual voltage drops: ET otal = E1 + E2 + . . . En
> - Components in a parallel circuit share the same voltage: ET otal = E1 = E2 = . . . En
> - Total resistance in a parallel circuit is less than any of the individual resistances: RT otal = 1 / (1/R1 + 1/R2 + . . . 1/Rn)
> - Total current in a parallel circuit is equal to the sum of the individual branch currents: IT otal = I1 + I2 + . . . In.
> - Conductance is the opposite of resistance: the measure of how easy it is for electrons to flow through something.
> - Conductance is symbolized with the letter ”G” and is measured in units of mhos or Siemens.
> - Mathematically, conductance equals the reciprocal of resistance: G = 1/R
> - Power is additive in any configuration of resistive circuit: PT otal = P1 + P2 + . . . Pn
> - Apply Ohm’s Law to vertical columns in the table.
> - Apply rules of series/parallel to horizontal rows in the table.
> - Check your calculations by working ”backwards” to try to arrive at originally given values (from your first calculated answers), or by solving for a quantity using more than one method (from different given values).
> - To determine what would happen in a circuit if a component fails, re-draw that circuit with the equivalent resistance of the failed component in place and re-calculate all values.
> - The ability to intuitively determine what will happen to a circuit with any given component fault is a crucial skill for any electronics troubleshooter to develop. The best way to learn is to experiment with circuit calculations and real-life circuits, paying close attention to what changes with a fault, what remains the same, and why!
> - A shorted component is one whose resistance has dramatically decreased.
> - An open component is one whose resistance has dramatically increased. For the record, resistors tend to fail open more often than fail shorted, and they almost never fail unless physically or electrically overstressed (physically abused or overheated).
> - A solderless breadboard is a device used to quickly assemble temporary circuits by plugging wires and components into electrically common spring-clips arranged underneath rows of holes in a plastic board.
> - Soldering is a low-temperature welding process utilizing a lead/tin or tin/silver alloy to bond wires and component leads together, usually with the components secured to a fiberglass board.
> - Wire-wrapping is an alternative to soldering, involving small-gauge wire tightly wrapped around component leads rather than a welded joint to connect components together.
> - A terminal strip, also known as a barrier strip or terminal block is another device used to mount components and wires to build circuits. Screw terminals or heavy spring clips attached to metal bars provide connection points for the wire ends and component leads, these metal bars mounted separately to a piece of nonconducting material such as plastic, bakelite, or ceramic.

> [!pagefoot]
> [[25 Source Notes|← Source notes]] [[25 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
