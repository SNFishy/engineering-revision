---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 75
page: "simple"
field: "cad"
tags: ["oc/ch75", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 75"]]})
```

> [!tabs]
> [[75 Source Notes|Source]] **Simple** [[75 Trainers|Trainers]] [[75 Derivations|Derivs]] [[75 Flashcards|Flashcards]] [[75 Practice Questions|Questions]] [[75 Exam Paper|Paper]] [[75 Definitions|Defs]] [[75 Equations|Eqns]] [[74 Simple Notes|◀ 74]] [[76 Simple Notes|76 ▶]]

# 75 · Jansen Mechanism (simple)

> [!lede]
> Notes for chapter 75 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 75, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 75, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 75})
```

> [!oneline] In one sentence
> The Jansen walking linkage is assembled with mates that leave one rotational DOF, then driven by a motor in a Motion Study to trace foot paths and plot displacements.

## Assembly
- Choose a non-moving base (fixed); other links float. Coincident mates between cylindrical edges act as pin joints.
- Suppress mates to set initial positions; drag to test motion; [[75 Definitions#Physical Dynamics|Physical Dynamics]] for contact.

## Motion study
- [[75 Definitions#Animation|Animation]] (keyframes) vs [[75 Definitions#Motion Analysis|Motion Analysis]] (physics solver, forces, plots).
- Add a rotary [[75 Definitions#Motor|motor]] (speed, direction), frame rate, end time.

## Results
- [[75 Definitions#Trace path|Trace path]] of the foot point; displacement plots and data export.

## Context
- Jansen linkage: single crank input → walking foot path; used in Strandbeest-style walkers. Grübler: one input → 1 DOF mechanism.

> [!mistake] Common mistakes
> - Over-constraining links so nothing moves.
> - Forgetting to fix the frame (whole mechanism floats).

> [!pagefoot]
> [[75 Source Notes|← Source notes]] [[75 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
