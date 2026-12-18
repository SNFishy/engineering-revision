---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 40
page: "simple"
field: "robo"
tags: ["oc/ch40", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 40"]]})
```

> [!tabs]
> [[40 Source Notes|Source]] **Simple** [[40 Trainers|Trainers]] [[40 Derivations|Derivs]] [[40 Flashcards|Flashcards]] [[40 Practice Questions|Questions]] [[40 Exam Paper|Paper]] [[40 Definitions|Defs]] [[40 Equations|Eqns]] [[39 Simple Notes|◀ 39]] [[41 Simple Notes|41 ▶]]

# 40 · Forward Kinematics (simple)

> [!lede]
> Notes for chapter 40 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 40, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 40, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 40})
```

> [!oneline] In one sentence
> Forward kinematics multiplies one matrix exponential per joint onto the home pose: T(θ) = e^{[S₁]θ₁}…e^{[Sₙ]θₙ}M.

## PoE recipe (4.1)
1. Choose [[40 Definitions#Home configuration|home]] (θ = 0) and find **M**.
2. For each joint: revolute ω = axis, v = −ω × q; prismatic ω = 0, v = direction.
3. [[40 Definitions#Product of exponentials|Space PoE]] $T = e^{[\mathcal S_1]\theta_1}\cdots M$; body PoE $T = M e^{[\mathcal B_1]\theta_1}\cdots$.

## Planar 2R check
- $x = L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2)$, $y = L_1\sin\theta_1 + L_2\sin(\theta_1+\theta_2)$.

## URDF (4.2)
- [[40 Definitions#URDF|URDF]] XML: links (inertia, geometry) + joints (type, parent, child, axis, limits). Trees only.

## The forward kinematics problem
**Forward kinematics** answers the question: given the joint angles (and slider positions), where is the end-effector and how is it oriented? The answer is a homogeneous transformation T(θ) from the base frame to the end-effector frame. Forward kinematics is always straightforward to compute: there is exactly one answer for each set of joint values.

## A simple planar example
For a two-link planar arm with link lengths L₁ and L₂ and joint angles θ₁ and θ₂, the tip is at x = L₁cos θ₁ + L₂cos(θ₁ + θ₂) and y = L₁sin θ₁ + L₂sin(θ₁ + θ₂). Notice that the second link's angle adds to the first, because the second joint rides on the first link.

*Worked example.* With L₁ = L₂ = 1 m, θ₁ = 90° and θ₂ = −90°, the first link points straight up and the second points right: x = 0 + 1 = 1, y = 1 + 0 = 1. The tip is at (1, 1).

## Denavit–Hartenberg parameters
A traditional way to describe a robot is the **Denavit–Hartenberg (D-H)** convention. Frames are attached to each link according to fixed rules, and each joint is described by four numbers: link length, link twist, link offset and joint angle. Multiplying the transforms built from these parameters gives the forward kinematics. D-H is compact but the frame rules are fiddly and there are several variants, which leads to mistakes.

## The product of exponentials formula
The **product of exponentials (PoE)** formula is a cleaner alternative. You only need two things: the end-effector's pose M when all joints are at zero, and the **screw axis** Sᵢ of each joint, described in the base frame when the robot is at its zero position. Then T(θ) = e^[S₁]θ₁ e^[S₂]θ₂ ... e^[Sₙ]θₙ M. Each exponential describes how the robot beyond that joint moves when the joint turns. No intermediate link frames are needed. The same formula can be written with screw axes in the end-effector frame, with M placed first.

## Why it matters
Forward kinematics is used constantly: to display where the robot is, to check for collisions, as the basis of the Jacobian and inverse kinematics, and in simulation. Getting the zero position and screw axes right, and checking them with a couple of easy configurations like the example above, prevents errors that would otherwise propagate into everything else.

> [!mistake] Common mistakes
> - Using the axis location after motion instead of at home.
> - Sign of v: it is −ω × q, not ω × q.

> [!pagefoot]
> [[40 Source Notes|← Source notes]] [[40 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
