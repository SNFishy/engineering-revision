---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 65
page: "simple"
field: "cad"
tags: ["oc/ch65", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 65"]]})
```

> [!tabs]
> [[65 Source Notes|Source]] **Simple** [[65 Trainers|Trainers]] [[65 Derivations|Derivs]] [[65 Flashcards|Flashcards]] [[65 Practice Questions|Questions]] [[65 Exam Paper|Paper]] [[65 Definitions|Defs]] [[65 Equations|Eqns]] [[64 Simple Notes|◀ 64]] [[66 Simple Notes|66 ▶]]

# 65 · Loft with 3D Guide Curve (simple)

> [!lede]
> Notes for chapter 65 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 65, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 65, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 65})
```

> [!oneline] In one sentence
> A loft blends several cross-section profiles (rectangle, circle, ellipse) on separate planes into one solid, with a 3D guide curve controlling the transition.

## Guide curve
- 3D sketch across multiple planes; dimension fully; Sketch Fillet at corners.

## Planes and profiles
- Planes from point + edge; several offset planes along the path. Profiles (rectangle, circle, ellipse) on each; [[65 Definitions#Pierce relation|Pierce]] profile points to the [[65 Definitions#Guide curve|guide curve]].

## Loft
- [[65 Definitions#Lofted Boss/Base|Lofted Boss/Base]]: select profiles in order, add guide curves or a centerline; watch connectors to avoid twisting.

> [!mistake] Common mistakes
> - Selecting profiles out of order (twisted loft).
> - Profiles with unintended relations to each other.

> [!pagefoot]
> [[65 Source Notes|← Source notes]] [[65 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
