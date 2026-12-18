---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 44
page: "simple"
field: "robo"
tags: ["oc/ch44", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 44"]]})
```

> [!tabs]
> [[44 Source Notes|Source]] **Simple** [[44 Trainers|Trainers]] [[44 Derivations|Derivs]] [[44 Flashcards|Flashcards]] [[44 Practice Questions|Questions]] [[44 Exam Paper|Paper]] [[44 Definitions|Defs]] [[44 Equations|Eqns]] [[43 Simple Notes|◀ 43]] [[45 Simple Notes|45 ▶]]

# 44 · Dynamics of Open Chains (simple)

> [!lede]
> Notes for chapter 44 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 44, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 44, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 44})
```

> [!oneline] In one sentence
> Robot dynamics τ = M(θ)θ̈ + c(θ,θ̇) + g(θ) comes from the Lagrangian (energy) or recursive Newton–Euler (forces), and is used both to compute torques and to simulate motion.

## Lagrangian (8.1)
- [[44 Definitions#Lagrangian|ℒ = K − P]]; $\tau = \frac{d}{dt}\frac{\partial\mathcal L}{\partial\dot\theta} - \frac{\partial\mathcal L}{\partial\theta}$.
- [[44 Definitions#Mass matrix|M(θ)]] symmetric positive definite; c = Coriolis/centripetal; g = gravity.

## Rigid body (8.2)
- Newton: $f = ma$; Euler: $m = I\dot\omega + \omega\times I\omega$. Parallel axis: $I = I_c + md^2$.

## Newton–Euler (8.3)
- [[44 Definitions#Recursive Newton–Euler|RNE]]: outward velocities/accelerations, inward forces. O(n).

## Forward dynamics and actuation (8.4–8.9)
- [[44 Definitions#Forward dynamics|Forward]]: $\ddot\theta = M^{-1}(\tau - h)$.
- Gear ratio G: torque ×G, speed ÷G, reflected inertia $G^2I_{rotor}$.

## From motion to forces
Kinematics describes motion without asking what causes it. **Dynamics** connects motion with the forces and torques that produce it. For a robot, this means working out the joint torques τ needed for a desired motion (**inverse dynamics**), or the motion that results from given torques (**forward dynamics**, used in simulation).

## The equations of motion
For an open-chain robot, the dynamics can be written as τ = M(θ)θ̈ + c(θ, θ̇) + g(θ).
- **M(θ)** is the **mass matrix**, which says how much torque is needed to accelerate each joint. It depends on the configuration: an arm stretched out is harder to swing than a folded one.
- **c(θ, θ̇)** contains **Coriolis and centripetal** terms, which appear when joints move at speed and the moving links push on each other.
- **g(θ)** is the torque needed just to hold the arm still against **gravity**.
At slow speeds the gravity term dominates; at high speeds, the velocity terms become important.

## Lagrangian method
One way to derive these equations is the **Lagrangian** approach: write the total kinetic energy minus potential energy of the robot as a function of joint angles and speeds, then apply the Euler–Lagrange equations. It gives the equations in a neat closed form, which helps with understanding and control design, but it becomes tedious for robots with many joints.

## Newton–Euler method
The **recursive Newton–Euler** method is more efficient for computation. In a forward pass from the base to the tool, it calculates each link's velocity and acceleration from the joint motions. In a backward pass from the tool to the base, it calculates the forces and torques each link must transmit, using Newton's and Euler's equations for each body. It is fast enough to run in real time inside a robot controller.

## Why dynamics matters
Knowing the dynamics allows **feedforward** control, where the controller supplies the torques the motion needs before errors appear, and **computed-torque** control, which cancels the robot's dynamics so it behaves like a simple system. It also helps choose motors and gearboxes, predict whether a planned motion is possible, and build realistic simulators. The parameters (masses, centres of mass, inertias) are often uncertain, so they may be identified by experiment.

> [!mistake] Common mistakes
> - Confusing inverse dynamics (torque from motion) with forward dynamics (motion from torque).
> - Forgetting reflected rotor inertia with high gear ratios.

> [!pagefoot]
> [[44 Source Notes|← Source notes]] [[44 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
