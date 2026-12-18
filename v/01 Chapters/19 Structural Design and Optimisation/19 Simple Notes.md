---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 19
page: "simple"
field: "civil"
tags: ["oc/ch19", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] **Simple** [[19 Trainers|Trainers]] [[19 Derivations|Derivs]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Simple Notes|◀ 18]] [[20 Simple Notes|20 ▶]]

# 19 · Structural Design and Optimisation (simple)

> [!lede]
> Notes for chapter 19 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 19, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 19, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 19})
```

> [!oneline] In one sentence
> Optimum design minimises an objective (usually weight) by changing design variables while satisfying stress, deflection and buckling constraints, using gradient methods or genetic algorithms.

## Problem set-up (8.1–8.2)
- [[19 Definitions#Design variable|Design variables]] x, [[19 Definitions#Objective function|objective]] f(x), [[19 Definitions#Constraint|constraints]] g(x) ≤ 0.
- [[19 Definitions#Feasible design|Feasible]] = all constraints met; [[19 Definitions#Active constraint|active]] = g = 0 at optimum.

## NLP (8.3)
- [[19 Definitions#Kuhn–Tucker conditions|Kuhn–Tucker]]: ∇f + Σλ∇g = 0, λ ≥ 0, λg = 0.
- Steepest descent, Newton, penalty functions, SQP.

## Genetic algorithms (8.4)
- Population → fitness → selection → crossover → mutation. Good for discrete catalogues, no gradients.

## Types of structural optimisation (8.7)
- [[19 Definitions#Sizing optimisation|Sizing]] (sections), [[19 Definitions#Shape optimisation|shape]] (geometry), [[19 Definitions#Topology optimisation|topology]] (where material goes).
- Fully stressed design: resize $A_{new} = A_{old}\,\sigma/\sigma_{allow}$.

> [!mistake] Common mistakes
> - Confusing objective and constraint (weight is the objective; stress is a constraint).
> - Assuming GA results are the global optimum — they are good, not guaranteed.

> [!pagefoot]
> [[19 Source Notes|← Source notes]] [[19 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
