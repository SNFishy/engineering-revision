---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 42
page: "source"
field: "robo"
title: "42 Inverse Kinematics"
pdf_pages: [237, 262]
tags: ["oc/ch42", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 42"]]})
```

> [!tabs]
> **Source** [[42 Simple Notes|Simple]] [[42 Trainers|Trainers]] [[42 Derivations|Derivs]] [[42 Flashcards|Flashcards]] [[42 Practice Questions|Questions]] [[42 Exam Paper|Paper]] [[42 Definitions|Defs]] [[42 Equations|Eqns]] [[41 Source Notes|◀ 41]] [[43 Source Notes|43 ▶]]

# 42 · Inverse Kinematics

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 42, "strip": true})
```

> [!hero] Chapter 42 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 237–262.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 42, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 42})
```

> [!toc]- Contents · 4 sections
> [[#6.1 Analytic inverse kinematics|6.1]] [[#6.2 Numerical inverse kinematics|6.2]] [[#6.3 Inverse velocity kinematics|6.3]] [[#6.4 A note on closed loops|6.4]]

## 6.1 Analytic inverse kinematics

> [!sec]- Read 6.1
> Lynch and Park solve for joint angles that reach a given pose. (PDF pp. 237–244)
> - **Inverse kinematics (IK)**: given T, find θ with T(θ) = T. There may be zero, one, several or infinitely many solutions.
> - **Planar 2R**: with target (x, y), $\cos\theta_2 = \dfrac{x^2 + y^2 - L_1^2 - L_2^2}{2L_1L_2}$ (law of cosines), giving elbow-up and elbow-down solutions; then $\theta_1 = \text{atan2}(y,x) - \text{atan2}(L_2\sin\theta_2,\; L_1 + L_2\cos\theta_2)$.
> - **6R PUMA-type arms**: decouple position (first three joints place the wrist centre) and orientation (spherical wrist sets orientation). Up to 8 solutions (shoulder left/right, elbow up/down, wrist flip).
> - **Stanford-type** (RRPRRR) arms are solved similarly.
> - Always use **atan2** for correct quadrants.

## 6.2 Numerical inverse kinematics

> [!sec]- Read 6.2
> - **Newton–Raphson**: iterate $\theta^{k+1} = \theta^k + J^\dagger(\theta^k)\,\mathcal V_b$, where $\mathcal V_b$ is the body twist that takes the current pose to the target (from the matrix log of $T_{sb}^{-1}T_{sd}$), until errors are within tolerance. (pp. 244–250)
> - The **pseudoinverse** $J^\dagger$ handles non-square J: for redundant robots $J^\dagger = J^T(JJ^T)^{-1}$ gives the minimum-norm joint speeds. A good initial guess matters; convergence goes to one nearby solution.

## 6.3 Inverse velocity kinematics

> [!sec]- Read 6.3
> - To follow a desired twist: $\dot\theta = J^\dagger\mathcal V_d$. Weighted pseudoinverses can minimise kinetic energy instead. (pp. 250–252)

## 6.4 A note on closed loops

> [!sec]- Read 6.4
> - In IK of closed loops and redundant arms, extra conditions choose among solutions. (pp. 252–253)

> [!pagefoot]
> [[42 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
