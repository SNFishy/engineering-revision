---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 42
page: "derivations"
field: "robo"
tags: ["oc/ch42", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 42"]]})
```

> [!tabs]
> [[42 Source Notes|Source]] [[42 Simple Notes|Simple]] [[42 Trainers|Trainers]] **Derivs** [[42 Flashcards|Flashcards]] [[42 Practice Questions|Questions]] [[42 Exam Paper|Paper]] [[42 Definitions|Defs]] [[42 Equations|Eqns]] [[41 Derivations|◀ 41]] [[43 Derivations|43 ▶]]

# 42 · Inverse Kinematics · Derivations

> [!lede]
> Every derivation and method in chapter 42, step by step. Practise putting the steps in order in [[Build the Derivation]].

## 2R inverse kinematics for θ₂

> [!given] Start
> Target $(x, y)$ for links $L_1$, $L_2$.

1. Distance squared from base: $r^2 = x^2 + y^2$.
2. Cosine rule on the triangle: $r^2 = L_1^2 + L_2^2 + 2L_1L_2\cos\theta_2$.
3. Rearrange for cos θ₂.

> [!result] Result
> $\cos\theta_2 = \dfrac{x^2 + y^2 - L_1^2 - L_2^2}{2L_1L_2}$

> [!pagefoot]
> [[42 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
