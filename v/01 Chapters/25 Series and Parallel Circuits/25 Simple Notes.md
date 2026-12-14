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
> Short notes for chapter 25: the key ideas in plain words, then the common mistakes.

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

> [!pagefoot]
> [[25 Source Notes|← Source notes]] [[25 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
