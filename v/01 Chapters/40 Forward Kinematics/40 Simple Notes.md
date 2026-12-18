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

> [!mistake] Common mistakes
> - Using the axis location after motion instead of at home.
> - Sign of v: it is −ω × q, not ω × q.

> [!pagefoot]
> [[40 Source Notes|← Source notes]] [[40 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
