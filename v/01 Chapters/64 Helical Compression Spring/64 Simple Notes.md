---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 64
page: "simple"
field: "cad"
tags: ["oc/ch64", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 64"]]})
```

> [!tabs]
> [[64 Source Notes|Source]] **Simple** [[64 Trainers|Trainers]] [[64 Derivations|Derivs]] [[64 Flashcards|Flashcards]] [[64 Practice Questions|Questions]] [[64 Exam Paper|Paper]] [[64 Definitions|Defs]] [[64 Equations|Eqns]] [[63 Simple Notes|◀ 63]] [[65 Simple Notes|65 ▶]]

# 64 · Helical Compression Spring (simple)

> [!lede]
> Notes for chapter 64 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 64, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 64, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 64})
```

> [!oneline] In one sentence
> A compression spring is a circular wire profile swept along a (variable-pitch) helix, with ground-style ends added by partial revolves.

## Helix
- Insert → Curve → [[64 Definitions#Helix|Helix/Spiral]] from a circle (coil diameter). Define by Height and Pitch, [[64 Definitions#Variable pitch|variable pitch]] for closed ends; set direction and start angle.

## Sweep
- Profile circle (wire Ø) on a plane at the helix start; [[64 Definitions#Pierce relation|Pierce]] to the helix → Swept Boss/Base (Follow Path).

## Ends
- Reference axis from intersecting planes; partial revolves (e.g. 225°) to form end coils.

## Spring parameters
- Mean coil diameter D, wire diameter d, pitch p, free length, number of active coils n. Spring index C = D/d. Stiffness $k = \frac{Gd^4}{8D^3n}$.

> [!mistake] Common mistakes
> - Pitch smaller than wire diameter (coils intersect).
> - Profile not pierced to the helix start.

> [!pagefoot]
> [[64 Source Notes|← Source notes]] [[64 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
