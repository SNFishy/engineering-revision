---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 83
page: "simple"
field: "statics"
tags: ["oc/ch83", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 83"]]})
```

> [!tabs]
> [[83 Source Notes|Source]] **Simple** [[83 Trainers|Trainers]] [[83 Derivations|Derivs]] [[83 Flashcards|Flashcards]] [[83 Practice Questions|Questions]] [[83 Exam Paper|Paper]] [[83 Definitions|Defs]] [[83 Equations|Eqns]] [[82 Simple Notes|◀ 82]] [[84 Simple Notes|84 ▶]]

# 83 · Rigid Body Equilibrium (simple)

> [!lede]
> Notes for chapter 83 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 83, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 83, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 83})
```

> [!oneline] In one sentence
> A rigid body is in equilibrium when ΣF = 0 and ΣM = 0, so after drawing the free-body diagram with the correct support reactions you can solve for up to three unknowns in 2D (six in 3D).

## Key points
- **2D equilibrium**: ΣF_x = 0, ΣF_y = 0, ΣM = 0.
- **Supports**: a roller gives 1 reaction (normal to the surface), a pin gives 2 (x and y), and a fixed support gives 3 (x, y and a moment).
- **Take moments about a point** where unknowns meet to remove them from the equation.
- **Two-force members** carry force along the line joining their two pins. **Three-force members**: the three forces are concurrent or parallel.
- **Determinacy**: more unknowns than equations means statically indeterminate. Too few or badly arranged supports means improperly constrained, which gives a mechanism.
- **3D**: six equations; ball-and-socket, hinges and bearings each give their own sets of reactions.

## Common mistakes
- Giving a roller a horizontal reaction.
- Forgetting the moment reaction at a fixed support.

> [!pagefoot]
> [[83 Source Notes|← Source notes]] [[83 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
