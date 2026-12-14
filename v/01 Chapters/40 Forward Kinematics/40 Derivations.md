---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 40
page: "derivations"
field: "robo"
tags: ["oc/ch40", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 40"]]})
```

> [!tabs]
> [[40 Source Notes|Source]] [[40 Simple Notes|Simple]] [[40 Trainers|Trainers]] **Derivs** [[40 Flashcards|Flashcards]] [[40 Practice Questions|Questions]] [[40 Exam Paper|Paper]] [[40 Definitions|Defs]] [[40 Equations|Eqns]] [[39 Derivations|◀ 39]] [[41 Derivations|41 ▶]]

# 40 · Forward Kinematics · Derivations

> [!lede]
> Every derivation and method in chapter 40, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Planar 2R forward kinematics

> [!given] Start
> Two links of length $L_1$ and $L_2$ with joint angles $\theta_1$, $\theta_2$.

1. Elbow position: $(L_1\cos\theta_1, L_1\sin\theta_1)$.
2. Second link points at absolute angle $\theta_1 + \theta_2$.
3. Add the second link's components to the elbow.

> [!result] Result
> $x = L_1\cos\theta_1 + L_2\cos(\theta_1+\theta_2),\ y = L_1\sin\theta_1 + L_2\sin(\theta_1+\theta_2)$

> [!pagefoot]
> [[40 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
