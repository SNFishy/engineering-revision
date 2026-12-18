---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 73
page: "simple"
field: "cad"
tags: ["oc/ch73", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 73"]]})
```

> [!tabs]
> [[73 Source Notes|Source]] **Simple** [[73 Trainers|Trainers]] [[73 Derivations|Derivs]] [[73 Flashcards|Flashcards]] [[73 Practice Questions|Questions]] [[73 Exam Paper|Paper]] [[73 Definitions|Defs]] [[73 Equations|Eqns]] [[72 Simple Notes|◀ 72]] [[74 Simple Notes|74 ▶]]

# 73 · Assembly Drawing and BOM (simple)

> [!lede]
> Notes for chapter 73 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 73, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 73, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 73})
```

> [!oneline] In one sentence
> An assembly drawing shows views of the assembly, balloons numbering each component, and a bill of materials table linked to part properties, finished with a title block and exported to PDF.

## Prepare
- Open assembly with references; set materials and custom properties at part level so they flow into the BOM.

## Drawing
- New drawing from template/sheet size; insert model views (isometric, shaded), set scale.

## Balloons and BOM
- [[73 Definitions#Balloon|Auto Balloon]] labels each component; numbers match the [[73 Definitions#Bill of Materials|BOM]] item numbers.
- BOM columns: item no., part number, description, material, quantity; add columns from custom properties.

## Finish
- [[73 Definitions#Title block|Title block]]: drawing number, title, scale, author, date; notes; save .SLDDRW and export PDF.

> [!mistake] Common mistakes
> - BOM material blank because material wasn't linked as a custom property.
> - Balloons overlapping or pointing to wrong parts.

> [!pagefoot]
> [[73 Source Notes|← Source notes]] [[73 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
