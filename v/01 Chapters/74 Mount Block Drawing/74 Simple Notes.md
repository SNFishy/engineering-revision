---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 74
page: "simple"
field: "cad"
tags: ["oc/ch74", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 74"]]})
```

> [!tabs]
> [[74 Source Notes|Source]] **Simple** [[74 Trainers|Trainers]] [[74 Derivations|Derivs]] [[74 Flashcards|Flashcards]] [[74 Practice Questions|Questions]] [[74 Exam Paper|Paper]] [[74 Definitions|Defs]] [[74 Equations|Eqns]] [[73 Simple Notes|◀ 73]] [[75 Simple Notes|75 ▶]]

# 74 · Mount Block Drawing (simple)

> [!lede]
> Notes for chapter 74 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 74, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 74, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 74})
```

> [!oneline] In one sentence
> A part drawing places orthographic Front, Top and Right views plus an isometric, adds centrelines and centre marks, imports model dimensions cleanly, and fills the title block before PDF export.

## Views
- Standard sheet and template; insert model views; [[74 Definitions#Orthographic projection|orthographic]] Front/Top/Right aligned by projection (third-angle in ANSI); [[74 Definitions#Isometric view|isometric]] for clarity.
- Set scale and display style (hidden lines visible/removed, shaded).

## Annotations
- Automatic [[74 Definitions#Centerline|centrelines]] and [[74 Definitions#Center mark|centre marks]] on holes.
- Model Items: import dimensions from the 3D model; remove duplicates; move dimensions to the clearest view.

## Sheet format
- Edit title block, notes, fonts (ALL CAPS); export PDF.

## The purpose of a part drawing
A detail drawing communicates everything needed to make and inspect one part: its shape, every dimension, tolerances, material and finish. Even with 3D models, drawings remain the legal and contractual description of a part in many industries. A good drawing is complete, unambiguous and uncluttered.

## Choosing views
Start with the view that shows the part's most characteristic shape as the front view, then add only the views needed to show every feature clearly: usually top and right side. **Section views** cut through the part to show internal features clearly, **detail views** enlarge small areas, and **auxiliary views** show true shapes of angled faces.

## Dimensioning well
Good dimensioning follows rules:
- dimension each feature once, in the view where it is clearest,
- avoid dimensioning to hidden lines,
- place dimensions outside the part where possible, with smaller dimensions closer to the part,
- dimension from functional **datums** (the faces that locate the part in use), so the critical relationships are controlled directly,
- don't over-dimension: a chain of dimensions plus an overall dimension over-defines the part and confuses the machinist.
**Model Items** can import dimensions from the part's sketches, but they usually need rearranging to follow these rules.

## Tolerances
No part can be made exactly to size. **Tolerances** state how much variation is acceptable, either as general tolerances in the title block or specific tolerances on critical dimensions (for example a bearing bore of 22.000 +0.021/−0). **Geometric dimensioning and tolerancing (GD&T)** controls form and position, such as flatness, perpendicularity and true position of holes, relative to datums.

## Finishing touches
Add centre marks and centrelines on holes, hole callouts (which Hole Wizard holes create automatically), surface finish symbols where needed, material and finish in the title block, and a revision block. Then check the drawing as if you were the machinist: could you make the part from this alone?

> [!mistake] Common mistakes
> - Duplicate dimensions in two views.
> - Dimensioning to hidden lines.

> [!pagefoot]
> [[74 Source Notes|← Source notes]] [[74 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
