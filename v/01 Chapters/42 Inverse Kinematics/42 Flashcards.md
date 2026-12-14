---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 42
page: "cards"
field: "robo"
tags: ["oc/ch42", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 42"]]})
```

> [!tabs]
> [[42 Source Notes|Source]] [[42 Simple Notes|Simple]] [[42 Trainers|Trainers]] [[42 Derivations|Derivs]] **Flashcards** [[42 Practice Questions|Questions]] [[42 Exam Paper|Paper]] [[42 Definitions|Defs]] [[42 Equations|Eqns]] [[41 Flashcards|◀ 41]] [[43 Flashcards|43 ▶]]

# 42 · Inverse Kinematics · Flashcards

> [!lede]
> 27 flashcards for chapter 42. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Basics
#flashcards/oc/ch42/basics
What does inverse kinematics find?::Joint values θ that give a desired end-effector pose.
How many IK solutions can exist?::Zero, one, a finite number, or infinitely many.
Why use atan2 instead of atan?::atan2 gives the correct quadrant using the signs of both arguments.

## Planar 2R
#flashcards/oc/ch42/planar-2r
IK for θ₂ of a 2R arm?::cos θ₂ = (x² + y² − L₁² − L₂²)/(2L₁L₂).
IK for θ₁ of a 2R arm?::θ₁ = atan2(y, x) − atan2(L₂ sin θ₂, L₁ + L₂ cos θ₂).
How many solutions for a reachable interior point of a 2R arm?::Two (elbow up and elbow down).
When is a target unreachable for a 2R arm?::When |cos θ₂| > 1, i.e. outside |L₁ − L₂| ≤ r ≤ L₁ + L₂.
2R arm reachable radius range?::|L₁ − L₂| ≤ r ≤ L₁ + L₂.

## 6R arms
#flashcards/oc/ch42/6r-arms
What is kinematic decoupling?::Solve wrist-centre position with the first 3 joints, then orientation with the spherical wrist.
Maximum IK solutions of a PUMA-type 6R arm?::8.
Three binary choices giving 8 PUMA solutions?::Shoulder left/right, elbow up/down, wrist flip/no flip.

## Numerical IK
#flashcards/oc/ch42/numerical-ik
Newton–Raphson IK update?::θ ← θ + J†(θ) V_b.
What is V_b in numerical IK?::Body twist taking the current pose to the desired pose, from log(T_sb⁻¹ T_sd).
Pseudoinverse for a redundant (fat) Jacobian?::J† = Jᵀ(JJᵀ)⁻¹.
Pseudoinverse for a tall Jacobian?::J† = (JᵀJ)⁻¹Jᵀ.
What does the pseudoinverse minimise for redundant arms?::The norm of joint velocities.
Why does the initial guess matter?::Newton–Raphson converges to a nearby solution, or may fail far from one.
Inverse velocity kinematics?::θ̇ = J† V_d.

## Definitions
#flashcards/oc/ch42/definitions
Define: Inverse kinematics::Finding joint values for a desired end-effector pose.
Define: Elbow-up/elbow-down::The two IK solutions of a 2R arm for one target.
Define: Kinematic decoupling::Separating position and orientation IK using a spherical wrist.
Define: Newton–Raphson IK::Iterative IK using the Jacobian to reduce pose error.
Define: Pseudoinverse::Generalised inverse giving least-squares or minimum-norm solutions.
Define: Redundant robot::A robot with more joints than task dimensions.

## Equations
#flashcards/oc/ch42/equations
Write the equation: 2R inverse kinematics::$$\cos\theta_2 = \frac{x^2+y^2-L_1^2-L_2^2}{2L_1L_2},\quad \theta_1 = \text{atan2}(y,x) - \text{atan2}(L_2s_2, L_1+L_2c_2)$$
Write the equation: Newton–Raphson::$$\theta^{k+1} = \theta^k + J^\dagger(\theta^k)\mathcal V_b$$
Write the equation: Pseudoinverse::$$J^\dagger = J^T(JJ^T)^{-1}$$

> [!pagefoot]
> [[42 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
