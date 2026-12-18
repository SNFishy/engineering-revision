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

> [!mistake] Common mistakes
> - Duplicate dimensions in two views.
> - Dimensioning to hidden lines.

> [!pagefoot]
> [[74 Source Notes|← Source notes]] [[74 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
