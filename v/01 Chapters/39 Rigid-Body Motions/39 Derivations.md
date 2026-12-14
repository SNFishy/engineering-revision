---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 39
page: "derivations"
field: "robo"
tags: ["oc/ch39", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 39"]]})
```

> [!tabs]
> [[39 Source Notes|Source]] [[39 Simple Notes|Simple]] [[39 Trainers|Trainers]] **Derivs** [[39 Flashcards|Flashcards]] [[39 Practice Questions|Questions]] [[39 Exam Paper|Paper]] [[39 Definitions|Defs]] [[39 Equations|Eqns]] [[38 Derivations|◀ 38]] [[40 Derivations|40 ▶]]

# 39 · Rigid-Body Motions · Derivations

> [!lede]
> Every derivation and method in chapter 39, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Inverse of a homogeneous transform

> [!given] Start
> $T = \begin{bmatrix}R & p\\0 & 1\end{bmatrix}$ maps body coordinates to space: $x_s = Rx_b + p$.

1. Subtract p: $x_s - p = Rx_b$.
2. Multiply by $R^T$ (since $R^{-1} = R^T$): $x_b = R^Tx_s - R^Tp$.
3. Write as a transform.

> [!result] Result
> $T^{-1} = \begin{bmatrix}R^T & -R^Tp\\0 & 1\end{bmatrix}$

> [!pagefoot]
> [[39 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
