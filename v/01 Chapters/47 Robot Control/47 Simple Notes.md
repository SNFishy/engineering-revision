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

## Why control is needed
A planned trajectory is just a wish. Real robots have friction, payload changes, model errors and disturbances, so they will drift from the plan unless a **feedback controller** keeps correcting them using sensor measurements. The controller compares where the robot is with where it should be (the **error**) and decides what to do.

## PID control
The workhorse is **PID** control. The command is the sum of three terms:
- **Proportional**: pushes in proportion to the current error. Larger gains respond faster but can overshoot and oscillate.
- **Integral**: adds up error over time, eliminating steady errors such as those caused by gravity. Too much causes slow oscillation and **windup**.
- **Derivative**: responds to the rate of change of error, adding damping that reduces overshoot. It is sensitive to noise.
Tuning the three gains trades off speed, overshoot and robustness.

## Feedforward plus feedback
Feedback alone always lags: it can only react once an error exists. **Feedforward** uses the robot's model to supply the torque the motion needs in advance, for example the gravity torque and the torque to accelerate the links. Feedback then only has to correct the leftover error. **Computed-torque control** goes further: it uses the full dynamic model to cancel the robot's nonlinear dynamics so the error behaves like a simple, well-damped system.

## Force and impedance control
Some tasks, such as polishing, inserting a peg in a hole or working alongside people, need control of **force** as well as motion. **Force control** regulates the contact force directly using a force sensor. **Hybrid control** controls motion in some directions and force in others, for example sliding along a surface while pressing into it. **Impedance control** makes the robot behave like a virtual spring and damper, so it gives way when pushed, which makes contact safe and stable.

## Stability
A badly tuned controller can make the robot **unstable**, with oscillations that grow until something breaks. Control theory gives tools to check stability and choose gains. In practice, gains are increased gradually, the response to small steps is observed, and limits on motor torques are always kept in mind.

> [!mistake] Common mistakes
> - Raising K_p without raising K_d → oscillation.
> - Too much integral gain → overshoot and windup.

> [!pagefoot]
> [[47 Source Notes|← Source notes]] [[47 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
