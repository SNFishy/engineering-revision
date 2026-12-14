---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 41
page: "cards"
field: "robo"
tags: ["oc/ch41", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 41"]]})
```

> [!tabs]
> [[41 Source Notes|Source]] [[41 Simple Notes|Simple]] [[41 Trainers|Trainers]] [[41 Derivations|Derivs]] **Flashcards** [[41 Practice Questions|Questions]] [[41 Exam Paper|Paper]] [[41 Definitions|Defs]] [[41 Equations|Eqns]] [[40 Flashcards|◀ 40]] [[42 Flashcards|42 ▶]]

# 41 · Velocity Kinematics and Statics · Flashcards

> [!lede]
> 30 flashcards for chapter 41. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Jacobian
#flashcards/oc/ch41/jacobian
What does the Jacobian map?::Joint velocities θ̇ to end-effector twist V = J(θ)θ̇.
What is column i of the space Jacobian?::Screw axis of joint i expressed in the space frame at the current configuration.
First column of the space Jacobian?::S₁ (unchanged by joint motion).
Relation between body and space Jacobians?::J_b = [Ad_Tbs] J_s.
Planar 2R Jacobian entry J₁₁?::−L₁sin θ₁ − L₂sin(θ₁ + θ₂).
Planar 2R Jacobian entry J₂₂?::L₂cos(θ₁ + θ₂).
Analytic vs geometric Jacobian?::Analytic differentiates minimal pose coordinates; geometric maps to twists.

## Statics
#flashcards/oc/ch41/statics
Joint torques to resist an end-effector wrench?::τ = Jᵀ(θ) F.
Where does τ = JᵀF come from?::Power balance: τᵀθ̇ = Fᵀ V.

## Singularities
#flashcards/oc/ch41/singularities
What is a kinematic singularity?::A configuration where J loses rank.
det J of a planar 2R arm?::L₁L₂ sin θ₂.
When is a planar 2R arm singular?::θ₂ = 0 (straight) or π (folded back).
What is a wrist singularity?::When two wrist joint axes become aligned.
Effect of approaching a singularity?::Very large joint speeds may be needed for modest end-effector speeds.
Force behaviour at a singularity?::The arm can resist forces in the lost direction without joint torque.

## Manipulability
#flashcards/oc/ch41/manipulability
What is the manipulability ellipsoid?::The set of end-effector velocities from unit-norm joint velocities, shaped by JJᵀ.
Lengths of ellipsoid axes?::√λᵢ of JJᵀ.
Isotropic configuration?::Ellipsoid is a sphere/circle: ratio of axes = 1.
Force ellipsoid matrix?::(JJᵀ)⁻¹.
Manipulability volume measure?::√det(JJᵀ).

## Definitions
#flashcards/oc/ch41/definitions
Define: Jacobian::Matrix mapping joint velocities to end-effector velocity.
Define: Space Jacobian::Jacobian whose columns are joint screws in the space frame.
Define: Body Jacobian::Jacobian expressed in the end-effector frame.
Define: Statics relation::τ = JᵀF linking end-effector wrenches to joint torques.
Define: Kinematic singularity::Configuration where the Jacobian loses rank.
Define: Manipulability ellipsoid::Ellipsoid of achievable end-effector velocities for unit joint speeds.

## Equations
#flashcards/oc/ch41/equations
Write the equation: Velocity kinematics::$$\mathcal V = J(\theta)\dot\theta$$
Write the equation: Statics::$$\tau = J^T(\theta)\mathcal F$$
Write the equation: Planar 2R Jacobian::$$J = \begin{bmatrix}-L_1s_1 - L_2s_{12} & -L_2s_{12}\\ L_1c_1 + L_2c_{12} & L_2c_{12}\end{bmatrix},\quad \det J = L_1L_2 s_2$$
Write the equation: Manipulability::$$\mu_1 = \sqrt{\frac{\lambda_{max}}{\lambda_{min}}},\quad \mu_3 = \sqrt{\det(JJ^T)}$$

> [!pagefoot]
> [[41 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
