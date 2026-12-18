---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 68
page: "simple"
field: "cad"
tags: ["oc/ch68", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 68"]]})
```

> [!tabs]
> [[68 Source Notes|Source]] **Simple** [[68 Trainers|Trainers]] [[68 Derivations|Derivs]] [[68 Flashcards|Flashcards]] [[68 Practice Questions|Questions]] [[68 Exam Paper|Paper]] [[68 Definitions|Defs]] [[68 Equations|Eqns]] [[67 Simple Notes|◀ 67]] [[69 Simple Notes|69 ▶]]

# 68 · Roller Support Assembly (simple)

> [!lede]
> Notes for chapter 68 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 68, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 68, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 68})
```

> [!oneline] In one sentence
> An assembly fixes a base part and positions the rest with mates (concentric, coincident, plane-to-plane), then adds materials, appearances and an exploded view.

## Set-up
- New assembly (Advanced mode); insert base component and fix it at origin; keep all files in one folder.

## Mates
- [[68 Definitions#Concentric mate|Concentric]] aligns cylinders; [[68 Definitions#Coincident mate|Coincident]] places faces/planes together; plane-to-plane for alignment. Each mate removes [[68 Definitions#Degrees of freedom|degrees of freedom]].
- Hide/show parts to pick faces.

## Materials and appearance
- Edit Material at part level (affects mass properties); Edit Appearance for colour (visual only).

## Exploded view
- [[68 Definitions#Exploded view|Exploded view]]: move components along axes by set distances in steps; collapse/explode; used in manuals and drawings.

## What an assembly is
An **assembly** brings together several parts and places them relative to each other with **mates**. Assemblies show how a product fits together, check for interference, simulate motion and are the basis for assembly drawings and bills of materials. The parts stay as separate files linked into the assembly.

## Fixed and floating components
The first component inserted is usually **fixed** in place, aligned with the assembly origin. Other components start **floating** with six degrees of freedom (three translations and three rotations). Each mate removes some of these freedoms. A component's freedom determines whether it can still move, which is exactly what you want for parts that should turn or slide.

## Standard mates
- **Coincident**: two faces, edges or points lie on the same plane, line or point.
- **Concentric**: two cylindrical faces share an axis, as for a shaft in a hole.
- **Parallel**, **perpendicular**, **tangent**, **distance** and **angle** mates set other relationships.
A roller on a shaft, for example, needs a concentric mate (shaft and roller share an axis) and something to stop it sliding along (a coincident or distance mate), leaving it free to rotate, which is correct for a roller.

## Testing with drag
After mating, **drag** components to see how they move. If something moves that shouldn't, a mate is missing; if something won't move that should, a mate is over-constraining it. This simple test catches most assembly mistakes.

## Interference detection
The **Interference Detection** tool finds places where parts overlap, which would be impossible in reality. Some overlaps are intentional (press fits, threads modelled cosmetically), but unexpected ones show design errors before parts are made.

## Subassemblies
Larger products are organised into **subassemblies**, groups of parts that are built and handled together, such as a wheel assembly. This mirrors how the product is manufactured and keeps the top-level assembly manageable.

> [!mistake] Common mistakes
> - Not fixing the base part (whole assembly floats).
> - Over-mating (conflicting mates).

> [!pagefoot]
> [[68 Source Notes|← Source notes]] [[68 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
