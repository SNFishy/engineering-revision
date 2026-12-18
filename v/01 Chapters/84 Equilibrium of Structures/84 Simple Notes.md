---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 84
page: "simple"
field: "statics"
tags: ["oc/ch84", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 84"]]})
```

> [!tabs]
> [[84 Source Notes|Source]] **Simple** [[84 Trainers|Trainers]] [[84 Derivations|Derivs]] [[84 Flashcards|Flashcards]] [[84 Practice Questions|Questions]] [[84 Exam Paper|Paper]] [[84 Definitions|Defs]] [[84 Equations|Eqns]] [[83 Simple Notes|◀ 83]] [[85 Simple Notes|85 ▶]]

# 84 · Equilibrium of Structures (simple)

> [!lede]
> Notes for chapter 84 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 84, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 84, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 84})
```

> [!oneline] In one sentence
> Trusses are made of two-force members joined by pins, so each member is in pure tension or compression, found with the method of joints or the method of sections; frames and machines contain multi-force members and are taken apart piece by piece.

## Key points
- **Truss assumptions**: straight members, pinned joints, loads only at joints, so every member is a two-force member.
- **Method of joints**: start at a joint with at most two unknowns and use ΣF_x = 0, ΣF_y = 0 at each joint in turn.
- **Method of sections**: cut through up to three members and use the three rigid-body equations on one side. Fastest when you want one or two member forces.
- **Zero-force members**: at an unloaded joint with two non-collinear members, both carry zero. At an unloaded joint with three members where two are collinear, the third carries zero.
- **Sign convention**: assume tension (pulling on the joint). A negative answer means compression.
- **Frames and machines**: contain multi-force members. Draw a free-body diagram for each member, and use Newton's third law at the shared pins.

## Common mistakes
- Treating a multi-force member as a two-force member.
- Losing track of the tension/compression sign.

> [!summary]- Key points from the book
> - Two-force members provide one useful equilibrium equation and can determine one unknown.
> - In two dimensions, rigid bodies result in two scalar force equations and one scalar moment equation. Up to three unknowns can be determined.
> - In three dimensions, rigid bodies produce three scalar force equations and scalar three moment equations. Up to six unknowns can be determined.

> [!pagefoot]
> [[84 Source Notes|← Source notes]] [[84 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
