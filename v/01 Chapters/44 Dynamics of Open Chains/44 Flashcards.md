---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 44
page: "cards"
field: "robo"
tags: ["oc/ch44", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 44"]]})
```

> [!tabs]
> [[44 Source Notes|Source]] [[44 Simple Notes|Simple]] [[44 Trainers|Trainers]] [[44 Derivations|Derivs]] **Flashcards** [[44 Practice Questions|Questions]] [[44 Exam Paper|Paper]] [[44 Definitions|Defs]] [[44 Equations|Eqns]] [[43 Flashcards|◀ 43]] [[45 Flashcards|45 ▶]]

# 44 · Dynamics of Open Chains · Flashcards

> [!lede]
> 32 flashcards for chapter 44. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Lagrangian
#flashcards/oc/ch44/lagrangian
Lagrangian?::ℒ = K − P (kinetic minus potential energy).
Euler–Lagrange equation?::τ = d/dt(∂ℒ/∂θ̇) − ∂ℒ/∂θ.
Standard form of robot dynamics?::τ = M(θ)θ̈ + c(θ, θ̇) + g(θ).
Properties of the mass matrix?::Symmetric and positive definite; depends on configuration.
What do c terms represent?::Coriolis and centripetal effects, quadratic in joint velocities.
Pendulum equation (θ from vertical)?::τ = mL²θ̈ + mgL sin θ.

## Rigid body
#flashcards/oc/ch44/rigid-body
Newton's equation for a body?::f = m a (of centre of mass).
Euler's equation for rotation?::m = I ω̇ + ω × I ω.
Parallel-axis theorem (scalar)?::I = I_c + m d².
What is the spatial inertia matrix?::6×6 matrix combining mass and rotational inertia.

## Newton–Euler
#flashcards/oc/ch44/newton-euler
What does recursive Newton–Euler compute?::Joint torques from joint positions, velocities and accelerations (inverse dynamics).
Forward pass of RNE?::Propagate twists and accelerations from base to tip.
Backward pass of RNE?::Propagate wrenches from tip to base and project onto joint axes.
Computational cost of RNE?::O(n) in the number of joints.

## Forward dynamics and task space
#flashcards/oc/ch44/forward-dynamics-and-task-spac
Inverse vs forward dynamics?::Inverse: torques from motion. Forward: accelerations from torques.
Forward dynamics equation?::θ̈ = M⁻¹(θ)(τ − h(θ, θ̇)).
Task-space mass matrix?::Λ = (J M⁻¹ Jᵀ)⁻¹.

## Actuation
#flashcards/oc/ch44/actuation
Motor torque constant relation?::τ = k_t I.
Effect of gear ratio G on torque and speed?::Torque × G, speed ÷ G.
Reflected rotor inertia?::G² × I_rotor.
Two common friction models?::Viscous (∝ velocity) and Coulomb (constant magnitude).

## Definitions
#flashcards/oc/ch44/definitions
Define: Lagrangian::Kinetic energy minus potential energy.
Define: Mass matrix::Configuration-dependent inertia matrix M(θ) in the dynamics equations.
Define: Coriolis terms::Velocity-product terms arising from moving reference frames.
Define: Inverse dynamics::Computing joint torques for a given motion.
Define: Forward dynamics::Computing joint accelerations for given torques.
Define: Recursive Newton–Euler::An O(n) inverse dynamics algorithm using outward and inward passes.
Define: Reflected inertia::Rotor inertia seen at the joint, multiplied by the gear ratio squared.

## Equations
#flashcards/oc/ch44/equations
Write the equation: Euler–Lagrange::$$\tau_i = \frac{d}{dt}\frac{\partial\mathcal L}{\partial\dot\theta_i} - \frac{\partial\mathcal L}{\partial\theta_i}$$
Write the equation: Robot dynamics::$$\tau = M(\theta)\ddot\theta + c(\theta,\dot\theta) + g(\theta)$$
Write the equation: Euler's rotation equation::$$m = \mathcal I\dot\omega + \omega\times\mathcal I\omega$$
Write the equation: Gearing::$$\tau_{out} = G\tau_m,\quad \omega_{out} = \omega_m/G,\quad I_{refl} = G^2I_{rotor}$$

> [!pagefoot]
> [[44 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
