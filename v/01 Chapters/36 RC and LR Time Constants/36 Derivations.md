---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 36
page: "derivations"
field: "elec"
tags: ["oc/ch36", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 36"]]})
```

> [!tabs]
> [[36 Source Notes|Source]] [[36 Simple Notes|Simple]] [[36 Trainers|Trainers]] **Derivs** [[36 Flashcards|Flashcards]] [[36 Practice Questions|Questions]] [[36 Exam Paper|Paper]] [[36 Definitions|Defs]] [[36 Equations|Eqns]] [[35 Derivations|◀ 35]] [[37 Derivations|37 ▶]]

# 36 · RC and L/R Time Constants · Derivations

> [!lede]
> Every derivation and method in chapter 36, step by step. Practise putting the steps in order in [[Build the Derivation]].

## RC charging curve

> [!given] Start
> A capacitor $C$ starts uncharged and charges through $R$ from a supply $V$.

1. KVL: $V = iR + v_C$ with $i = C\,dv_C/dt$.
2. So $RC\,dv_C/dt = V - v_C$.
3. Separate and integrate: $\ln(V - v_C) = -t/RC + k$.
4. With $v_C = 0$ at $t = 0$: $V - v_C = Ve^{-t/RC}$.

> [!result] Result
> $v_C = V(1 - e^{-t/RC})$

> [!pagefoot]
> [[36 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
