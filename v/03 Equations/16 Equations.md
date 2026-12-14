---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 16
page: "eqns"
field: "civil"
tags: ["oc/ch16", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] [[16 Simple Notes|Simple]] [[16 Trainers|Trainers]] [[16 Derivations|Derivs]] [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] **Eqns** [[15 Equations|◀ 15]] [[17 Equations|17 ▶]]

# 16 · Statically Indeterminate Structures: Force and Slope-Deflection Methods · Equations

> [!lede]
> Chapter 16: Statically Indeterminate Structures: Force and Slope-Deflection Methods

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Compatibility (one redundant)
$$\Delta_{10} + f_{11}R_1 = 0$$
where $\Delta_{10}$ displacement of primary structure under loads.
Use in the force method.

### Flexibility matrix
$$[f]\{R\} = -\{\Delta_0\}, \qquad f_{ij} = f_{ji}$$
where several redundants.
Use for higher degrees.

### Slope-deflection
$$M_{AB} = \frac{2EI}{L}(2\theta_A + \theta_B - 3\psi) + FEM_{AB}$$
where $\psi = \Delta/L$.
Use for beams and frames.

### Fixed-end moments
$$FEM_{UDL} = \frac{wL^2}{12} \qquad FEM_{P,mid} = \frac{PL}{8}$$
where fixed–fixed member.
Use in slope-deflection and moment distribution.
