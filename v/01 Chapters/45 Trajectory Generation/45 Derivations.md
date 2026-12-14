---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 45
page: "derivations"
field: "robo"
tags: ["oc/ch45", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 45"]]})
```

> [!tabs]
> [[45 Source Notes|Source]] [[45 Simple Notes|Simple]] [[45 Trainers|Trainers]] **Derivs** [[45 Flashcards|Flashcards]] [[45 Practice Questions|Questions]] [[45 Exam Paper|Paper]] [[45 Definitions|Defs]] [[45 Equations|Eqns]] [[44 Derivations|◀ 44]] [[46 Derivations|46 ▶]]

# 45 · Trajectory Generation · Derivations

> [!lede]
> Every derivation and method in chapter 45, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Peak speed of a cubic time scaling

> [!given] Start
> $s(t) = 3(t/T)^2 - 2(t/T)^3$.

1. Differentiate: $\dot s = 6t/T^2 - 6t^2/T^3$.
2. Peak at the midpoint where $\ddot s = 0$: $t = T/2$.
3. Substitute: $\dot s = 3/T - 1.5/T$.

> [!result] Result
> $\dot s_{max} = \dfrac{1.5}{T}$

> [!pagefoot]
> [[45 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
