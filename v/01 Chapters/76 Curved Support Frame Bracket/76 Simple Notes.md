---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 76
page: "simple"
field: "cad"
tags: ["oc/ch76", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 76"]]})
```

> [!tabs]
> [[76 Source Notes|Source]] **Simple** [[76 Trainers|Trainers]] [[76 Derivations|Derivs]] [[76 Flashcards|Flashcards]] [[76 Practice Questions|Questions]] [[76 Exam Paper|Paper]] [[76 Definitions|Defs]] [[76 Equations|Eqns]] [[75 Simple Notes|◀ 75]] [[77 Simple Notes|77 ▶]]

# 76 · Curved Support Frame Bracket (simple)

> [!lede]
> Notes for chapter 76 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 76, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 76, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 76})
```

> [!oneline] In one sentence
> The curved support bracket sweeps a profile along a filleted trajectory, then adds Hole Wizard holes, slots and graded fillets while keeping symmetry.

## Trajectory and profile
- Line chain with relations (parallel), Smart Dimensions, [[76 Definitions#Sketch Fillet|Sketch Fillet]] corners. Plane at an endpoint; profile; [[76 Definitions#Pierce relation|Pierce]] → [[76 Definitions#Swept Boss/Base|Swept Boss/Base]].

## Holes and slots
- [[76 Definitions#Hole Wizard|Hole Wizard]] (ANSI Metric drill sizes), Positions tab + Smart Dimension. Slot tool → cuts on different faces.

## Finish
- Fillets of different radii on edge groups; modify path and watch updates.

> [!mistake] Common mistakes
> - Profile plane not at the path end.
> - Holes placed without symmetric references.

> [!pagefoot]
> [[76 Source Notes|← Source notes]] [[76 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
