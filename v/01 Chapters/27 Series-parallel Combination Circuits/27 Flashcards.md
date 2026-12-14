---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 27
page: "cards"
field: "elec"
tags: ["oc/ch27", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 27"]]})
```

> [!tabs]
> [[27 Source Notes|Source]] [[27 Simple Notes|Simple]] [[27 Trainers|Trainers]] [[27 Derivations|Derivs]] **Flashcards** [[27 Practice Questions|Questions]] [[27 Exam Paper|Paper]] [[27 Definitions|Defs]] [[27 Equations|Eqns]] [[26 Flashcards|◀ 26]] [[28 Flashcards|28 ▶]]

# 27 · Series-parallel Combination Circuits · Flashcards

> [!lede]
> 20 flashcards for chapter 27. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Method
#flashcards/oc/ch27/method
First step in solving a series-parallel circuit?::Find a purely series or purely parallel group and replace it with its equivalent resistor.
When are two resistors truly in series?::When the same current must flow through both, with no branch at the node between them.
When are resistors in parallel?::When both ends connect to the same two nodes.
After finding R_T, what next?::Find I_T = E_T/R_T and work back out through each simplification.
How do you check your answer?::KVL round loops and KCL at nodes.
What carries back to a parallel group's branches?::The group's voltage (same across each branch).
What carries back to a series group's members?::The group's current (same through each).

## Redrawing
#flashcards/oc/ch27/redrawing
What is a node?::A set of points joined by plain wire, all at one potential.
Why label nodes before redrawing?::Components between the same two node labels are in parallel, making the structure clear.

## Faults
#flashcards/oc/ch27/faults
An open resistor in a parallel section: effect on total current?::Total resistance rises, so total current falls.
A shorted resistor anywhere: effect on total resistance?::It falls, so total current rises.
A branch in parallel goes open: what happens to the voltage across that parallel section?::It rises (that section's resistance increased, taking a larger share).

## Quick values
#flashcards/oc/ch27/quick-values
(100 Ω ∥ 100 Ω) + 50 Ω = ?::100 Ω
(6 Ω + 6 Ω) ∥ 12 Ω = ?::6 Ω
1 kΩ + (2 kΩ ∥ 2 kΩ) = ?::2 kΩ
(3 Ω ∥ 6 Ω) + (4 Ω ∥ 4 Ω) = ?::4 Ω

## Definitions
#flashcards/oc/ch27/definitions
Define: Series-parallel circuit::A network containing both series and parallel connections.
Define: Equivalent resistance::A single resistance that could replace a group without changing the rest of the circuit.
Define: Network reduction::Repeatedly replacing series and parallel groups with equivalents to find the total resistance.

## Equations
#flashcards/oc/ch27/equations
Write the equation: Reduction steps::$$R_{s} = R_a + R_b \qquad R_{p} = \frac{R_aR_b}{R_a+R_b}$$

> [!pagefoot]
> [[27 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
