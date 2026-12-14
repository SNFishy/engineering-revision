---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 18
page: "defs"
field: "civil"
tags: ["oc/ch18", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] [[18 Simple Notes|Simple]] [[18 Trainers|Trainers]] [[18 Derivations|Derivs]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] **Defs** [[18 Equations|Eqns]] [[17 Definitions|◀ 17]] [[19 Definitions|19 ▶]]

# 18 · Modelling Structures for Computer Analysis · Definitions

> [!lede]
> Chapter 18: Modelling Structures for Computer Analysis

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Node
A connection point in a model where displacements are unknowns.

### Element
A discrete part of a model with a defined stiffness relationship.

### Mesh
The set of nodes and elements discretising a structure.

### Pre-processing
Creating the analysis model and its inputs.

### Post-processing
Interpreting and displaying analysis results.

### Symmetry
Using a mirror plane to model half a structure when all conditions are symmetric.

### Convergence
The tendency of results to stabilise as the mesh is refined.

### Modal analysis
Analysis to find natural frequencies and mode shapes.

### Buckling analysis
Eigenvalue analysis to find critical load factors for instability.
