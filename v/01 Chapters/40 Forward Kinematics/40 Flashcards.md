---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 40
page: "cards"
field: "robo"
tags: ["oc/ch40", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 40"]]})
```

> [!tabs]
> [[40 Source Notes|Source]] [[40 Simple Notes|Simple]] [[40 Trainers|Trainers]] [[40 Derivations|Derivs]] **Flashcards** [[40 Practice Questions|Questions]] [[40 Exam Paper|Paper]] [[40 Definitions|Defs]] [[40 Equations|Eqns]] [[39 Flashcards|◀ 39]] [[41 Flashcards|41 ▶]]

# 40 · Forward Kinematics · Flashcards

> [!lede]
> 26 flashcards for chapter 40. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Forward kinematics
#flashcards/oc/ch40/forward-kinematics
What does forward kinematics compute?::End-effector pose T from the joint values θ.
What is M in the PoE formula?::End-effector pose at the home configuration (all θ = 0).
Space-frame PoE formula?::T(θ) = e^{[S₁]θ₁} … e^{[Sₙ]θₙ} M.
Body-frame PoE formula?::T(θ) = M e^{[B₁]θ₁} … e^{[Bₙ]θₙ}.
Screw axis of a revolute joint?::S = (ω, −ω × q), with ω the unit axis and q a point on it.
Screw axis of a prismatic joint?::S = (0, v) with v the unit direction of motion.
Relation between body and space screw axes?::Bᵢ = [Ad_{M⁻¹}] Sᵢ.
In which configuration are screw axes defined for PoE?::The home (zero) configuration.
Planar 2R x-coordinate?::x = L₁cos θ₁ + L₂cos(θ₁ + θ₂).
Planar 2R y-coordinate?::y = L₁sin θ₁ + L₂sin(θ₁ + θ₂).
Advantage of PoE over D–H?::No link frames needed; uniform treatment of revolute and prismatic joints.
Four Denavit–Hartenberg parameters?::Link length a, link twist α, link offset d, joint angle θ.

## URDF
#flashcards/oc/ch40/urdf
What is URDF?::Universal Robot Description Format: an XML robot model used by ROS and simulators.
What does a URDF link contain?::Mass, inertia, visual and collision geometry.
What does a URDF joint contain?::Type, parent and child links, origin, axis, limits.
Can URDF describe closed chains?::No, only tree structures.

## Definitions
#flashcards/oc/ch40/definitions
Define: Forward kinematics::Computing end-effector pose from joint variables.
Define: Home configuration::The reference configuration where all joint variables are zero.
Define: Product of exponentials::FK formula multiplying matrix exponentials of joint screws.
Define: Screw axis::A normalised twist describing a joint's motion.
Define: Denavit–Hartenberg parameters::Four parameters per link describing frame-to-frame transforms.
Define: URDF::XML format describing robot links and joints.

## Equations
#flashcards/oc/ch40/equations
Write the equation: Space PoE::$$T(\theta) = e^{[\mathcal S_1]\theta_1}e^{[\mathcal S_2]\theta_2}\cdots e^{[\mathcal S_n]\theta_n}M$$
Write the equation: Body PoE::$$T(\theta) = M e^{[\mathcal B_1]\theta_1}\cdots e^{[\mathcal B_n]\theta_n}$$
Write the equation: Revolute screw axis::$$\mathcal S = \begin{bmatrix}\omega\\ -\omega\times q\end{bmatrix}$$
Write the equation: Planar 2R::$$x = L_1c_1 + L_2c_{12},\quad y = L_1s_1 + L_2s_{12}$$

> [!pagefoot]
> [[40 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
