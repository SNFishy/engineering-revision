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

## What a capacitor is
A capacitor is two conducting plates separated by an insulator called the **dielectric**. When a voltage is applied, electrons pile up on one plate and leave the other, so the plates hold equal and opposite charges, and energy is stored in the electric field between them. The amount of charge stored per volt is the **capacitance**: C = Q/V, measured in farads. Practical capacitors range from picofarads to farads.

## What decides capacitance
Capacitance increases with larger plate area, smaller plate spacing and a dielectric with a higher **permittivity**: C = εA/d. That is why high-value capacitors roll up long, thin plates with a very thin dielectric. **Electrolytic** capacitors use an extremely thin oxide layer to get large capacitance in a small size, but they are **polarised** and can fail violently if connected backwards.

## How capacitors behave in circuits
A capacitor opposes *changes* in voltage. The current through it depends on how fast the voltage changes: i = C dV/dt. A capacitor connected to DC charges up and then stops current flowing, so in steady DC it looks like an open circuit. With rapidly changing signals, current flows readily. This is why capacitors are used to block DC while passing AC signals, to smooth power supplies by filling in the dips, and in timing circuits.

## Series and parallel capacitors
Capacitors combine the opposite way to resistors. In **parallel**, capacitances add, because the plate area effectively increases. In **series**, 1/C_total = 1/C₁ + 1/C₂ + ..., because the spacing effectively increases. Capacitors in series also share the voltage, which is sometimes done to reach a higher voltage rating.

## Energy stored and safety
The energy stored in a capacitor is E = ½CV². Large capacitors in power supplies, camera flashes and motor drives can hold a dangerous charge long after the equipment is switched off. Always discharge them through a suitable resistor and check with a meter before touching. Capacitors also have a maximum **working voltage**; exceeding it can break down the dielectric.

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
