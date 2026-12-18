---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 39
page: "simple"
field: "robo"
tags: ["oc/ch39", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 39"]]})
```

> [!tabs]
> [[39 Source Notes|Source]] **Simple** [[39 Trainers|Trainers]] [[39 Derivations|Derivs]] [[39 Flashcards|Flashcards]] [[39 Practice Questions|Questions]] [[39 Exam Paper|Paper]] [[39 Definitions|Defs]] [[39 Equations|Eqns]] [[38 Simple Notes|◀ 38]] [[40 Simple Notes|40 ▶]]

# 39 · Rigid-Body Motions (simple)

> [!lede]
> Notes for chapter 39 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 39, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 39, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 39})
```

> [!oneline] In one sentence
> Orientation is a rotation matrix R in SO(3), pose is a 4×4 transform T in SE(3), velocities are twists, forces are wrenches, and every motion is a screw motion given by a matrix exponential.

## Planar (3.1)
- 2×2 rotation $R(\theta)$ + position p → 3×3 transform.

## Rotations (3.2)
- [[39 Definitions#Rotation matrix|R]]: $R^TR = I$, det = 1. Compose $R_{ac} = R_{ab}R_{bc}$.
- Pre-multiply = fixed frame; post-multiply = body frame.
- [[39 Definitions#Skew-symmetric matrix|[ω]]] skew-symmetric; [[39 Definitions#Rodrigues' formula|Rodrigues]]: $R = I + \sin\theta[\hat\omega] + (1-\cos\theta)[\hat\omega]^2$.

## Transforms and twists (3.3)
- $T = \begin{bmatrix}R&p\\0&1\end{bmatrix}$, $T^{-1} = \begin{bmatrix}R^T&-R^Tp\\0&1\end{bmatrix}$.
- [[39 Definitions#Twist|Twist]] (ω, v); [[39 Definitions#Screw axis|screw axis]] S with pitch h; [[39 Definitions#Adjoint|adjoint]] changes frames.

## Wrenches (3.4)
- [[39 Definitions#Wrench|Wrench]] (m, f); power $\mathcal V^T\mathcal F$; transform with $\mathrm{Ad}^T$.

## Describing position and orientation
To describe where a rigid body is, we attach a **frame** (a set of x, y, z axes) to it and describe that frame relative to a fixed frame. The position is just a vector. The orientation is harder, because rotations in 3D do not behave like ordinary numbers: rotating about x then y gives a different result from rotating about y then x.

## Rotation matrices
A **rotation matrix** R is a 3×3 matrix whose columns are the body frame's x, y and z axes written in the fixed frame's coordinates. Rotation matrices have special properties: their columns are unit vectors at right angles to each other, so the **inverse is just the transpose** (R⁻¹ = Rᵀ), and their determinant is +1. Multiplying rotation matrices combines rotations, and the order matters.

Rotation matrices have three uses: representing an orientation, changing the frame in which a vector is expressed, and rotating a vector or frame.

## Homogeneous transformations
Position and orientation are combined in a 4×4 **homogeneous transformation matrix** T, with R in the top-left, the position vector p in the top-right, and a final row of 0 0 0 1. Multiplying transforms chains frames together: the pose of the tool in the base frame is T_base→tool = T_base→1 × T_1→2 × ... × T_n→tool. This one idea underlies almost all robot kinematics.

## Angular velocity and twists
For motion, we need velocities. An **angular velocity** vector ω points along the axis of rotation, with length equal to the rate of rotation. Combining it with linear velocity gives a 6-number **twist**. A useful insight (Chasles' theorem) is that any rigid-body motion can be described as rotating about some axis while sliding along it, like a screw. This **screw motion** gives a compact and geometrically meaningful way to describe both motions and velocities.

## Exponential coordinates
A rotation can be written as rotating by angle θ about a unit axis ω̂. The matrix exponential turns this axis-angle description into a rotation matrix (Rodrigues' formula), and the matrix logarithm goes back. The same idea extends to full rigid-body motions using screw axes. These **exponential coordinates** make kinematics formulas clean, because each joint's motion is simply an exponential of its screw axis times its joint angle.

## Wrenches
Forces and torques combine into a 6-number **wrench**, the counterpart of a twist. The power delivered is the dot product of a twist with a wrench. Wrenches are needed to describe how a robot pushes on its environment and to analyse statics and dynamics.

> [!mistake] Common mistakes
> - Using $T^{-1}$ = transpose of T (only R inverts by transpose).
> - Multiplying rotations in the wrong order (fixed vs body frame).

> [!pagefoot]
> [[39 Source Notes|← Source notes]] [[39 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
