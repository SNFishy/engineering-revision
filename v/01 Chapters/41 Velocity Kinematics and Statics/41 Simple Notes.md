---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 41
page: "simple"
field: "robo"
tags: ["oc/ch41", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 41"]]})
```

> [!tabs]
> [[41 Source Notes|Source]] **Simple** [[41 Trainers|Trainers]] [[41 Derivations|Derivs]] [[41 Flashcards|Flashcards]] [[41 Practice Questions|Questions]] [[41 Exam Paper|Paper]] [[41 Definitions|Defs]] [[41 Equations|Eqns]] [[40 Simple Notes|◀ 40]] [[42 Simple Notes|42 ▶]]

# 41 · Velocity Kinematics and Statics (simple)

> [!lede]
> Notes for chapter 41 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 41, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 41, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 41})
```

> [!oneline] In one sentence
> The Jacobian turns joint speeds into end-effector velocity (V = Jθ̇) and its transpose turns end-effector forces into joint torques (τ = JᵀF); it loses rank at singularities.

## Jacobian (5.1)
- $\mathcal V = J\dot\theta$; columns are current joint screw axes.
- 2R: $J = \begin{bmatrix}-L_1s_1-L_2s_{12} & -L_2s_{12}\\ L_1c_1+L_2c_{12} & L_2c_{12}\end{bmatrix}$.

## Statics (5.2)
- [[41 Definitions#Statics relation|τ = JᵀF]].

## Singularities (5.3)
- [[41 Definitions#Kinematic singularity|Singularity]]: rank J drops. 2R: det J = L₁L₂ sin θ₂ = 0 at θ₂ = 0, π.

## Manipulability (5.4)
- [[41 Definitions#Manipulability ellipsoid|Ellipsoid]] from $JJ^T$; isotropic = circle. Force ellipsoid is the inverse shape.

> [!mistake] Common mistakes
> - Using J instead of Jᵀ for statics.
> - Thinking singularities only happen at workspace boundaries (wrist singularities occur inside).

> [!pagefoot]
> [[41 Source Notes|← Source notes]] [[41 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
