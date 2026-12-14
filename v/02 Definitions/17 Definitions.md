---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 17
page: "defs"
field: "civil"
tags: ["oc/ch17", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] [[17 Trainers|Trainers]] [[17 Derivations|Derivs]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] **Defs** [[17 Equations|Eqns]] [[16 Definitions|◀ 16]] [[18 Definitions|18 ▶]]

# 17 · Matrix Structural Analysis and the Finite Element Method · Definitions

> [!lede]
> Chapter 17: Matrix Structural Analysis and the Finite Element Method

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Degree of freedom
An independent displacement or rotation at a node.

### Stiffness matrix
Matrix relating nodal forces to nodal displacements.

### Assembly
Adding element matrices into the global matrix using DOF numbering.

### Boundary conditions
Known displacements (supports) imposed on the system of equations.

### Minimum potential energy
Principle that the equilibrium configuration minimises total potential energy.

### Shape function
Interpolation function for displacement within a finite element.

### Equivalent nodal load
Nodal forces and moments that replace a distributed load on an element.

### Transformation matrix
Matrix rotating element quantities between local and global axes.
