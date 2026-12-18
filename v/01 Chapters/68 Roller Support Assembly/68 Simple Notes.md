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

> [!mistake] Common mistakes
> - Not fixing the base part (whole assembly floats).
> - Over-mating (conflicting mates).

> [!pagefoot]
> [[68 Source Notes|← Source notes]] [[68 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
