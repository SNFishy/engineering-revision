---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 39
page: "source"
field: "robo"
title: "39 Rigid-Body Motions"
pdf_pages: [77, 154]
tags: ["oc/ch39", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 39"]]})
```

> [!tabs]
> **Source** [[39 Simple Notes|Simple]] [[39 Trainers|Trainers]] [[39 Derivations|Derivs]] [[39 Flashcards|Flashcards]] [[39 Practice Questions|Questions]] [[39 Exam Paper|Paper]] [[39 Definitions|Defs]] [[39 Equations|Eqns]] [[38 Source Notes|◀ 38]] [[40 Source Notes|40 ▶]]

# 39 · Rigid-Body Motions

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 39, "strip": true})
```

> [!hero] Chapter 39 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 77–154.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 39, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 39})
```

> [!toc]- Contents · 4 sections
> [[#3.1 Rigid-body motions in the plane|3.1]] [[#3.2 Rotations and angular velocities|3.2]] [[#3.3 Rigid-body motions and twists|3.3]] [[#3.4 Wrenches|3.4]]

## 3.1 Rigid-body motions in the plane

> [!sec]- Read 3.1
> Lynch and Park describe position and orientation with matrices. (PDF pp. 77–86)
> - A planar frame {b} relative to {s} is given by a rotation matrix $R = \begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$ and a position vector p. Together they form a 3×3 homogeneous transform.
> - Any planar displacement can be produced by a rotation about a fixed point (or a pure translation) — the planar version of a screw motion.

## 3.2 Rotations and angular velocities

> [!sec]- Read 3.2
> - **Rotation matrices** R ∈ SO(3): $R^TR = I$, det R = 1. They represent orientation, change reference frames, and rotate vectors or frames. (pp. 86–107)
> - Composition: $R_{ac} = R_{ab}R_{bc}$ (subscript cancellation). Premultiplying by a rotation rotates about the fixed frame; postmultiplying rotates about the body frame.
> - **Angular velocity** ω; in matrix form the skew-symmetric $[\omega]$, with $\dot R R^{-1} = [\omega_s]$ and $R^{-1}\dot R = [\omega_b]$.
> - **Exponential coordinates**: a rotation is a rotation by θ about a unit axis $\hat\omega$; **Rodrigues' formula** $R = e^{[\hat\omega]\theta} = I + \sin\theta[\hat\omega] + (1-\cos\theta)[\hat\omega]^2$. The matrix logarithm goes the other way.

## 3.3 Rigid-body motions and twists

> [!sec]- Read 3.3
> - **Homogeneous transformation** $T = \begin{bmatrix}R & p\\0 & 1\end{bmatrix} \in SE(3)$, inverse $T^{-1} = \begin{bmatrix}R^T & -R^Tp\\0 & 1\end{bmatrix}$. (pp. 107–126)
> - A **twist** $\mathcal V = (\omega, v)$ combines angular and linear velocity. **Chasles–Mozzi**: every rigid motion is a screw motion — rotation about and translation along a screw axis $\mathcal S$ with pitch h.
> - The **adjoint** $[\mathrm{Ad}_T]$ changes the frame in which a twist is expressed: $\mathcal V_a = [\mathrm{Ad}_{T_{ab}}]\mathcal V_b$.
> - Exponential coordinates of a rigid motion: $T = e^{[\mathcal S]\theta}$.

## 3.4 Wrenches

> [!sec]- Read 3.4
> - A **wrench** $\mathcal F = (m, f)$ combines moment and force. Power is $\mathcal V^T\mathcal F$, frame-independent, so wrenches transform with the transpose adjoint: $\mathcal F_b = [\mathrm{Ad}_{T_{ab}}]^T\mathcal F_a$. (pp. 126–129)

> [!pagefoot]
> [[39 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
