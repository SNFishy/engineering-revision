---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 20
page: "simple"
field: "civil"
tags: ["oc/ch20", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] **Simple** [[20 Trainers|Trainers]] [[20 Derivations|Derivs]] [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Simple Notes|◀ 19]] [[21 Simple Notes|21 ▶]]

# 20 · Code-Based Design of Steel and Concrete (simple)

> [!lede]
> Notes for chapter 20 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 20, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 20, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 20})
```

> [!oneline] In one sentence
> An FEM program reads nodes, elements, properties, supports and loads, assembles and solves [K]{D} = {F}, then outputs displacements, member forces and reactions.

## Software process (9.1)
- Specify → design → code → test/[[20 Definitions#Verification|verify]] → document. Separate input, analysis and output modules.

## Truss program (9.2)
- Input: coordinates, [[20 Definitions#Connectivity|connectivity]], A, E, fixity codes, loads.
- Loop elements: L, c, s → k → assemble. Apply BCs → [[20 Definitions#Gaussian elimination|solve]] → member forces, reactions.
- [[20 Definitions#Bandwidth|Bandwidth]] depends on node numbering: number nodes across the short direction.

## Extensions (9.3–9.6)
- Frames: 6×6 element matrices and member loads. Space structures: 3D direction cosines. Debug with tiny models and equilibrium checks.

> [!mistake] Common mistakes
> - Off-by-one DOF indexing (node i has DOFs 2i−1, 2i in 1-based numbering).
> - Not checking input (zero-length elements, unsupported structure).

> [!pagefoot]
> [[20 Source Notes|← Source notes]] [[20 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
