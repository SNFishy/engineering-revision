---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 30
page: "derivations"
field: "elec"
tags: ["oc/ch30", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 30"]]})
```

> [!tabs]
> [[30 Source Notes|Source]] [[30 Simple Notes|Simple]] [[30 Trainers|Trainers]] **Derivs** [[30 Flashcards|Flashcards]] [[30 Practice Questions|Questions]] [[30 Exam Paper|Paper]] [[30 Definitions|Defs]] [[30 Equations|Eqns]] [[29 Derivations|◀ 29]] [[31 Derivations|31 ▶]]

# 30 · DC Network Analysis · Derivations

> [!lede]
> Every derivation and method in chapter 30, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Maximum power transfer

> [!given] Start
> A Thévenin source $E_{Th}$ with $R_{Th}$ drives load $R_L$.

1. Current $I = E_{Th}/(R_{Th} + R_L)$.
2. Load power $P = I^2R_L = E_{Th}^2R_L/(R_{Th} + R_L)^2$.
3. Set $dP/dR_L = 0$: $(R_{Th} + R_L)^2 - 2R_L(R_{Th} + R_L) = 0$.
4. Simplify: $R_{Th} + R_L = 2R_L$.

> [!result] Result
> $R_L = R_{Th}$, giving $P_{max} = \dfrac{E_{Th}^2}{4R_{Th}}$

> [!pagefoot]
> [[30 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
