---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 47
page: "source"
field: "robo"
title: "47 Robot Control"
pdf_pages: [425, 482]
tags: ["oc/ch47", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 47"]]})
```

> [!tabs]
> **Source** [[47 Simple Notes|Simple]] [[47 Trainers|Trainers]] [[47 Derivations|Derivs]] [[47 Flashcards|Flashcards]] [[47 Practice Questions|Questions]] [[47 Exam Paper|Paper]] [[47 Definitions|Defs]] [[47 Equations|Eqns]] [[46 Source Notes|◀ 46]] [[48 Source Notes|48 ▶]]

# 47 · Robot Control

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 47, "strip": true})
```

> [!hero] Chapter 47 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 425–482.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 47, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 47})
```

> [!toc]- Contents · 5 sections
> [[#11.1–11.2 Control system overview and error dynamics|11.1–11.2 Control system overview and …]] [[#11.3 Motion control with velocity inputs|11.3]] [[#11.4 Motion control with torque or force inputs|11.4]] [[#11.5–11.7 Force, hybrid and impedance control|11.5–11.7 Force, hybrid and impedance …]] [[#11.8–11.9 Low-level torque control and other topics|11.8–11.9 Low-level torque control and…]]

## 11.1–11.2 Control system overview and error dynamics

> [!sec]- Read 11.1–11.2 Control system overview and …
> Lynch and Park describe feedback control of robot joints and end-effectors. (PDF pp. 425–435)
> - A controller compares desired and measured states and commands actuators. Tasks: motion control, force control, hybrid motion–force, impedance control.
> - **Error** $\theta_e = \theta_d - \theta$. Linear error dynamics $\ddot\theta_e + K_d\dot\theta_e + K_p\theta_e = 0$ behave like a mass–spring–damper with natural frequency $\omega_n = \sqrt{K_p}$ and damping ratio $\zeta = K_d/(2\sqrt{K_p})$.
> - **Overdamped** ζ > 1 (slow, no overshoot), **critically damped** ζ = 1 (fastest without overshoot), **underdamped** ζ < 1 (overshoot, oscillation). Overshoot $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$; 2% settling time ≈ $4/(\zeta\omega_n)$.
> - Steady-state error: the error that remains as t → ∞.

## 11.3 Motion control with velocity inputs

> [!sec]- Read 11.3
> - If joints accept velocity commands: feedforward plus proportional $\dot\theta = \dot\theta_d + K_p\theta_e$, or PI to remove steady error. Task-space version uses twists and the Jacobian pseudoinverse. (pp. 435–442)

## 11.4 Motion control with torque or force inputs

> [!sec]- Read 11.4
> - **PID**: $\tau = K_p\theta_e + K_i\int\theta_e\,dt + K_d\dot\theta_e$. Integral action removes steady-state error from gravity, but too much causes overshoot/instability. (pp. 442–456)
> - **Computed torque** (feedback linearisation): $\tau = \hat M(\theta)(\ddot\theta_d + K_p\theta_e + K_i\int\theta_e + K_d\dot\theta_e) + \hat h(\theta,\dot\theta)$, which cancels the dynamics if the model is accurate so error dynamics become linear.
> - Gravity compensation: $\tau = K_p\theta_e + K_d\dot\theta_e + \hat g(\theta)$.

## 11.5–11.7 Force, hybrid and impedance control

> [!sec]- Read 11.5–11.7 Force, hybrid and impedance …
> - **Force control**: $\tau = J^T(\mathcal F_d + K_{fp}\mathcal F_e + K_{fi}\int\mathcal F_e) + \hat g$. **Hybrid motion–force**: control motion in some directions and force in the complementary directions (e.g. wiping a table: force normal, motion tangential). (pp. 456–467)
> - **Impedance control**: make the end-effector behave like a virtual mass–spring–damper $M\ddot x + B\dot x + Kx = f_{ext}$; **admittance control** is the dual (measure force, command motion).

## 11.8–11.9 Low-level torque control and other topics

> [!sec]- Read 11.8–11.9 Low-level torque control and…
> - Inner current loops make motors behave as torque sources; series elastic actuators measure torque via spring deflection. Robust and adaptive control handle model errors. (pp. 467–471)

> [!pagefoot]
> [[47 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
