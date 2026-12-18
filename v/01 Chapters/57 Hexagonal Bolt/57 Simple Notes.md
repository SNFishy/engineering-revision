---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 57
page: "simple"
field: "cad"
tags: ["oc/ch57", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 57"]]})
```

> [!tabs]
> [[57 Source Notes|Source]] **Simple** [[57 Trainers|Trainers]] [[57 Derivations|Derivs]] [[57 Flashcards|Flashcards]] [[57 Practice Questions|Questions]] [[57 Exam Paper|Paper]] [[57 Definitions|Defs]] [[57 Equations|Eqns]] [[56 Simple Notes|◀ 56]] [[58 Simple Notes|58 ▶]]

# 57 · Hexagonal Bolt (simple)

> [!lede]
> Notes for chapter 57 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 57, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 57, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 57})
```

> [!oneline] In one sentence
> A hex bolt is a polygon-sketched, extruded head plus a cylindrical shank, with a revolved cut chamfering the head corners like a real fastener.

## Workflow
- Sketch on the right plane; centerlines anchored to origin.
- [[57 Definitions#Polygon tool|Polygon tool]]: 6 sides, inscribed/circumscribed circle, across-flats dimension → extrude head.
- Circle on head face → extrude shank.
- [[57 Definitions#Revolved Cut|Revolved Cut]] triangle about axis → 30° chamfer on head corners.
- Optional [[57 Definitions#Cosmetic thread|cosmetic thread]].

## Context
- Bolts are specified by nominal diameter, thread pitch, length; head size across flats.

> [!mistake] Common mistakes
> - Dimensioning across corners when the standard specifies across flats.
> - Polygon not fully defined (needs a horizontal/vertical relation on one side).

> [!pagefoot]
> [[57 Source Notes|← Source notes]] [[57 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
