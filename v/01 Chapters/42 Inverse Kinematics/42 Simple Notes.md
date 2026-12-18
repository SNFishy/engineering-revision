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

> [!mistake] Common mistakes
> - Using atan instead of atan2 (wrong quadrant).
> - Forgetting that |cos θ₂| > 1 means the target is unreachable.

> [!pagefoot]
> [[42 Source Notes|← Source notes]] [[42 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
