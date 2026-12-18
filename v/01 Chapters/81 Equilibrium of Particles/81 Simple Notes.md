---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 81
page: "simple"
field: "statics"
tags: ["oc/ch81", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 81"]]})
```

> [!tabs]
> [[81 Source Notes|Source]] **Simple** [[81 Trainers|Trainers]] [[81 Derivations|Derivs]] [[81 Flashcards|Flashcards]] [[81 Practice Questions|Questions]] [[81 Exam Paper|Paper]] [[81 Definitions|Defs]] [[81 Equations|Eqns]] [[80 Simple Notes|◀ 80]] [[82 Simple Notes|82 ▶]]

# 81 · Equilibrium of Particles (simple)

> [!lede]
> Notes for chapter 81 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 81, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 81, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 81})
```

> [!oneline] In one sentence
> A particle is in equilibrium when the forces on it add to zero, which gives two equations in 2D and three in 3D, enough to find that many unknown forces.

## Key points
- A **particle** is any body whose forces all meet at one point (concurrent), so moments don't matter.
- **2D**: ΣF_x = 0 and ΣF_y = 0, two unknowns at most.
- **3D**: ΣF_x = ΣF_y = ΣF_z = 0, three unknowns at most.
- **Cables and ropes** pull along their length. An ideal pulley keeps the tension the same on both sides.
- **Springs**: F = kΔx, where Δx is the stretch from the unstretched length.
- **Lami's theorem** (three forces): each force divided by the sine of the angle between the other two is the same.
- **Force triangle**: three forces in equilibrium form a closed triangle when drawn tip-to-tail.

## Common mistakes
- Assuming a cable can push.
- Using the spring's total length instead of its stretch.

## Equilibrium of a particle
A particle is in equilibrium when the vector sum of all forces on it is zero. In 2D, this gives two equations: ΣF_x = 0 and ΣF_y = 0. In 3D, a third: ΣF_z = 0. Since a particle has no size, moments do not appear. So in 2D you can solve for at most two unknowns, and in 3D for three.

## Free-body diagrams for particles
Draw the particle as a point and show every force acting on it: weights, cable tensions, contact forces and applied loads. **Cables** and ropes can only pull, so their forces point away from the particle along the cable. **Smooth surfaces** push perpendicular to the surface. **Springs** pull or push with a force equal to stiffness times stretch, F = kΔx.

## Worked example
A 50 kg lamp hangs from two cables, one at 30° and one at 45° above the horizontal. The weight is 50 × 9.81 = 490.5 N. Horizontal equilibrium: T₁ cos 30° = T₂ cos 45°. Vertical equilibrium: T₁ sin 30° + T₂ sin 45° = 490.5. Solving gives T₁ ≈ 359 N and T₂ ≈ 440 N. The cable at the steeper angle carries more of the load.

## Choosing axes
Axes don't have to be horizontal and vertical. On an inclined plane, aligning x with the slope often means each equation contains only one unknown, which makes solving much easier. Any pair of perpendicular axes is valid.

## The force triangle
When exactly three forces act on a particle in equilibrium, they form a closed triangle when drawn tip to tail. The **sine rule** (Lami's theorem) can then solve the problem quickly: each force is proportional to the sine of the angle between the other two.

## Pulleys
An ideal frictionless pulley changes the direction of a rope but not its tension: the tension is the same on both sides. That is why a load supported by several rope segments through pulleys needs less pulling force, with the force shared between the segments.

> [!pagefoot]
> [[81 Source Notes|← Source notes]] [[81 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
