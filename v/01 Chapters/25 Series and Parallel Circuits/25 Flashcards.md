---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 25
page: "cards"
field: "elec"
tags: ["oc/ch25", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 25"]]})
```

> [!tabs]
> [[25 Source Notes|Source]] [[25 Simple Notes|Simple]] [[25 Trainers|Trainers]] [[25 Derivations|Derivs]] **Flashcards** [[25 Practice Questions|Questions]] [[25 Exam Paper|Paper]] [[25 Definitions|Defs]] [[25 Equations|Eqns]] [[24 Flashcards|◀ 24]] [[26 Flashcards|26 ▶]]

# 25 · Series and Parallel Circuits · Flashcards

> [!lede]
> 30 flashcards for chapter 25. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Series
#flashcards/oc/ch25/series
What is the same everywhere in a series circuit?::The current.
Total resistance in series?::R_T = R1 + R2 + R3 + …
How does voltage share in series?::In proportion to resistance; the drops add to the supply voltage.
Which resistor gets the largest voltage in series?::The largest resistor.
3 kΩ, 10 kΩ and 5 kΩ in series total?::18 kΩ

## Parallel
#flashcards/oc/ch25/parallel
What is the same across every branch in parallel?::The voltage.
How do branch currents combine in parallel?::They add: I_T = I1 + I2 + …
Formula for total parallel resistance?::1/R_T = 1/R1 + 1/R2 + …
Product-over-sum rule?::R_T = R1R2/(R1 + R2), for two resistors.
Total of n equal resistors R in parallel?::R/n
Is parallel R_T bigger or smaller than the smallest branch?::Always smaller.
100 Ω ∥ 100 Ω = ?::50 Ω
6 Ω ∥ 3 Ω = ?::2 Ω

## Conductance and power
#flashcards/oc/ch25/conductance-and-power
What is conductance?::G = 1/R, measured in siemens (S).
How do conductances combine in parallel?::They add.
How is total power found in any resistor network?::Add the powers of the individual components.

## Faults
#flashcards/oc/ch25/faults
Effect of an open component in series?::All current stops.
Effect of a shorted component in series?::Current rises; voltage across the other components rises.
Effect of an open branch in parallel?::Only that branch loses current; total current falls.
Effect of a shorted branch in parallel?::It shorts the supply: very large current, fuse blows.

## Method
#flashcards/oc/ch25/method
What is the golden rule of Ohm's law in circuits?::Only use E, I and R that belong to the same component (or the same total).
What tool does the book use to organise series/parallel analysis?::A table with E, I, R rows and a column per component plus total.

## Definitions
#flashcards/oc/ch25/definitions
Define: Series circuit::A circuit in which components are connected end to end so there is only one path for current.
Define: Parallel circuit::A circuit in which components are connected across the same two points, giving several current paths.
Define: Conductance::The reciprocal of resistance, G = 1/R, measured in siemens.
Define: Siemens::The unit of conductance (formerly the mho).
Define: Equivalent resistance::A single resistance that would draw the same current from the supply as the whole network.

## Equations
#flashcards/oc/ch25/equations
Write the equation: Series resistance::$$R_T = R_1 + R_2 + \cdots + R_n$$
Write the equation: Parallel resistance::$$\frac{1}{R_T} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_T = \frac{R_1R_2}{R_1+R_2}$$
Write the equation: Conductance::$$G = \frac{1}{R} \qquad G_T = G_1 + G_2 + \cdots \text{ (parallel)}$$

> [!pagefoot]
> [[25 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
