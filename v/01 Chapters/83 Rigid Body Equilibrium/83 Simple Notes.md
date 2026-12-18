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

## Rigid body equilibrium
A rigid body is in equilibrium only when both the resultant force and the resultant moment are zero. In 2D that gives three equations: ΣF_x = 0, ΣF_y = 0 and ΣM = 0 about any point. This means up to three unknowns can be found from one free-body diagram.

## Supports and reactions
Correctly modelling supports is half the battle. Each support provides reactions in the directions it stops motion:
- A **roller** or smooth surface: one force, perpendicular to the surface.
- A **pin** or hinge: two force components (or one force at an unknown angle).
- A **fixed support** (built-in): two force components and a moment.
- A **cable** or link: one force along it, always tension for a cable.
In 3D, supports can provide up to three forces and three moments.

## Choosing the moment point
A smart choice of the point for the moment equation can eliminate unknowns. Taking moments about a point where two unknown forces act leaves only one unknown in that equation, so it can be solved directly. This is why we usually take moments about a pin support first.

*Worked example.* A 4 m beam is pinned at A and on a roller at B, with a 10 kN load 1 m from A. Moments about A: B_y × 4 − 10 × 1 = 0, so B_y = 2.5 kN. Vertical forces: A_y = 10 − 2.5 = 7.5 kN. Horizontal: A_x = 0.

## Two-force and three-force members
A body with forces at only two points is a **two-force member**; for equilibrium, the two forces must be equal, opposite and along the line joining the points. Recognising these (like straight links pinned at both ends) simplifies problems a lot. In a **three-force member**, the three forces must either be parallel or meet at a single point.

## Statically indeterminate and improper supports
If a body has more unknown reactions than equilibrium equations, it is **statically indeterminate**, and deformation must be considered to solve it. If the supports are arranged badly, for example all reactions parallel, the body can move even with enough supports; it is **improperly constrained**. Good designs have just the right supports or deliberate, well-understood redundancy.

> [!pagefoot]
> [[83 Source Notes|← Source notes]] [[83 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
