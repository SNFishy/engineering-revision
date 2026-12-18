---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 42
page: "simple"
field: "robo"
tags: ["oc/ch42", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 42"]]})
```

> [!tabs]
> [[42 Source Notes|Source]] **Simple** [[42 Trainers|Trainers]] [[42 Derivations|Derivs]] [[42 Flashcards|Flashcards]] [[42 Practice Questions|Questions]] [[42 Exam Paper|Paper]] [[42 Definitions|Defs]] [[42 Equations|Eqns]] [[41 Simple Notes|◀ 41]] [[43 Simple Notes|43 ▶]]

# 42 · Inverse Kinematics (simple)

> [!lede]
> Notes for chapter 42 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 42, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 42, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 42})
```

> [!oneline] In one sentence
> Inverse kinematics finds the joint angles for a desired pose, analytically (law of cosines, atan2, wrist decoupling) or numerically (Newton–Raphson with the Jacobian pseudoinverse).

## Analytic (6.1)
- 2R: $\cos\theta_2 = \frac{x^2+y^2-L_1^2-L_2^2}{2L_1L_2}$ → two solutions ([[42 Definitions#Elbow-up/elbow-down|elbow up/down]]).
- $\theta_1 = \text{atan2}(y,x) - \text{atan2}(L_2s_2, L_1+L_2c_2)$.
- 6R with spherical wrist: [[42 Definitions#Kinematic decoupling|decouple]] position and orientation; up to 8 solutions.

## Numerical (6.2–6.3)
- [[42 Definitions#Newton–Raphson IK|Newton–Raphson]]: $\theta \leftarrow \theta + J^\dagger\mathcal V_b$.
- [[42 Definitions#Pseudoinverse|Pseudoinverse]] $J^\dagger = J^T(JJ^T)^{-1}$ for redundant arms.

## The inverse problem
**Inverse kinematics (IK)** asks the opposite of forward kinematics: given where we want the end-effector to be, what joint angles achieve it? This is what a robot needs to do most of the time, because tasks are described in terms of the tool, not the joints. Unlike forward kinematics, IK can have **no solution** (the target is out of reach), **one**, **several** or even **infinitely many** (for redundant robots).

## Analytic solutions
For simple or specially designed robots, IK can be solved with geometry and trigonometry. For the two-link planar arm, the cosine rule gives the elbow angle: cos θ₂ = (x² + y² − L₁² − L₂²)/(2L₁L₂). Two values of θ₂ (positive and negative) correspond to **elbow-up** and **elbow-down** solutions, each with its own θ₁. Many six-axis industrial robots have a **spherical wrist** (the last three joint axes meet at a point), which splits the problem into positioning the wrist centre with the first three joints and orienting the tool with the last three, each solvable in closed form. These robots can have up to eight solutions for one tool pose.

*Worked example.* With L₁ = L₂ = 1 and target (1, 1): cos θ₂ = (1 + 1 − 1 − 1)/2 = 0, so θ₂ = ±90°. Taking θ₂ = −90° gives θ₁ = 90°, matching the forward kinematics example in the previous chapter.

## Numerical solutions
For general robots, IK is solved numerically using the **Newton–Raphson** method. Start with a guess for the joint angles, compute where that puts the tool with forward kinematics, find the error to the target, and use the Jacobian to work out a joint change that reduces the error: Δθ = J⁻¹ × error (or the **pseudoinverse** J† when J is not square). Repeat until the error is tiny. The method converges quickly when the guess is close, but can fail or jump to a different solution if the guess is poor or the path passes near a singularity.

## Choosing among solutions
When there are several solutions, the robot must choose one: usually the one closest to its current configuration, so it does not swing violently, or one that avoids joint limits and obstacles. Robot programmers often specify the desired "configuration" (elbow up, wrist flipped and so on) to remove ambiguity.

> [!mistake] Common mistakes
> - Using atan instead of atan2 (wrong quadrant).
> - Forgetting that |cos θ₂| > 1 means the target is unreachable.

> [!pagefoot]
> [[42 Source Notes|← Source notes]] [[42 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
