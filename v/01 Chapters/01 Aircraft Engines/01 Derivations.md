---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 1
page: "derivations"
field: "mech"
tags: ["oc/ch01", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> [[01 Source Notes|Source]] [[01 Simple Notes|Simple]] [[01 Trainers|Trainers]] **Derivs** [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] [[01 Equations|Eqns]] [[02 Derivations|2 ▶]]

# 1 · Aircraft Engines · Derivations

> [!lede]
> Every derivation and method in chapter 1, step by step. Practise putting the steps in order in [[Build the Derivation]].

## PLANK indicated horsepower

> [!given] Start
> A four-stroke engine: mean effective pressure $P$ (psi), stroke $L$ (ft), piston area $A$ (in²), $K$ cylinders, rpm $n$.

1. Force on one piston during the power stroke: $F = PA$ (lbf).
2. Work per power stroke: $W = FL = PLA$ (ft·lbf).
3. Each cylinder fires once every two revolutions, so $N = n/2$ power strokes per minute per cylinder.
4. Work per minute for all cylinders: $PLANK$ ft·lbf/min.
5. One horsepower is 33 000 ft·lbf/min, so divide by 33 000.

> [!result] Result
> $\text{ihp} = \dfrac{PLANK}{33\,000}$

## Turbine thrust from momentum

> [!given] Start
> Air of weight flow $W_a$ (lb/s) enters at velocity $V_1$ and leaves at $V_2$.

1. Mass flow $\dot m = W_a/g$.
2. Newton's second law: force = rate of change of momentum.
3. Momentum per second leaving minus entering: $\dot m(V_2 - V_1)$.
4. The reaction on the engine is forward thrust of the same size.

> [!result] Result
> $F = \dfrac{W_a}{g}(V_2 - V_1)$

> [!pagefoot]
> [[01 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
