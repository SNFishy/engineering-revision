---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 45
page: "source"
field: "robo"
title: "45 Trajectory Generation"
pdf_pages: [347, 374]
tags: ["oc/ch45", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 45"]]})
```

> [!tabs]
> **Source** [[45 Simple Notes|Simple]] [[45 Trainers|Trainers]] [[45 Derivations|Derivs]] [[45 Flashcards|Flashcards]] [[45 Practice Questions|Questions]] [[45 Exam Paper|Paper]] [[45 Definitions|Defs]] [[45 Equations|Eqns]] [[44 Source Notes|◀ 44]] [[46 Source Notes|46 ▶]]

# 45 · Trajectory Generation

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 45, "strip": true})
```

> [!hero] Chapter 45 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 347–374.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 45, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 45})
```

> [!toc]- Contents · 4 sections
> [[#9.1 Definitions|9.1]] [[#9.2 Point-to-point trajectories|9.2]] [[#9.3 Polynomial via point trajectories|9.3]] [[#9.4 Time-optimal time scaling|9.4]]

## 9.1 Definitions

> [!sec]- Read 9.1
> Lynch and Park separate the path from its timing. (PDF pp. 347–348)
> - A **path** θ(s), s ∈ [0, 1], is a purely geometric curve. A **time scaling** s(t) assigns timing. Together they form a **trajectory** θ(s(t)).
> - Velocity $\dot\theta = \frac{d\theta}{ds}\dot s$; acceleration $\ddot\theta = \frac{d\theta}{ds}\ddot s + \frac{d^2\theta}{ds^2}\dot s^2$.

## 9.2 Point-to-point trajectories

> [!sec]- Read 9.2
> - Straight line in joint space: $\theta(s) = \theta_{start} + s(\theta_{end} - \theta_{start})$. A straight line in task space needs IK along the way. (pp. 348–356)
> - **Cubic time scaling** (rest-to-rest): $s(t) = \dfrac{3t^2}{T^2} - \dfrac{2t^3}{T^3}$; peak $\dot s = \dfrac{3}{2T}$ at T/2; acceleration jumps at the ends.
> - **Quintic time scaling**: $s = 10(t/T)^3 - 15(t/T)^4 + 6(t/T)^5$ — zero velocity and acceleration at both ends, so no infinite jerk.
> - **Trapezoidal motion profile**: constant acceleration a, coast at velocity v, constant deceleration; requires $v^2/a \le 1$ (in s units) and $T = \frac{a + v^2}{va}$ for s from 0 to 1. **S-curve** profiles add constant-jerk phases for smoothness.

## 9.3 Polynomial via point trajectories

> [!sec]- Read 9.3
> - To pass through via points with specified velocities, use cubic polynomials between each pair of points matching position and velocity at both ends (continuous velocity, piecewise acceleration). B-splines give smooth approximations. (pp. 356–358)

## 9.4 Time-optimal time scaling

> [!sec]- Read 9.4
> - Given a fixed path and actuator limits, find the fastest s(t). Dynamics along the path reduce to $m(s)\ddot s + c(s)\dot s^2 + g(s) = \tau$, giving limits $L(s,\dot s) \le \ddot s \le U(s,\dot s)$. In the (s, ṡ) phase plane, the optimal profile is **bang-bang**: always at maximum acceleration or maximum deceleration, switching on curves that avoid the inadmissible region. (pp. 358–367)

> [!pagefoot]
> [[45 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
