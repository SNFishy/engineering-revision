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

> [!mistake] Common mistakes
> - Confusing path (geometry) with trajectory (geometry + timing).
> - A joint-space straight line is not a task-space straight line.

> [!pagefoot]
> [[45 Source Notes|← Source notes]] [[45 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
