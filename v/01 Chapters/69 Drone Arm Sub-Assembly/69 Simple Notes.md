---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 69
page: "simple"
field: "cad"
tags: ["oc/ch69", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 69"]]})
```

> [!tabs]
> [[69 Source Notes|Source]] **Simple** [[69 Trainers|Trainers]] [[69 Derivations|Derivs]] [[69 Flashcards|Flashcards]] [[69 Practice Questions|Questions]] [[69 Exam Paper|Paper]] [[69 Definitions|Defs]] [[69 Equations|Eqns]] [[68 Simple Notes|◀ 68]] [[70 Simple Notes|70 ▶]]

# 69 · Drone Arm Sub-Assembly (simple)

> [!lede]
> Notes for chapter 69 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 69, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 69, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 69})
```

> [!oneline] In one sentence
> A drone arm sub-assembly is built from a fixed base part using concentric and coincident mates, tested by dragging, and sped up with Copy with Mates for repeated hardware.

## Foundation
- New assembly, insert base part, fix at origin (aligned planes). Save files in an organised folder (extract downloaded zips first).

## Mates
- Concentric (hole axes), Coincident (stacked faces). Each mate removes DOF; drag parts to test.

## Reuse
- [[69 Definitions#Copy with Mates|Copy with Mates]]: duplicate a part and its mates by picking new references — fast for screws, spacers.

## Status
- Component prefixes: (f) fixed, (−) under defined, (+) over defined; no prefix = fully defined.

> [!mistake] Common mistakes
> - Working inside a zip (SOLIDWORKS cannot open references).
> - Over-constraining hardware.

> [!pagefoot]
> [[69 Source Notes|← Source notes]] [[69 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
