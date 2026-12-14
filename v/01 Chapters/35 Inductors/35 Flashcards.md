---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 35
page: "cards"
field: "elec"
tags: ["oc/ch35", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 35"]]})
```

> [!tabs]
> [[35 Source Notes|Source]] [[35 Simple Notes|Simple]] [[35 Trainers|Trainers]] [[35 Derivations|Derivs]] **Flashcards** [[35 Practice Questions|Questions]] [[35 Exam Paper|Paper]] [[35 Definitions|Defs]] [[35 Equations|Eqns]] [[34 Flashcards|◀ 34]] [[36 Flashcards|36 ▶]]

# 35 · Inductors · Flashcards

> [!lede]
> 31 flashcards for chapter 35. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Basics
#flashcards/oc/ch35/basics
What is an inductor?::A coil that stores energy in its magnetic field and opposes changes in current.
Unit of inductance?::The henry (H).
What is self-inductance?::A coil's changing current inducing an opposing voltage in itself.
What is back EMF?::The opposing voltage induced in an inductor when its current changes.
Energy stored in an inductor?::W = ½LI²
What do inductors oppose?::Changes in current.

## Calculus
#flashcards/oc/ch35/calculus
Inductor voltage equation?::v = L di/dt
Voltage across an ideal inductor with steady DC?::Zero (it behaves like a wire).
Can the current in an inductor change instantly?::No, that would need infinite voltage.
Why does opening a switch on a coil cause a spike?::The current falls very quickly, so L di/dt is very large.
What component protects a relay driver from coil spikes?::A flyback (freewheel) diode across the coil.

## Factors
#flashcards/oc/ch35/factors
Inductance formula?::L = N²μA/l
Effect of doubling the number of turns?::L becomes four times larger.
Effect of an iron core?::Greatly increases L (until it saturates).
Effect of making the coil longer (same turns)?::L decreases.

## Combinations
#flashcards/oc/ch35/combinations
Inductors in series (no coupling)?::L_T = L1 + L2 + …
Inductors in parallel (no coupling)?::1/L_T = 1/L1 + 1/L2 + …
Two 10 mH in parallel?::5 mH

## Practical
#flashcards/oc/ch35/practical
What is a choke?::An inductor used to block AC or smooth current.
Name two imperfections of real inductors.::Winding resistance and inter-turn capacitance (also core loss and saturation).

## Definitions
#flashcards/oc/ch35/definitions
Define: Inductor::A component, usually a coil, that stores energy in a magnetic field and opposes changes in current.
Define: Inductance::The property relating induced voltage to rate of change of current, v = L di/dt, measured in henries.
Define: Henry::The unit of inductance: one volt per ampere per second.
Define: Self-inductance::The induction of a voltage in a coil by its own changing current.
Define: Back EMF::The voltage induced in an inductor that opposes the change in current.
Define: Choke::An inductor used to block high-frequency AC or smooth current.
Define: Flyback diode::A diode placed across an inductive load to give its current a safe path when switched off.

## Equations
#flashcards/oc/ch35/equations
Write the equation: Inductor voltage::$$v = L\,\frac{di}{dt}$$
Write the equation: Inductance of a coil::$$L = \frac{N^2\mu A}{l}$$
Write the equation: Stored energy::$$W = \tfrac12 L I^2$$
Write the equation: Series and parallel inductors::$$L_{ser} = L_1 + L_2 \qquad \frac{1}{L_{par}} = \frac{1}{L_1} + \frac{1}{L_2}$$

> [!pagefoot]
> [[35 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
