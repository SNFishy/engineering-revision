---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 47
page: "simple"
field: "robo"
tags: ["oc/ch47", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 47"]]})
```

> [!tabs]
> [[47 Source Notes|Source]] **Simple** [[47 Trainers|Trainers]] [[47 Derivations|Derivs]] [[47 Flashcards|Flashcards]] [[47 Practice Questions|Questions]] [[47 Exam Paper|Paper]] [[47 Definitions|Defs]] [[47 Equations|Eqns]] [[46 Simple Notes|◀ 46]] [[48 Simple Notes|48 ▶]]

# 47 · Robot Control (simple)

> [!lede]
> Notes for chapter 47 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 47, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 47, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 47})
```

> [!oneline] In one sentence
> Feedback control drives the error to zero with PD/PID gains that set ωₙ and ζ, computed torque cancels robot dynamics, and force, hybrid and impedance control handle contact.

## Error dynamics (11.1–11.2)
- $\ddot\theta_e + K_d\dot\theta_e + K_p\theta_e = 0$: $\omega_n = \sqrt{K_p}$, $\zeta = K_d/(2\sqrt{K_p})$.
- [[47 Definitions#Critical damping|Critically damped]] ζ = 1. Overshoot $e^{-\pi\zeta/\sqrt{1-\zeta^2}}$; settling ≈ 4/(ζωₙ).

## Motion control (11.3–11.4)
- [[47 Definitions#PID control|PID]]: integral removes gravity error.
- [[47 Definitions#Computed torque control|Computed torque]]: $\tau = \hat M(\ddot\theta_d + K_p\theta_e + K_d\dot\theta_e) + \hat h$.

## Contact (11.5–11.7)
- Force control τ = Jᵀ(F_d + …). [[47 Definitions#Hybrid motion–force control|Hybrid]]: force in some directions, motion in others.
- [[47 Definitions#Impedance control|Impedance]]: behave like $M\ddot x + B\dot x + Kx = f$.

> [!mistake] Common mistakes
> - Raising K_p without raising K_d → oscillation.
> - Too much integral gain → overshoot and windup.

> [!pagefoot]
> [[47 Source Notes|← Source notes]] [[47 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
