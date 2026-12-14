---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 47
page: "derivations"
field: "robo"
tags: ["oc/ch47", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 47"]]})
```

> [!tabs]
> [[47 Source Notes|Source]] [[47 Simple Notes|Simple]] [[47 Trainers|Trainers]] **Derivs** [[47 Flashcards|Flashcards]] [[47 Practice Questions|Questions]] [[47 Exam Paper|Paper]] [[47 Definitions|Defs]] [[47 Equations|Eqns]] [[46 Derivations|◀ 46]] [[48 Derivations|48 ▶]]

# 47 · Robot Control · Derivations

> [!lede]
> Every derivation and method in chapter 47, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Natural frequency and damping from PD gains

> [!given] Start
> Error dynamics $\ddot\theta_e + K_d\dot\theta_e + K_p\theta_e = 0$.

1. Compare with $\ddot x + 2\zeta\omega_n\dot x + \omega_n^2x = 0$.
2. Match: $\omega_n^2 = K_p$, so $\omega_n = \sqrt{K_p}$.
3. Match: $2\zeta\omega_n = K_d$.

> [!result] Result
> $\zeta = \dfrac{K_d}{2\sqrt{K_p}}$

> [!pagefoot]
> [[47 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
