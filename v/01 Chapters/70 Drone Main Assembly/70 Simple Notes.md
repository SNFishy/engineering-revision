---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 70
page: "simple"
field: "cad"
tags: ["oc/ch70", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 70"]]})
```

> [!tabs]
> [[70 Source Notes|Source]] **Simple** [[70 Trainers|Trainers]] [[70 Derivations|Derivs]] [[70 Flashcards|Flashcards]] [[70 Practice Questions|Questions]] [[70 Exam Paper|Paper]] [[70 Definitions|Defs]] [[70 Equations|Eqns]] [[69 Simple Notes|◀ 69]] [[71 Simple Notes|71 ▶]]

# 70 · Drone Main Assembly (simple)

> [!lede]
> Notes for chapter 70 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 70, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 70, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 70})
```

> [!oneline] In one sentence
> The drone main assembly inserts sub-assemblies around a fixed frame, uses concentric, coincident, cylindrical and distance mates, and is checked by motion and interference detection.

## Hierarchy
- Insert sub-assemblies (arms) into the main assembly; keep part/assembly references in one folder; parent–child structure.

## Mates
- Concentric, Coincident, [[70 Definitions#Cylindrical mate|Cylindrical]] (allows rotation and slide), [[70 Definitions#Distance mate|Distance]] (spacing), Mate Alignment flip.
- Copy with Mates for fasteners and spacers; Move with Triad to reposition.

## Checks
- [[70 Definitions#Interference Detection|Interference Detection]] (Evaluate tab) lists overlapping volumes — fix before manufacture.

> [!mistake] Common mistakes
> - Ignoring interference results.
> - Moving files after assembly (broken references).

> [!pagefoot]
> [[70 Source Notes|← Source notes]] [[70 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
