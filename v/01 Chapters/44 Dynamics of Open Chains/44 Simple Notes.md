---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 44
page: "simple"
field: "robo"
tags: ["oc/ch44", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 44"]]})
```

> [!tabs]
> [[44 Source Notes|Source]] **Simple** [[44 Trainers|Trainers]] [[44 Derivations|Derivs]] [[44 Flashcards|Flashcards]] [[44 Practice Questions|Questions]] [[44 Exam Paper|Paper]] [[44 Definitions|Defs]] [[44 Equations|Eqns]] [[43 Simple Notes|◀ 43]] [[45 Simple Notes|45 ▶]]

# 44 · Dynamics of Open Chains (simple)

> [!lede]
> Notes for chapter 44 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 44, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 44, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 44})
```

> [!oneline] In one sentence
> Robot dynamics τ = M(θ)θ̈ + c(θ,θ̇) + g(θ) comes from the Lagrangian (energy) or recursive Newton–Euler (forces), and is used both to compute torques and to simulate motion.

## Lagrangian (8.1)
- [[44 Definitions#Lagrangian|ℒ = K − P]]; $\tau = \frac{d}{dt}\frac{\partial\mathcal L}{\partial\dot\theta} - \frac{\partial\mathcal L}{\partial\theta}$.
- [[44 Definitions#Mass matrix|M(θ)]] symmetric positive definite; c = Coriolis/centripetal; g = gravity.

## Rigid body (8.2)
- Newton: $f = ma$; Euler: $m = I\dot\omega + \omega\times I\omega$. Parallel axis: $I = I_c + md^2$.

## Newton–Euler (8.3)
- [[44 Definitions#Recursive Newton–Euler|RNE]]: outward velocities/accelerations, inward forces. O(n).

## Forward dynamics and actuation (8.4–8.9)
- [[44 Definitions#Forward dynamics|Forward]]: $\ddot\theta = M^{-1}(\tau - h)$.
- Gear ratio G: torque ×G, speed ÷G, reflected inertia $G^2I_{rotor}$.

> [!mistake] Common mistakes
> - Confusing inverse dynamics (torque from motion) with forward dynamics (motion from torque).
> - Forgetting reflected rotor inertia with high gear ratios.

> [!pagefoot]
> [[44 Source Notes|← Source notes]] [[44 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
