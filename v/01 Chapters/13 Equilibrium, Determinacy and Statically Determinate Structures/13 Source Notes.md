---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 13
page: "source"
field: "civil"
title: "13 Equilibrium, Determinacy and Statically Determinate Structures"
pdf_pages: [38, 133]
tags: ["oc/ch13", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 13"]]})
```

> [!tabs]
> **Source** [[13 Simple Notes|Simple]] [[13 Trainers|Trainers]] [[13 Derivations|Derivs]] [[13 Flashcards|Flashcards]] [[13 Practice Questions|Questions]] [[13 Exam Paper|Paper]] [[13 Definitions|Defs]] [[13 Equations|Eqns]] [[12 Source Notes|◀ 12]] [[14 Source Notes|14 ▶]]

# 13 · Equilibrium, Determinacy and Statically Determinate Structures

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 13, "strip": true})
```

> [!hero] Chapter 13 · Source Notes
> Notes on S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 38–133.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 13, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 13})
```

> [!toc]- Contents · 7 sections
> [[#2.1 Components of structural systems|2.1]] [[#2.2 Free-body diagrams|2.2]] [[#2.3 Equilibrium|2.3]] [[#2.4 Determinacy|2.4]] [[#2.5–2.6 Simple determinate structures and stability|2.5–2.6 Simple determinate structures …]] [[#2.7 Planar truss analysis|2.7]] [[#2.8 Planar frame analysis|2.8]]

## 2.1 Components of structural systems

> [!sec]- Read 2.1
> A structural system is made of members, connections and supports. (PDF pp. 38–48)
> - **Members**: ties (tension), struts/columns (compression), beams (bending), beam-columns (bending + axial).
> - **Connections**: pinned (transfer force but no moment) or rigid/fixed (transfer force and moment). Real connections lie between these ideals.
> - **Supports** and the reactions they provide in 2D: roller (one force perpendicular to the surface), pin/hinge (two forces), fixed (two forces and a moment). Each reaction removes one degree of freedom.

## 2.2 Free-body diagrams

> [!sec]- Read 2.2
> A free-body diagram (FBD) isolates a structure or part of it and shows every external force, including reactions and internal forces at cuts. (pp. 48–55)
> - Distributed loads are replaced by their resultant: the area under the load diagram, acting through its centroid. A uniform load w over L gives wL at L/2; a triangular load gives wL/2 at L/3 from the large end.

## 2.3 Equilibrium

> [!sec]- Read 2.3
> For a body at rest in a plane, $\sum F_x = 0$, $\sum F_y = 0$, $\sum M = 0$ about any point. (pp. 55–62)
> - Taking moments about a point where unknown forces act removes them from that equation.
> - Three independent equations means at most three unknown reactions can be found from statics for a single rigid body.

## 2.4 Determinacy

> [!sec]- Read 2.4
> - A structure is **statically determinate** if all reactions and internal forces follow from equilibrium alone; **indeterminate** if there are more unknowns than equations. (pp. 62–70)
> - Beams/frames: degree of indeterminacy = r − 3 (plus internal releases/conditions). Trusses: compare m + r with 2j (m members, r reactions, j joints): m + r = 2j determinate, > 2j indeterminate, < 2j unstable.

## 2.5–2.6 Simple determinate structures and stability

> [!sec]- Read 2.5–2.6 Simple determinate structures …
> - Simply supported beams, cantilevers, overhanging beams and three-hinged frames are determinate. (pp. 70–80)
> - Counting is not enough: a structure can have enough reactions but still be **geometrically unstable** if reactions are all parallel or all concurrent, or if internal parts can move as a mechanism.

## 2.7 Planar truss analysis

> [!sec]- Read 2.7
> - **Method of joints**: at each joint, $\sum F_x = 0$ and $\sum F_y = 0$; start at a joint with no more than two unknowns. Assume members in tension; a negative answer means compression. (pp. 80–100)
> - **Method of sections**: cut through no more than three members with unknown forces and use the three equilibrium equations on one side; ideal for finding a few specific members.
> - **Zero-force members**: at an unloaded joint with two non-collinear members, both are zero; at an unloaded joint with three members where two are collinear, the third is zero.
> - Unstable trusses lack triangulation or proper supports.

## 2.8 Planar frame analysis

> [!sec]- Read 2.8
> - Internal forces at any section: axial force N, shear force V and bending moment M. (pp. 100–133)
> - Relationships: $\dfrac{dV}{dx} = -w$ and $\dfrac{dM}{dx} = V$. So the change in shear between two points equals the area under the load diagram, and the change in moment equals the area under the shear diagram; maximum moment occurs where V = 0.
> - Point loads cause jumps in the shear diagram; applied couples cause jumps in the moment diagram.
> - Frames: draw N, V, M diagrams member by member, using joint equilibrium to pass forces between members.

> [!pagefoot]
> [[13 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
