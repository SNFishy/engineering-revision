---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 41
page: "source"
field: "robo"
title: "41 Velocity Kinematics and Statics"
pdf_pages: [189, 236]
tags: ["oc/ch41", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 41"]]})
```

> [!tabs]
> **Source** [[41 Simple Notes|Simple]] [[41 Trainers|Trainers]] [[41 Derivations|Derivs]] [[41 Flashcards|Flashcards]] [[41 Practice Questions|Questions]] [[41 Exam Paper|Paper]] [[41 Definitions|Defs]] [[41 Equations|Eqns]] [[40 Source Notes|◀ 40]] [[42 Source Notes|42 ▶]]

# 41 · Velocity Kinematics and Statics

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 41, "strip": true})
```

> [!hero] Chapter 41 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 189–236.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 41, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 41})
```

> [!toc]- Contents · 4 sections
> [[#5.1 Manipulator Jacobian|5.1]] [[#5.2 Statics of open chains|5.2]] [[#5.3 Singularity analysis|5.3]] [[#5.4 Manipulability|5.4]]

## 5.1 Manipulator Jacobian

> [!sec]- Read 5.1
> Lynch and Park relate joint rates to end-effector velocity. (PDF pp. 189–208)
> - The **Jacobian** J(θ) maps joint velocities to the end-effector twist: $\mathcal V = J(\theta)\dot\theta$. Each column is the screw axis of a joint, expressed in the current configuration.
> - **Space Jacobian**: $J_{s1} = \mathcal S_1$, $J_{si} = [\mathrm{Ad}_{e^{[\mathcal S_1]\theta_1}\cdots e^{[\mathcal S_{i-1}]\theta_{i-1}}}]\mathcal S_i$. **Body Jacobian** $J_b = [\mathrm{Ad}_{T_{bs}}]J_s$.
> - For a planar 2R arm (tip position only): $J = \begin{bmatrix}-L_1s_1 - L_2s_{12} & -L_2s_{12}\\ L_1c_1 + L_2c_{12} & L_2c_{12}\end{bmatrix}$.
> - Analytic Jacobians (derivatives of a minimal coordinate set) differ from geometric (twist) Jacobians.

## 5.2 Statics of open chains

> [!sec]- Read 5.2
> - By power balance, the joint torques that resist an end-effector wrench are $\tau = J^T(\theta)\mathcal F$. (pp. 208–209)
> - This lets a robot apply a desired force by commanding joint torques.

## 5.3 Singularity analysis

> [!sec]- Read 5.3
> - A **kinematic singularity** is a configuration where J loses rank: the end-effector cannot move instantaneously in some direction. (pp. 209–214)
> - For the planar 2R arm, det J = $L_1L_2\sin\theta_2$, so singularities occur at θ₂ = 0 or π (arm straight or folded). In 6R arms, examples include wrist singularities (two wrist axes aligned) and elbow/shoulder singularities.
> - Near singularities, small end-effector speeds may need very large joint speeds; at a singularity, the robot can resist forces in the lost directions without torque.

## 5.4 Manipulability

> [!sec]- Read 5.4
> - The **manipulability ellipsoid** shows how easily the end-effector moves in each direction; principal axes from the eigenvectors of $JJ^T$, lengths $\sqrt{\lambda_i}$. (pp. 214–218)
> - Measures: ratio of longest to shortest axis (isotropy, 1 is best), condition number, and volume $\propto \sqrt{\det(JJ^T)}$. The **force ellipsoid** uses $(JJ^T)^{-1}$: directions of easy motion are directions of weak force.

> [!pagefoot]
> [[41 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
