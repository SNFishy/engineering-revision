---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 44
page: "derivations"
field: "robo"
tags: ["oc/ch44", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 44"]]})
```

> [!tabs]
> [[44 Source Notes|Source]] [[44 Simple Notes|Simple]] [[44 Trainers|Trainers]] **Derivs** [[44 Flashcards|Flashcards]] [[44 Practice Questions|Questions]] [[44 Exam Paper|Paper]] [[44 Definitions|Defs]] [[44 Equations|Eqns]] [[43 Derivations|◀ 43]] [[45 Derivations|45 ▶]]

# 44 · Dynamics of Open Chains · Derivations

> [!lede]
> Every derivation and method in chapter 44, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Pendulum from the Lagrangian

> [!given] Start
> Point mass m on a massless rod of length L, angle θ from vertical.

1. Kinetic energy $K = \tfrac12 mL^2\dot\theta^2$; potential $P = -mgL\cos\theta$.
2. $\mathcal L = K - P$; $\partial\mathcal L/\partial\dot\theta = mL^2\dot\theta$.
3. $\partial\mathcal L/\partial\theta = -mgL\sin\theta$.
4. $\tau = \frac{d}{dt}(mL^2\dot\theta) + mgL\sin\theta$.

> [!result] Result
> $\tau = mL^2\ddot\theta + mgL\sin\theta$

> [!pagefoot]
> [[44 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
