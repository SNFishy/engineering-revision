---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 43
page: "source"
field: "robo"
title: "43 Kinematics of Closed Chains"
pdf_pages: [263, 288]
tags: ["oc/ch43", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 43"]]})
```

> [!tabs]
> **Source** [[43 Simple Notes|Simple]] [[43 Trainers|Trainers]] [[43 Derivations|Derivs]] [[43 Flashcards|Flashcards]] [[43 Practice Questions|Questions]] [[43 Exam Paper|Paper]] [[43 Definitions|Defs]] [[43 Equations|Eqns]] [[42 Source Notes|◀ 42]] [[44 Source Notes|44 ▶]]

# 43 · Kinematics of Closed Chains

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 43, "strip": true})
```

> [!hero] Chapter 43 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 263–288.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 43, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 43})
```

> [!toc]- Contents · 3 sections
> [[#7.1 Inverse and forward kinematics of closed chains|7.1]] [[#7.2 Differential kinematics|7.2]] [[#7.3 Singularities|7.3]]

## 7.1 Inverse and forward kinematics of closed chains

> [!sec]- Read 7.1
> Lynch and Park treat parallel mechanisms, where loops add constraints. (PDF pp. 263–270)
> - In a **closed chain**, only some joints are actuated; the rest are passive. Loop-closure equations relate all joint variables.
> - For parallel robots, **inverse kinematics is often easy** and forward kinematics hard — the reverse of serial arms.
> - **Stewart–Gough platform**: six extensible legs (UPS or SPS) connect base to platform. IK: each leg length is $l_i = \|p + R\,b_i - a_i\|$ for platform pose (R, p), base points $a_i$ and platform points $b_i$. FK requires solving nonlinear equations and has up to 40 solutions.
> - **3×RPR planar parallel** mechanisms and the **Delta robot** are other common examples.
> - **General parallel mechanisms**: write loop-closure equations and solve.

## 7.2 Differential kinematics

> [!sec]- Read 7.2
> - Velocities of actuated and passive joints are linked by differentiating the loop equations. For a Stewart platform the relation between leg rates and the platform twist uses a Jacobian whose rows are the leg wrench axes; statics gives $\mathcal F = J^{-T}\tau$. (pp. 270–274)

## 7.3 Singularities

> [!sec]- Read 7.3
> - Closed chains have three kinds: **actuator singularities** (actuated joints cannot produce motion in some direction; the mechanism may gain uncontrolled motion), **configuration space singularities** (C-space itself is not smooth, e.g. bifurcation points), and **end-effector singularities** (end-effector loses motion directions, like serial singularities). (pp. 274–279)
> - Advantages of parallel robots: high stiffness, accuracy and speed, light moving mass. Drawbacks: smaller workspace and more complex singularities.

> [!pagefoot]
> [[43 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
