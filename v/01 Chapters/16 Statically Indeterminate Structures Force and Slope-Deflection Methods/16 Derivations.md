---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 16
page: "derivations"
field: "civil"
tags: ["oc/ch16", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] [[16 Simple Notes|Simple]] [[16 Trainers|Trainers]] **Derivs** [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] [[16 Equations|Eqns]] [[15 Derivations|◀ 15]] [[17 Derivations|17 ▶]]

# 16 · Statically Indeterminate Structures: Force and Slope-Deflection Methods · Derivations

> [!lede]
> Every derivation and method in chapter 16, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Propped cantilever by the force method

> [!given] Start
> A cantilever of length $L$ with a UDL $w$, propped at the free end.

1. Remove the prop to get the primary structure: a cantilever.
2. Tip deflection of the primary structure under the UDL: $\Delta_{10} = wL^4/8EI$ (down).
3. Tip deflection from a unit upward prop force: $f_{11} = L^3/3EI$.
4. Compatibility: $\Delta_{10} = f_{11}R$, so $wL^4/8EI = RL^3/3EI$.

> [!result] Result
> $R = \dfrac{3wL}{8}$

> [!pagefoot]
> [[16 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
