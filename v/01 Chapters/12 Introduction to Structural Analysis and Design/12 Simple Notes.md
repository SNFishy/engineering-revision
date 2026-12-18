---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 12
page: "simple"
field: "civil"
tags: ["oc/ch12", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> [[12 Source Notes|Source]] **Simple** [[12 Trainers|Trainers]] [[12 Derivations|Derivs]] [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Simple Notes|◀ 11]] [[13 Simple Notes|13 ▶]]

# 12 · Introduction to Structural Analysis and Design (simple)

> [!lede]
> Notes for chapter 12 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 12, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 12, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 12})
```

> [!oneline] In one sentence
> Structural engineering means designing structures that are strong, stiff, stable and economical; analysis predicts the forces and deflections in an idealised model, and design uses those results to choose members and materials, repeating until every requirement is met.

## What structural engineers do (1.1)
- A [[12 Definitions#Structure|structure]] carries loads safely to its supports. It must be **strong** (no failure), **stiff** (no excessive deflection), **stable** (no buckling or overturning) and **economical**.

## Types of structural system (1.2)
- [[12 Definitions#Truss|Trusses]]: pinned members, axial forces only. [[12 Definitions#Beam|Beams]]: bending and shear. [[12 Definitions#Frame|Frames]]: rigid joints, axial + shear + bending. Cables: tension. Arches: compression. Plates and shells: surfaces.

## Analysis (1.3)
- Analysis turns the real structure into a [[12 Definitions#Mathematical model|mathematical model]] (lines, pins, idealised supports and loads) and calculates reactions, internal forces, stresses and deflections.
- Usual assumptions: linear elastic, small deflections, static loading.

## Design (1.4)
- Design is iterative: guess sizes, analyse, check against code limits for strength and serviceability, then revise.
- [[12 Definitions#Limit state design|Limit state / LRFD]] multiplies loads up and resistances down by factors to cover uncertainty.

> [!mistake] Common mistakes
> - Thinking analysis and design are separate one-off steps; they loop.
> - Forgetting serviceability (deflection, vibration) when only checking strength.

> [!pagefoot]
> [[12 Source Notes|← Source notes]] [[12 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
