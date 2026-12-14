---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 33
page: "cards"
field: "elec"
tags: ["oc/ch33", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 33"]]})
```

> [!tabs]
> [[33 Source Notes|Source]] [[33 Simple Notes|Simple]] [[33 Trainers|Trainers]] [[33 Derivations|Derivs]] **Flashcards** [[33 Practice Questions|Questions]] [[33 Exam Paper|Paper]] [[33 Definitions|Defs]] [[33 Equations|Eqns]] [[32 Flashcards|◀ 32]] [[34 Flashcards|34 ▶]]

# 33 · Capacitors · Flashcards

> [!lede]
> 34 flashcards for chapter 33. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Basics
#flashcards/oc/ch33/basics
What is a capacitor?::Two conductors separated by an insulator (dielectric) that stores energy in an electric field.
Define capacitance.::C = Q/V, charge stored per volt, in farads.
What is one farad?::One coulomb stored per volt.
Energy stored in a capacitor?::W = ½CV²
Why must large capacitors be discharged before handling?::They hold charge (and dangerous voltage) after the supply is removed.

## Calculus
#flashcards/oc/ch33/calculus
Capacitor current equation?::i = C dv/dt
What current flows with a constant voltage across a capacitor?::Zero (once charged).
What do capacitors oppose?::Changes in voltage.
Can the voltage across a capacitor change instantly?::No, it would need infinite current.

## Factors
#flashcards/oc/ch33/factors
Capacitance of parallel plates?::C = ε0 εr A / d
Effect of doubling plate area?::C doubles.
Effect of halving the gap?::C doubles.
What is the dielectric constant (εr)?::How many times the dielectric increases capacitance compared with vacuum.
Value of ε0?::8.85 × 10^-12 F/m

## Combinations
#flashcards/oc/ch33/combinations
Capacitors in parallel?::C_T = C1 + C2 + …
Capacitors in series?::1/C_T = 1/C1 + 1/C2 + …
Two 10 µF in series?::5 µF
Two 10 µF in parallel?::20 µF
Why does series capacitance decrease?::It is like increasing the plate gap.

## Practical
#flashcards/oc/ch33/practical
What is working voltage?::The maximum continuous voltage a capacitor can safely withstand.
Why are electrolytic capacitors polarised?::Their oxide dielectric forms only one way; reversing them can make them fail or explode.
Name three capacitor types.::Ceramic, film, electrolytic (also mica, tantalum, variable).

## Definitions
#flashcards/oc/ch33/definitions
Define: Capacitor::A component of two conductors separated by a dielectric that stores energy in an electric field.
Define: Capacitance::The ratio of stored charge to voltage, C = Q/V, measured in farads.
Define: Farad::The unit of capacitance: one coulomb per volt.
Define: Dielectric::The insulating material between a capacitor's plates.
Define: Dielectric constant::The factor by which a dielectric increases capacitance compared with vacuum (εr).
Define: Working voltage::The maximum continuous voltage a capacitor is rated to withstand.
Define: Electrolytic capacitor::A polarised capacitor with a very thin oxide dielectric giving high capacitance.

## Equations
#flashcards/oc/ch33/equations
Write the equation: Capacitance::$$C = \frac{Q}{V}$$
Write the equation: Capacitor current::$$i = C\,\frac{dv}{dt}$$
Write the equation: Parallel-plate capacitance::$$C = \frac{\varepsilon_0\varepsilon_r A}{d}$$
Write the equation: Stored energy::$$W = \tfrac12 CV^2$$
Write the equation: Series and parallel::$$C_{par} = C_1 + C_2 \qquad \frac{1}{C_{ser}} = \frac{1}{C_1} + \frac{1}{C_2}$$

> [!pagefoot]
> [[33 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
