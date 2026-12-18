---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 58
page: "simple"
field: "cad"
tags: ["oc/ch58", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 58"]]})
```

> [!tabs]
> [[58 Source Notes|Source]] **Simple** [[58 Trainers|Trainers]] [[58 Derivations|Derivs]] [[58 Flashcards|Flashcards]] [[58 Practice Questions|Questions]] [[58 Exam Paper|Paper]] [[58 Definitions|Defs]] [[58 Equations|Eqns]] [[57 Simple Notes|◀ 57]] [[59 Simple Notes|59 ▶]]

# 58 · Reinforced Mounting Bracket (simple)

> [!lede]
> Notes for chapter 58 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 58, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 58, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 58})
```

> [!oneline] In one sentence
> A reinforced bracket uses Mirror, Convert and Trim Entities for symmetric sketches, Linear Pattern for repeated features, and the Hole Wizard for standard threaded and counterbored holes.

## Sketch tools
- [[58 Definitions#Mirror Entities|Mirror Entities]] about a centerline. [[58 Definitions#Convert Entities|Convert Entities]] projects edges into the sketch. Trim Entities cleans up.

## Features
- Extrude with suitable end conditions; [[58 Definitions#Linear Pattern|Linear Pattern]] copies features along a direction (watch parent–child links).

## Hole Wizard
- [[58 Definitions#Hole Wizard|Hole Wizard]]: standard (ANSI Inch), type (tapped, counterbore, countersink), size, end condition; Positions tab places centres.

> [!mistake] Common mistakes
> - Using simple cuts where a tapped hole is required (no thread data in drawings).
> - Patterning a feature whose reference later gets deleted.

> [!pagefoot]
> [[58 Source Notes|← Source notes]] [[58 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
