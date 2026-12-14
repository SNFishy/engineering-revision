---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 49
page: "derivations"
field: "robo"
tags: ["oc/ch49", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 49"]]})
```

> [!tabs]
> [[49 Source Notes|Source]] [[49 Simple Notes|Simple]] [[49 Trainers|Trainers]] **Derivs** [[49 Flashcards|Flashcards]] [[49 Practice Questions|Questions]] [[49 Exam Paper|Paper]] [[49 Definitions|Defs]] [[49 Equations|Eqns]] [[48 Derivations|◀ 48]] [[50 Derivations|50 ▶]]

# 49 · Wheeled Mobile Robots · Derivations

> [!lede]
> Every derivation and method in chapter 49, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Diff-drive forward speed and turn rate

> [!given] Start
> Wheel radius $r$, half-separation $d$, wheel speeds $u_R$, $u_L$.

1. Wheel rim speeds are $ru_R$ and $ru_L$.
2. Body speed is their average: $v = \tfrac r2(u_R + u_L)$.
3. Turn rate is their difference over the full track $2d$.

> [!result] Result
> $\omega = \dfrac{r}{2d}(u_R - u_L)$

> [!pagefoot]
> [[49 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
