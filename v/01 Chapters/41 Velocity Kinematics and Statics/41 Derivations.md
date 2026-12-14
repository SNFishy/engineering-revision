---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 41
page: "derivations"
field: "robo"
tags: ["oc/ch41", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 41"]]})
```

> [!tabs]
> [[41 Source Notes|Source]] [[41 Simple Notes|Simple]] [[41 Trainers|Trainers]] **Derivs** [[41 Flashcards|Flashcards]] [[41 Practice Questions|Questions]] [[41 Exam Paper|Paper]] [[41 Definitions|Defs]] [[41 Equations|Eqns]] [[40 Derivations|◀ 40]] [[42 Derivations|42 ▶]]

# 41 · Velocity Kinematics and Statics · Derivations

> [!lede]
> Every derivation and method in chapter 41, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Determinant of the 2R Jacobian

> [!given] Start
> $J = \begin{bmatrix}-L_1s_1-L_2s_{12} & -L_2s_{12}\\ L_1c_1+L_2c_{12} & L_2c_{12}\end{bmatrix}$

1. $\det J = (-L_1s_1 - L_2s_{12})L_2c_{12} + L_2s_{12}(L_1c_1 + L_2c_{12})$.
2. The $L_2^2$ terms cancel.
3. Left with $L_1L_2(s_{12}c_1 - s_1c_{12})$.
4. Use $\sin(a - b)$: $s_{12}c_1 - s_1c_{12} = \sin\theta_2$.

> [!result] Result
> $\det J = L_1L_2\sin\theta_2$

> [!pagefoot]
> [[41 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
