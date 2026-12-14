---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 17
page: "derivations"
field: "civil"
tags: ["oc/ch17", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] [[17 Trainers|Trainers]] **Derivs** [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Derivations|◀ 16]] [[18 Derivations|18 ▶]]

# 17 · Matrix Structural Analysis and the Finite Element Method · Derivations

> [!lede]
> Every derivation and method in chapter 17, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Truss member force from nodal displacements

> [!given] Start
> A truss element at angle θ ($c = \cos\theta$, $s = \sin\theta$) has end displacements $(u_1, v_1)$ and $(u_2, v_2)$.

1. Axial displacement of each end: $c u + s v$.
2. Extension: $\delta = c(u_2 - u_1) + s(v_2 - v_1)$.
3. Strain $\delta/L$, stress $E\delta/L$.
4. Force = stress × area.

> [!result] Result
> $N = \dfrac{AE}{L}[c(u_2 - u_1) + s(v_2 - v_1)]$

> [!pagefoot]
> [[17 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
