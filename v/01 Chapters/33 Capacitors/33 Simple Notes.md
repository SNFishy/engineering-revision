---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 33
page: "simple"
field: "elec"
tags: ["oc/ch33", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 33"]]})
```

> [!tabs]
> [[33 Source Notes|Source]] **Simple** [[33 Trainers|Trainers]] [[33 Derivations|Derivs]] [[33 Flashcards|Flashcards]] [[33 Practice Questions|Questions]] [[33 Exam Paper|Paper]] [[33 Definitions|Defs]] [[33 Equations|Eqns]] [[32 Simple Notes|◀ 32]] [[34 Simple Notes|34 ▶]]

# 33 · Capacitors (simple)

> [!lede]
> Notes for chapter 33 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 33, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 33, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 33})
```

> [!oneline] In one sentence
> A capacitor stores energy in the electric field between two plates; it opposes changes in voltage, its current is $i = C\,dv/dt$, and its capacitance depends on plate area, gap and the dielectric.

## Electric fields and capacitance (13.1)
- Two conductors separated by an insulator ([[33 Definitions#Dielectric|dielectric]]) form a [[33 Definitions#Capacitor|capacitor]]. Applying a voltage moves charge onto one plate and off the other, building an electric field.
- [[33 Definitions#Capacitance|Capacitance]] $C = Q/V$, in farads (F). Practical values are µF, nF and pF.
- Energy stored $W = \tfrac12 CV^2$. A charged capacitor can stay charged after the supply is removed: discharge it before handling.

## Capacitors and calculus (13.2)
- $i = C\dfrac{dv}{dt}$: current flows only while the voltage is **changing**. Constant voltage → zero current (DC is blocked once charged).
- Capacitors resist sudden voltage change; the voltage across one cannot jump instantly.

## Factors affecting capacitance (13.3)
- $C = \dfrac{\varepsilon_0\varepsilon_r A}{d}$: more plate area, a smaller gap or a dielectric with a higher [[33 Definitions#Dielectric constant|dielectric constant]] all increase C. $\varepsilon_0 = 8.85\times10^{-12}$ F/m.

## Series and parallel (13.4)
- Parallel capacitors **add** (more plate area): $C_T = C_1 + C_2$.
- Series capacitors combine like parallel resistors (bigger gap): $1/C_T = 1/C_1 + 1/C_2$. The total is smaller than the smallest.

## Practical considerations (13.5)
- [[33 Definitions#Working voltage|Working voltage]] must not be exceeded or the dielectric breaks down.
- [[33 Definitions#Electrolytic capacitor|Electrolytic]] capacitors give large C in a small case but are **polarised**: reversed connection can make them fail violently.
- Real capacitors have leakage, equivalent series resistance and tolerance. Types: ceramic, film, mica, electrolytic, variable.

> [!mistake] Common mistakes
> - Combining capacitors with the resistor rules the right way round. Parallel adds; series uses reciprocals.
> - Thinking a capacitor passes steady DC. Only changing voltage gives current.
> - Ignoring polarity on electrolytics.

> [!summary]- Key points from the book
> - Capacitors react against changes in voltage by supplying or drawing current in the direction necessary to oppose the change.
> - When a capacitor is faced with an increasing voltage, it acts as a load: drawing current as it absorbs energy (current going in the negative side and out the positive side, like a resistor).
> - When a capacitor is faced with a decreasing voltage, it acts as a source: supplying current as it releases stored energy (current going out the negative side and in the positive side, like a battery).
> - The ability of a capacitor to store energy in the form of an electric field (and consequently to oppose changes in voltage) is called capacitance. It is measured in the unit of the Farad (F).
> - Capacitors used to be commonly known by another term: condenser (alternatively spelled ”condensor”).
> - Capacitances diminish in series.
> - Capacitances add in parallel.

> [!pagefoot]
> [[33 Source Notes|← Source notes]] [[33 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
