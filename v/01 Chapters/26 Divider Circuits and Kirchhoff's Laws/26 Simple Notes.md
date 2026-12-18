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
