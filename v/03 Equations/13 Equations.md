---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 13
page: "eqns"
field: "civil"
tags: ["oc/ch13", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> [[13 Source Notes|Source]] [[13 Simple Notes|Simple]] [[13 Trainers|Trainers]] [[13 Derivations|Derivs]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] **Eqns** [[12 Equations|◀ 12]] [[14 Equations|14 ▶]]

# 13 · Equilibrium, Determinacy and Statically Determinate Structures · Equations

> [!lede]
> Chapter 13: Equilibrium, Determinacy and Statically Determinate Structures

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Equilibrium in a plane
$$\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum M = 0$$
where moments may be taken about any point.
Use to find reactions and internal forces.

### Truss determinacy
$$m + r \;\gtreqless\; 2j$$
where $m$ members, $r$ reactions, $j$ joints.
Use to classify planar trusses.

### Load–shear–moment relationships
$$\frac{dV}{dx} = -w \qquad \frac{dM}{dx} = V$$
where $w$ distributed load (down positive).
Use to draw shear and moment diagrams.

### Standard maximum moments
$$M_{UDL} = \frac{wL^2}{8} \qquad M_{P,mid} = \frac{PL}{4} \qquad M_{cant} = PL$$
where simply supported unless stated.
Use for quick checks.
