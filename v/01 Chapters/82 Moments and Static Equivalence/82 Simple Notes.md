---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 82
page: "simple"
field: "statics"
tags: ["oc/ch82", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 82"]]})
```

> [!tabs]
> [[82 Source Notes|Source]] **Simple** [[82 Trainers|Trainers]] [[82 Derivations|Derivs]] [[82 Flashcards|Flashcards]] [[82 Practice Questions|Questions]] [[82 Exam Paper|Paper]] [[82 Definitions|Defs]] [[82 Equations|Eqns]] [[81 Simple Notes|◀ 81]] [[83 Simple Notes|83 ▶]]

# 82 · Moments and Static Equivalence (simple)

> [!lede]
> Notes for chapter 82 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 82, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 82, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 82})
```

> [!oneline] In one sentence
> A moment is the turning effect of a force about a point, M = Fd, and any force system can be replaced by one force plus one couple that has the same effect.

## Key points
- **Moment** M = F × d, where d is the perpendicular distance from the point to the line of action. Units: N·m.
- **Varignon's theorem**: the moment of a force equals the sum of the moments of its components. Often easier: M = xF_y − yF_x.
- **Sign convention**: counter-clockwise positive (right-hand rule, +z out of the page).
- **3D moments**: M = r × F, a vector found with the cross product.
- **Couple**: two equal, opposite, parallel forces. Its moment C = Fd is the same about every point (a "free vector").
- **Moving a force**: shifting it sideways needs an added couple equal to its moment about the new point.
- **Equivalent systems**: any set of forces can be replaced by a resultant force plus a couple at a chosen point, and sometimes by a single force at the right place.

## Common mistakes
- Using the distance along the lever rather than the perpendicular distance.
- Mixing up clockwise and counter-clockwise signs.

> [!pagefoot]
> [[82 Source Notes|← Source notes]] [[82 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
