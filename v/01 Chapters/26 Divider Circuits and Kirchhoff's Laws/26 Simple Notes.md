---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 26
page: "simple"
field: "elec"
tags: ["oc/ch26", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 26"]]})
```

> [!tabs]
> [[26 Source Notes|Source]] **Simple** [[26 Trainers|Trainers]] [[26 Derivations|Derivs]] [[26 Flashcards|Flashcards]] [[26 Practice Questions|Questions]] [[26 Exam Paper|Paper]] [[26 Definitions|Defs]] [[26 Equations|Eqns]] [[25 Simple Notes|◀ 25]] [[27 Simple Notes|27 ▶]]

# 26 · Divider Circuits and Kirchhoff's Laws (simple)

> [!lede]
> Notes for chapter 26 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 26, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 26, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 26})
```

> [!oneline] In one sentence
> Series resistors divide voltage in proportion to resistance and parallel resistors divide current in inverse proportion; Kirchhoff's laws (voltages round a loop sum to zero, currents into a node sum to zero) are the rules underneath both.

## Voltage dividers (6.1)
- In series, each resistor's share of the voltage is its fraction of the total resistance: $E_n = E_T \dfrac{R_n}{R_T}$ (the [[26 Definitions#Voltage divider|voltage divider]] formula).
- A [[26 Definitions#Potentiometer|potentiometer]] is an adjustable divider: the wiper picks off any fraction of the voltage.
- Loading a divider (connecting something across one resistor) puts a resistance in parallel and pulls the output down.

## Kirchhoff's voltage law (6.2)
- [[26 Definitions#Kirchhoff's Voltage Law (KVL)|KVL]]: the algebraic sum of all voltages around any closed loop is zero.
- Walk round the loop, writing each voltage with the sign of the terminal you reach first (or use + for rises and − for drops). It works for any loop, even ones that do not follow a single current path.

## Current dividers (6.3)
- In parallel, each branch's current is inversely proportional to its resistance: $I_n = I_T \dfrac{R_T}{R_n}$.
- For two branches: $I_1 = I_T \dfrac{R_2}{R_1+R_2}$ (note the **other** resistor on top).
- Ammeter shunts use this idea to divert most of the current around a sensitive meter.

## Kirchhoff's current law (6.4)
- [[26 Definitions#Kirchhoff's Current Law (KCL)|KCL]]: the algebraic sum of currents entering and leaving a node is zero; what goes in must come out.
- Charge cannot pile up at a junction.

## Voltage dividers
A **voltage divider** is two or more resistors in series used to produce a smaller voltage from a bigger one. The voltage across any one resistor is the source voltage times that resistor's share of the total resistance: V_x = V_total × R_x / R_total.

*Worked example.* A 10 kΩ and a 5 kΩ resistor in series across 15 V: the 5 kΩ resistor gets 15 × 5/15 = 5 V and the 10 kΩ resistor gets 10 V. Dividers are used to set reference voltages and to scale signals down to suit a meter or microcontroller. A **potentiometer** is an adjustable divider. The big caution: connecting a load across the output draws current and changes the voltage, unless the load's resistance is much larger than the divider resistors.

## Current dividers
In parallel branches, current splits so that more flows through the smaller resistance. For two branches, the current in one branch is the total current times the *other* branch's resistance divided by the sum: I₁ = I_total × R₂/(R₁ + R₂). It is the "opposite" of the voltage divider rule, which catches many students out.

## Kirchhoff's voltage law (KVL)
KVL says that going round any closed loop in a circuit, the voltage rises and drops add up to zero. It is really conservation of energy: a charge that goes round a loop and comes back to where it started has the same energy it started with. To use it, pick a direction round the loop and add each voltage with a sign: + if you go from - to + (a rise), − if you go from + to − (a drop).

## Kirchhoff's current law (KCL)
KCL says that the total current flowing into any junction (node) equals the total current flowing out. It is conservation of charge: charge can't pile up at a junction. If 5 A comes into a node and 2 A leaves along one wire, then 3 A must leave along the others.

## Using them together
Ohm's law alone can't solve circuits with more than one source or with complicated connections, but KVL and KCL always work. Write KCL at the junctions and KVL round enough loops, substitute V = IR for each resistor, and solve the simultaneous equations. If a current comes out negative, it just means it flows the opposite way to the direction you guessed, which is perfectly fine.

> [!mistake] Common mistakes
> - Putting the same resistor on top in the two-branch current divider (it is the opposite one).
> - Losing signs in KVL. Choose a direction and a sign convention and stick to it.
> - Forgetting that a load across a divider changes its output.

> [!summary]- Key points from the book
> - Series circuits proportion, or divide, the total supply voltage among individual voltage drops, the proportions being strictly dependent upon resistances: ERn = ET otal (Rn / RT otal)
> - A potentiometer is a variable-resistance component with three connection points, frequently used as an adjustable voltage divider.
> - Kirchhoff’s Voltage Law (KVL): ”The algebraic sum of all voltages in a loop must equal zero”
> - Parallel circuits proportion, or ”divide,” the total circuit current among individual branch currents, the proportions being strictly dependent upon resistances: In = IT otal (RT otal / Rn)
> - Kirchhoff’s Current Law (KCL): ”The algebraic sum of all currents entering and exiting a node must equal zero”

> [!pagefoot]
> [[26 Source Notes|← Source notes]] [[26 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
