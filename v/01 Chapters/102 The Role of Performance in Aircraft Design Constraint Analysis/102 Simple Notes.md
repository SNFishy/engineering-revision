---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 102
page: "simple"
field: "aero"
tags: ["oc/ch102", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 102"]]})
```

> [!tabs]
> [[102 Source Notes|Source]] **Simple** [[102 Trainers|Trainers]] [[102 Derivations|Derivs]] [[102 Flashcards|Flashcards]] [[102 Practice Questions|Questions]] [[102 Exam Paper|Paper]] [[102 Definitions|Defs]] [[102 Equations|Eqns]] [[101 Simple Notes|◀ 101]] [[103 Simple Notes|103 ▶]]

# 102 · The Role of Performance in Aircraft Design: Constraint Analysis (simple)

> [!lede]
> Notes for chapter 102 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 102, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 102, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 102})
```

> [!oneline] In one sentence
> Constraint analysis turns each performance requirement (stall speed, takeoff, climb, turn, cruise, ceiling) into a boundary on a plot of thrust-to-weight against wing loading, and the designer picks a point in the allowed region.

## Key points
- **Design variables**: wing loading W/S and thrust-to-weight T/W (or power loading for propeller aircraft).
- **Stall/landing** requirements cap W/S (a vertical line).
- **Takeoff, climb, turn, cruise speed and ceiling** each set a minimum T/W as a curve of W/S.
- The **feasible region** lies above all the T/W curves and left of the W/S limit.
- The usual best choice is the **lowest T/W** in that region (smallest engine), often at the corner where two constraints cross.
- Results feed the next sizing steps: wing area S = W/(W/S) and thrust T = W × (T/W).

> [!pagefoot]
> [[102 Source Notes|← Source notes]] [[102 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
