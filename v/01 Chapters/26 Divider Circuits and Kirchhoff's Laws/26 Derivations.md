---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 26
page: "derivations"
field: "elec"
tags: ["oc/ch26", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 26"]]})
```

> [!tabs]
> [[26 Source Notes|Source]] [[26 Simple Notes|Simple]] [[26 Trainers|Trainers]] **Derivs** [[26 Flashcards|Flashcards]] [[26 Practice Questions|Questions]] [[26 Exam Paper|Paper]] [[26 Definitions|Defs]] [[26 Equations|Eqns]] [[25 Derivations|◀ 25]] [[27 Derivations|27 ▶]]

# 26 · Divider Circuits and Kirchhoff's Laws · Derivations

> [!lede]
> Every derivation and method in chapter 26, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Voltage divider formula

> [!given] Start
> Resistors $R_1$ and $R_2$ in series across $E_T$.

1. Total resistance $R_T = R_1 + R_2$.
2. Current $I = E_T/R_T$.
3. Voltage across $R_2$: $E_2 = IR_2$.
4. Substitute $I$.

> [!result] Result
> $E_2 = E_T\dfrac{R_2}{R_1 + R_2}$

## Two-branch current divider

> [!given] Start
> $R_1$ and $R_2$ in parallel carry total current $I_T$.

1. Voltage across both: $E = I_T R_T = I_T\dfrac{R_1R_2}{R_1 + R_2}$.
2. Current in $R_1$: $I_1 = E/R_1$.
3. Substitute and cancel $R_1$.

> [!result] Result
> $I_1 = I_T\dfrac{R_2}{R_1 + R_2}$

> [!pagefoot]
> [[26 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
