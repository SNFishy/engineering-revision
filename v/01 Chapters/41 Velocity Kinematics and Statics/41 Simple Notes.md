---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 41
page: "simple"
field: "robo"
tags: ["oc/ch41", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 41"]]})
```

> [!tabs]
> [[41 Source Notes|Source]] **Simple** [[41 Trainers|Trainers]] [[41 Derivations|Derivs]] [[41 Flashcards|Flashcards]] [[41 Practice Questions|Questions]] [[41 Exam Paper|Paper]] [[41 Definitions|Defs]] [[41 Equations|Eqns]] [[40 Simple Notes|◀ 40]] [[42 Simple Notes|42 ▶]]

# 41 · Velocity Kinematics and Statics (simple)

> [!lede]
> Notes for chapter 41 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 41, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 41, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 41})
```

> [!oneline] In one sentence
> The Jacobian turns joint speeds into end-effector velocity (V = Jθ̇) and its transpose turns end-effector forces into joint torques (τ = JᵀF); it loses rank at singularities.

## Jacobian (5.1)
- $\mathcal V = J\dot\theta$; columns are current joint screw axes.
- 2R: $J = \begin{bmatrix}-L_1s_1-L_2s_{12} & -L_2s_{12}\\ L_1c_1+L_2c_{12} & L_2c_{12}\end{bmatrix}$.

## Statics (5.2)
- [[41 Definitions#Statics relation|τ = JᵀF]].

## Singularities (5.3)
- [[41 Definitions#Kinematic singularity|Singularity]]: rank J drops. 2R: det J = L₁L₂ sin θ₂ = 0 at θ₂ = 0, π.

## Manipulability (5.4)
- [[41 Definitions#Manipulability ellipsoid|Ellipsoid]] from $JJ^T$; isotropic = circle. Force ellipsoid is the inverse shape.

## From joint speeds to tool speed
When the joints move, the end-effector moves. The **Jacobian** J(θ) is the matrix that links them: the end-effector twist V = J(θ) θ̇, where θ̇ is the list of joint velocities. Each column of the Jacobian is the end-effector twist produced by moving one joint at unit speed while the others stay still. Because the robot's geometry changes as it moves, the Jacobian depends on the current configuration.

*Worked example.* For the two-link planar arm, the tip velocity is ẋ = −(L₁sin θ₁ + L₂sin(θ₁+θ₂))θ̇₁ − L₂sin(θ₁+θ₂)θ̇₂, with a similar expression for ẏ. Written as a matrix multiplying (θ̇₁, θ̇₂), the 2×2 matrix is the Jacobian.

## Space and body Jacobians
Just as twists can be written in the fixed (space) frame or the end-effector (body) frame, so can the Jacobian. With the product-of-exponentials description, each column of the **space Jacobian** is the joint's screw axis transformed by the motion of the joints before it. The two forms are related by the adjoint transformation of the current end-effector pose.

## Singularities
At some configurations the Jacobian loses rank, meaning the end-effector cannot move in some direction no matter how the joints move. These are **singularities**. A planar arm stretched out straight is singular: it cannot move further outwards. Near singularities, moving the tool slowly in the "bad" direction needs very fast joint speeds, which is why controllers avoid them. The **manipulability ellipsoid** visualises how easily the tool can move in each direction, and it collapses flat at a singularity.

## Statics: forces through the Jacobian
The Jacobian also links forces. If the end-effector pushes on the environment with a wrench F, the joint torques needed to hold it statically are τ = Jᵀ(θ) F. This is a consequence of power balance: the power at the joints equals the power at the tool. At a singularity, the robot can resist some forces without any joint torque at all, like locking your elbow straight to hold a heavy load.

## Redundant robots
If a robot has more joints than needed for the task, its Jacobian has more columns than rows, and there are joint motions that do not move the tool at all (the **null space**). Controllers can use these extra motions to avoid obstacles, joint limits or singularities while keeping the tool on its path.

> [!mistake] Common mistakes
> - Using J instead of Jᵀ for statics.
> - Thinking singularities only happen at workspace boundaries (wrist singularities occur inside).

> [!pagefoot]
> [[41 Source Notes|← Source notes]] [[41 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
