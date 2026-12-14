---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 15
page: "derivations"
field: "civil"
tags: ["oc/ch15", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] [[15 Simple Notes|Simple]] [[15 Trainers|Trainers]] **Derivs** [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Derivations|◀ 14]] [[16 Derivations|16 ▶]]

# 15 · Deflections and Energy Methods · Derivations

> [!lede]
> Every derivation and method in chapter 15, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Cantilever tip deflection under a point load

> [!given] Start
> A cantilever of length $L$, fixed at $x = 0$, carries $P$ at its tip.

1. Moment at $x$: $M = -P(L - x)$.
2. $EIv'' = -P(L - x)$.
3. Integrate: $EIv' = -P(Lx - x^2/2) + C_1$, with $v'(0) = 0$ so $C_1 = 0$.
4. Integrate again: $EIv = -P(Lx^2/2 - x^3/6) + C_2$, with $v(0) = 0$ so $C_2 = 0$.
5. At $x = L$: $EIv = -P(L^3/2 - L^3/6) = -PL^3/3$.

> [!result] Result
> $\delta_{tip} = \dfrac{PL^3}{3EI}$

## Unit load method for a truss

> [!given] Start
> Real member forces $N$ from the loads; a unit load at the joint where deflection is wanted gives forces $n$.

1. Each member stretches by $NL/AE$ under the real loads.
2. The unit-load forces do virtual work $n \times NL/AE$ in each member.
3. Total internal virtual work: $\sum nNL/AE$.
4. External virtual work: $1 \times \Delta$.

> [!result] Result
> $\Delta = \sum \dfrac{NnL}{AE}$

> [!pagefoot]
> [[15 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
