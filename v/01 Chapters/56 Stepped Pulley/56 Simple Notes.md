---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 56
page: "simple"
field: "cad"
tags: ["oc/ch56", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 56"]]})
```

> [!tabs]
> [[56 Source Notes|Source]] **Simple** [[56 Trainers|Trainers]] [[56 Derivations|Derivs]] [[56 Flashcards|Flashcards]] [[56 Practice Questions|Questions]] [[56 Exam Paper|Paper]] [[56 Definitions|Defs]] [[56 Equations|Eqns]] [[55 Simple Notes|◀ 55]] [[57 Simple Notes|57 ▶]]

# 56 · Stepped Pulley (simple)

> [!lede]
> Notes for chapter 56 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 56, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 56, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 56})
```

> [!oneline] In one sentence
> A step pulley is revolved from a cross-section with diametric dimensions, grooved with revolved cuts, and given a part-level appearance; its diameters set the speed ratios.

## Cross-section modelling
- Centerlines, diametric dimensions, symmetric relations → [[56 Definitions#Revolve Boss/Base|Revolve]].
- [[56 Definitions#Revolve-Cut|Revolve-Cut]] for stepped belt grooves.

## Appearance
- [[56 Definitions#Appearance Manager|Appearance Manager]] (DisplayManager): drag appearances onto a face, feature, body or the whole part. The most specific wins: face overrides feature, which overrides body, which overrides part.

## Engineering context
- [[56 Definitions#Step pulley|Step pulleys]] (drill presses, lathes) give discrete speeds: $N_2 = N_1\,D_1/D_2$.

## What a stepped pulley is for
A **stepped pulley** (or cone pulley) has several grooves of different diameters on one body. Moving the belt from one step to another changes the speed ratio between two shafts, which is how drill presses and older lathes change spindle speed. The speed ratio is the ratio of the pulley diameters: a belt from a 100 mm driver to a 200 mm driven pulley halves the speed and doubles the torque.

## Modelling the steps
The whole stepped profile is drawn as one half-section sketch and revolved. Each step needs a groove matched to the belt, so it is common to make one groove profile and then reuse it. One approach is to model a single groove with a **revolved cut**, then copy it to the other steps by changing its position dimension, or to sketch all grooves in the original profile using equal relations so they share one size.

## Parameters and equations
The diameters of the steps follow from the speeds you want. Linking them with **equations** means you can change the motor speed or ratio and update the pulley automatically. Naming dimensions clearly (for example D_step1, D_step2) makes those equations readable.

## Mass and balance
Stepped pulleys are heavy, and their mass and inertia affect how quickly a machine can speed up and how much energy is stored in it. **Mass Properties** in SOLIDWORKS gives the mass and the **moment of inertia** about the axis, which designers use in calculations. Lightening cuts and patterns reduce mass while keeping balance.

## Belt drives in general
Belt drives are quiet, absorb shocks and tolerate some misalignment, but they can slip and need tensioning. V-belts wedge into their grooves to grip better than flat belts; toothed (timing) belts don't slip at all and are used where timing matters. The pulley geometry must match the belt type exactly, so dimensions are usually taken from manufacturers' catalogues.

> [!mistake] Common mistakes
> - Confusing appearance (looks) with material (mass properties).
> - Unequal step spacing when symmetry was intended.

> [!pagefoot]
> [[56 Source Notes|← Source notes]] [[56 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
