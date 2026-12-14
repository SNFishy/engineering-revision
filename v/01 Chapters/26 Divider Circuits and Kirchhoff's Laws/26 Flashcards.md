---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 26
page: "cards"
field: "elec"
tags: ["oc/ch26", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 26"]]})
```

> [!tabs]
> [[26 Source Notes|Source]] [[26 Simple Notes|Simple]] [[26 Trainers|Trainers]] [[26 Derivations|Derivs]] **Flashcards** [[26 Practice Questions|Questions]] [[26 Exam Paper|Paper]] [[26 Definitions|Defs]] [[26 Equations|Eqns]] [[25 Flashcards|◀ 25]] [[27 Flashcards|27 ▶]]

# 26 · Divider Circuits and Kirchhoff's Laws · Flashcards

> [!lede]
> 27 flashcards for chapter 26. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Voltage dividers
#flashcards/oc/ch26/voltage-dividers
Voltage divider formula?::E_n = E_T × R_n / R_T
In series, which resistor drops most voltage?::The one with the largest resistance.
10 V across 1 kΩ and 4 kΩ in series: voltage across 4 kΩ?::8 V
What is a potentiometer used as in a divider?::An adjustable divider whose wiper taps off a variable fraction of the voltage.
What happens to a divider's output when a load is connected?::It drops, because the load is in parallel with the lower resistor.

## KVL
#flashcards/oc/ch26/kvl
State Kirchhoff's voltage law.::The algebraic sum of voltages around any closed loop is zero.
What principle is KVL based on?::Conservation of energy.
Does KVL work for loops that are not a single current path?::Yes, any closed loop of points.

## Current dividers
#flashcards/oc/ch26/current-dividers
Current divider formula for one branch?::I_n = I_T × R_T / R_n
Two-branch current divider for R1?::I1 = I_T × R2 / (R1 + R2)
In parallel, which branch carries most current?::The one with the smallest resistance.
6 A splits between 2 Ω and 4 Ω: current in 2 Ω?::4 A

## KCL
#flashcards/oc/ch26/kcl
State Kirchhoff's current law.::The algebraic sum of currents at a node is zero: current in = current out.
What principle is KCL based on?::Conservation of charge.
3 A and 2 A enter a node; 4 A leaves on one wire. The other wire?::1 A leaving.
What is a node?::A junction point where two or more components connect.
What is a shunt?::A low resistance placed in parallel to divert current, e.g. around a meter.

## Definitions
#flashcards/oc/ch26/definitions
Define: Voltage divider::A series string of resistors that splits a voltage in proportion to the resistances.
Define: Current divider::Parallel branches that split a current in inverse proportion to their resistances.
Define: Kirchhoff's Voltage Law (KVL)::The algebraic sum of all voltages around any closed loop equals zero.
Define: Kirchhoff's Current Law (KCL)::The algebraic sum of all currents entering and leaving a node equals zero.
Define: Node::A point in a circuit where two or more components join.
Define: Potentiometer::A three-terminal variable resistor used as an adjustable voltage divider.
Define: Loading::The effect of connecting a load that draws current and changes a circuit's voltages.

## Equations
#flashcards/oc/ch26/equations
Write the equation: Voltage divider::$$E_n = E_T\,\frac{R_n}{R_T}$$
Write the equation: Current divider::$$I_n = I_T\,\frac{R_T}{R_n} \qquad I_1 = I_T\,\frac{R_2}{R_1+R_2}$$
Write the equation: Kirchhoff's laws::$$\sum_{\text{loop}} E = 0 \qquad \sum_{\text{node}} I = 0$$

> [!pagefoot]
> [[26 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
