---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 45
page: "simple"
field: "robo"
tags: ["oc/ch45", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 45"]]})
```

> [!tabs]
> [[45 Source Notes|Source]] **Simple** [[45 Trainers|Trainers]] [[45 Derivations|Derivs]] [[45 Flashcards|Flashcards]] [[45 Practice Questions|Questions]] [[45 Exam Paper|Paper]] [[45 Definitions|Defs]] [[45 Equations|Eqns]] [[44 Simple Notes|◀ 44]] [[46 Simple Notes|46 ▶]]

# 45 · Trajectory Generation (simple)

> [!lede]
> Notes for chapter 45 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 45, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 45, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 45})
```

> [!oneline] In one sentence
> A trajectory = path θ(s) × time scaling s(t); cubic, quintic and trapezoidal profiles go rest-to-rest, and time-optimal scaling is bang-bang within torque limits.

## Definitions (9.1)
- [[45 Definitions#Path|Path]] θ(s) (geometry) + [[45 Definitions#Time scaling|time scaling]] s(t) (timing).

## Point-to-point (9.2)
- Cubic: $s = 3(t/T)^2 - 2(t/T)^3$, peak $\dot s = 1.5/T$.
- Quintic: zero velocity and acceleration at ends (smooth).
- [[45 Definitions#Trapezoidal profile|Trapezoid]]: accelerate–coast–decelerate; $T = (a + v^2)/(va)$.

## Via points (9.3)
- Piecewise cubics matching position and velocity at each via point.

## Time-optimal (9.4)
- [[45 Definitions#Bang-bang|Bang-bang]] in the (s, ṡ) phase plane.

## Paths and trajectories
A **path** is a geometric route from start to goal, a curve in configuration space with no timing. A **trajectory** adds timing: it says where the robot should be at each instant. Separating the two is convenient: first choose the shape of the path, then choose a **time scaling** that says how fast to move along it.

## Straight-line paths
A path can be a straight line in joint space (each joint moves from its start to end value) or in task space (the tool moves in a straight line). Joint-space lines are simple and always valid within joint limits, but the tool follows a curve. Task-space lines are what welding or painting need, but the joints may pass near singularities on the way.

## Time scaling
A time scaling s(t) goes from 0 at the start to 1 at the end. Simple choices are:
- **Cubic polynomials**, which start and finish at rest (zero velocity) but have jumps in acceleration.
- **Quintic polynomials**, which also start and finish with zero acceleration, giving smoother motion and less vibration.
- **Trapezoidal velocity profiles**, which accelerate at a constant rate, cruise at constant speed, then decelerate. They are simple and widely used in industrial machines. **S-curve** profiles smooth the corners of the trapezoid to limit jerk.

*Worked example.* With a trapezoidal profile, a joint must move 90° with a maximum speed of 45°/s and acceleration of 90°/s². It takes 0.5 s to reach full speed, covering 11.25°; the same applies to decelerating. The remaining 67.5° at 45°/s takes 1.5 s, so the total move takes 2.5 s.

## Via points
For more complex motions, the trajectory must pass through **via points**. Polynomials or splines are fitted between them so position and velocity (and sometimes acceleration) are continuous where segments meet, so the robot does not jerk at each point.

## Time-optimal trajectories
For high-speed robots, the goal may be to follow a given path in the shortest possible time without exceeding the motors' torque limits. Using the robot's dynamics, the allowed acceleration at each point on the path can be calculated, and the fastest time scaling follows the limits exactly: accelerate as hard as possible, then switch to braking as hard as possible at the right moment.

> [!mistake] Common mistakes
> - Confusing path (geometry) with trajectory (geometry + timing).
> - A joint-space straight line is not a task-space straight line.

> [!pagefoot]
> [[45 Source Notes|← Source notes]] [[45 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
