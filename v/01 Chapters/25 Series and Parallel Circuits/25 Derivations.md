---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 25
page: "derivations"
field: "elec"
tags: ["oc/ch25", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 25"]]})
```

> [!tabs]
> [[25 Source Notes|Source]] [[25 Simple Notes|Simple]] [[25 Trainers|Trainers]] **Derivs** [[25 Flashcards|Flashcards]] [[25 Practice Questions|Questions]] [[25 Exam Paper|Paper]] [[25 Definitions|Defs]] [[25 Equations|Eqns]] [[24 Derivations|◀ 24]] [[26 Derivations|26 ▶]]

# 25 · Series and Parallel Circuits · Derivations

> [!lede]
> Every derivation and method in chapter 25, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Two resistors in parallel

> [!given] Start
> Resistors $R_1$ and $R_2$ share voltage $E$.

1. Branch currents: $I_1 = E/R_1$, $I_2 = E/R_2$.
2. Currents add: $I_T = E(1/R_1 + 1/R_2)$.
3. Total resistance $R_T = E/I_T = 1/(1/R_1 + 1/R_2)$.
4. Combine the fractions.

> [!result] Result
> $R_T = \dfrac{R_1R_2}{R_1 + R_2}$

> [!pagefoot]
> [[25 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
