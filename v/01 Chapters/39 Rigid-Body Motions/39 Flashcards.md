---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 39
page: "cards"
field: "robo"
tags: ["oc/ch39", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 39"]]})
```

> [!tabs]
> [[39 Source Notes|Source]] [[39 Simple Notes|Simple]] [[39 Trainers|Trainers]] [[39 Derivations|Derivs]] **Flashcards** [[39 Practice Questions|Questions]] [[39 Exam Paper|Paper]] [[39 Definitions|Defs]] [[39 Equations|Eqns]] [[38 Flashcards|◀ 38]] [[40 Flashcards|40 ▶]]

# 39 · Rigid-Body Motions · Flashcards

> [!lede]
> 41 flashcards for chapter 39. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Rotations
#flashcards/oc/ch39/rotations
Properties of a rotation matrix?::RᵀR = I and det R = +1.
What group do rotation matrices form?::SO(3), the special orthogonal group.
Inverse of a rotation matrix?::Its transpose, Rᵀ.
Subscript cancellation rule?::R_ab R_bc = R_ac.
Pre-multiplying by a rotation means rotating about?::The fixed (space) frame axes.
Post-multiplying by a rotation means rotating about?::The body frame axes.
Planar rotation matrix?::[ [cos θ, −sin θ], [sin θ, cos θ]].
What is [ω]?::The 3×3 skew-symmetric matrix with [ω]x = ω × x.
Space angular velocity from R?::[ω_s] = Ṙ Rᵀ.
Body angular velocity from R?::[ω_b] = Rᵀ Ṙ.
Rodrigues' formula?::R = I + sin θ [ω̂] + (1 − cos θ)[ω̂]².
Exponential coordinates of rotation?::Unit axis ω̂ times angle θ (3 numbers).
Number of dof of SO(3)?::3.

## Transforms
#flashcards/oc/ch39/transforms
Homogeneous transform structure?::T = [ [R, p], [0, 1]], a 4×4 matrix.
Inverse of T?::[ [Rᵀ, −Rᵀp], [0, 1]].
Group of homogeneous transforms?::SE(3), the special Euclidean group.
Dof of SE(3)?::6.
What does T_sb represent?::The pose of frame {b} relative to {s}.

## Twists and screws
#flashcards/oc/ch39/twists-and-screws
What is a twist?::A 6-vector combining angular velocity ω and linear velocity v.
Chasles–Mozzi theorem?::Every rigid-body displacement is a screw motion (rotation about plus translation along an axis).
What is the pitch of a screw?::Ratio of linear speed along the axis to angular speed about it, h = v/ω.
Pure rotation has pitch?::Zero.
Pure translation has pitch?::Infinite.
What does the adjoint map do?::Changes the frame of a twist: V_a = [Ad_Tab] V_b.
Exponential of a rigid motion?::T = e^{[S]θ}.

## Wrenches
#flashcards/oc/ch39/wrenches
What is a wrench?::A 6-vector combining moment m and force f.
Why is power frame-independent?::Power = Vᵀ F is a scalar, the same in every frame.
How does a wrench transform?::F_b = [Ad_Tab]ᵀ F_a.

## Definitions
#flashcards/oc/ch39/definitions
Define: Rotation matrix::A 3×3 orthogonal matrix with determinant +1 representing orientation.
Define: Skew-symmetric matrix::A matrix equal to minus its transpose; [ω] represents the cross product.
Define: Rodrigues' formula::Closed form of the matrix exponential of a rotation.
Define: Homogeneous transformation::A 4×4 matrix combining rotation and translation.
Define: Twist::A 6-vector of angular and linear velocity of a rigid body.
Define: Screw axis::The axis about which a rigid body rotates and along which it translates.
Define: Adjoint::A 6×6 matrix transforming twists between frames.
Define: Wrench::A 6-vector of moment and force.

## Equations
#flashcards/oc/ch39/equations
Write the equation: Rotation matrix properties::$$R^TR = I,\quad \det R = 1,\quad R^{-1} = R^T$$
Write the equation: Rodrigues' formula::$$e^{[\hat\omega]\theta} = I + \sin\theta[\hat\omega] + (1-\cos\theta)[\hat\omega]^2$$
Write the equation: Transform inverse::$$T = \begin{bmatrix}R&p\\0&1\end{bmatrix},\quad T^{-1} = \begin{bmatrix}R^T&-R^Tp\\0&1\end{bmatrix}$$
Write the equation: Twist adjoint::$$\mathcal V_a = [\mathrm{Ad}_{T_{ab}}]\mathcal V_b,\quad [\mathrm{Ad}_T] = \begin{bmatrix}R&0\\ [p]R & R\end{bmatrix}$$
Write the equation: Power::$$P = \mathcal V^T\mathcal F$$

> [!pagefoot]
> [[39 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
