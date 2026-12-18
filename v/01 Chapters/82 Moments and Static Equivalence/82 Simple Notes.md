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

## What a moment is
A **moment** is the turning effect of a force about a point or axis. Its size is force times the perpendicular distance from the point to the force's line of action: M = F × d. The perpendicular distance is called the **moment arm**. Moments are measured in N·m. A spanner turns a nut more easily when you hold it further from the nut because the moment arm is longer.

## Signs and direction
In 2D, moments are either clockwise or anticlockwise; you choose one direction as positive and stick with it. In 3D, the moment is a vector found by the cross product M = r × F, where r goes from the point to anywhere on the force's line of action. Its direction is along the axis of rotation, given by the right-hand rule.

## Varignon's theorem
The moment of a force equals the sum of the moments of its components. This is often the easiest way to find moments: split an angled force into x and y components, and find each component's moment using the simple perpendicular distances.

*Worked example.* A 200 N force acts at point (3, 2) m, at 60° above the x-axis. Its components are F_x = 100 N and F_y = 173.2 N. The moment about the origin is (3 × 173.2) − (2 × 100) = 319.6 N·m anticlockwise.

## Couples
A **couple** is two equal, opposite, parallel forces separated by a distance. Their resultant force is zero, but they produce a pure turning effect equal to force times separation. A couple's moment is the same about every point, so it is called a **free vector**. Turning a steering wheel with both hands applies a couple.

## Equivalent systems
Any system of forces on a rigid body can be replaced by a single force at a chosen point plus a couple; this is a **force–couple system**. Moving a force to a new point is allowed as long as you add a couple equal to the force's moment about the new point. Two systems are **statically equivalent** if they have the same resultant force and the same resultant moment about any point. This is how complex loadings, such as a distributed load, can be replaced by a single resultant for analysis.

## Distributed loads
A distributed load, such as the weight of a floor on a beam, can be replaced by one resultant force equal to the area under the load diagram, acting through the area's centroid. A uniform load w over length L becomes wL at the middle; a triangular load becomes half the base times height, acting one third of the way from the high end.

> [!pagefoot]
> [[82 Source Notes|← Source notes]] [[82 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
