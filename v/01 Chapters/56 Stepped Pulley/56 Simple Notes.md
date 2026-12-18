---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 56
page: "simple"
field: "cad"
tags: ["oc/ch56", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 56"]]})
```

> [!tabs]
> [[56 Source Notes|Source]] **Simple** [[56 Trainers|Trainers]] [[56 Derivations|Derivs]] [[56 Flashcards|Flashcards]] [[56 Practice Questions|Questions]] [[56 Exam Paper|Paper]] [[56 Definitions|Defs]] [[56 Equations|Eqns]] [[55 Simple Notes|◀ 55]] [[57 Simple Notes|57 ▶]]

# 56 · Stepped Pulley (simple)

> [!lede]
> Notes for chapter 56 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 56, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 56, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 56})
```

> [!oneline] In one sentence
> A step pulley is revolved from a cross-section with diametric dimensions, grooved with revolved cuts, and given a part-level appearance; its diameters set the speed ratios.

## Cross-section modelling
- Centerlines, diametric dimensions, symmetric relations → [[56 Definitions#Revolve Boss/Base|Revolve]].
- [[56 Definitions#Revolve-Cut|Revolve-Cut]] for stepped belt grooves.

## Appearance
- [[56 Definitions#Appearance Manager|Appearance Manager]] (DisplayManager): drag appearances onto a face, feature, body or the whole part. The most specific wins: face overrides feature, which overrides body, which overrides part.

## Engineering context
- [[56 Definitions#Step pulley|Step pulleys]] (drill presses, lathes) give discrete speeds: $N_2 = N_1\,D_1/D_2$.

> [!mistake] Common mistakes
> - Confusing appearance (looks) with material (mass properties).
> - Unequal step spacing when symmetry was intended.

> [!pagefoot]
> [[56 Source Notes|← Source notes]] [[56 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
