---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 71
page: "simple"
field: "cad"
tags: ["oc/ch71", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 71"]]})
```

> [!tabs]
> [[71 Source Notes|Source]] **Simple** [[71 Trainers|Trainers]] [[71 Derivations|Derivs]] [[71 Flashcards|Flashcards]] [[71 Practice Questions|Questions]] [[71 Exam Paper|Paper]] [[71 Definitions|Defs]] [[71 Equations|Eqns]] [[70 Simple Notes|◀ 70]] [[72 Simple Notes|72 ▶]]

# 71 · Using SOLIDWORKS Toolbox and McMaster (simple)

> [!lede]
> Notes for chapter 71 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 71, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 71, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 71})
```

> [!oneline] In one sentence
> Standard hardware is not modelled by hand: insert sized fasteners from the SOLIDWORKS Toolbox (with auto-placement) or download models from supplier repositories such as McMaster-Carr.

## Toolbox
- Design Library → Toolbox → standard (ANSI Inch/Metric) → category (bolts and screws, nuts, washers, bearings). Drag into assembly; configure size, length, thread display.
- [[71 Definitions#Smart Fasteners|Auto-placement]]: drop on a hole edge and it snaps with mates.

## Supplier models
- Find part by thread size, length, material → download CAD (SLDPRT/STEP) → insert and mate.

## Why
- Speed, standard compliance, accurate BOM.

> [!mistake] Common mistakes
> - Choosing a screw length that bottoms out in a tapped hole.
> - Downloading in a format without mates/geometry needed.

> [!pagefoot]
> [[71 Source Notes|← Source notes]] [[71 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
