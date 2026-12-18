---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 46
page: "simple"
field: "robo"
tags: ["oc/ch46", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 46"]]})
```

> [!tabs]
> [[46 Source Notes|Source]] **Simple** [[46 Trainers|Trainers]] [[46 Derivations|Derivs]] [[46 Flashcards|Flashcards]] [[46 Practice Questions|Questions]] [[46 Exam Paper|Paper]] [[46 Definitions|Defs]] [[46 Equations|Eqns]] [[45 Simple Notes|◀ 45]] [[47 Simple Notes|47 ▶]]

# 46 · Motion Planning (simple)

> [!lede]
> Notes for chapter 46 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 46, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 46, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 46})
```

> [!oneline] In one sentence
> Motion planning finds collision-free paths in C-space using grids with A*, sampling methods (RRT, PRM), potential fields, or optimisation, trading completeness for speed.

## Foundations (10.1–10.2)
- [[46 Definitions#C-obstacle|C-obstacles]]; free space $\mathcal C_{free}$. Disc robot → grow obstacles by radius.
- [[46 Definitions#A* search|A*]]: f = g + h, h admissible ⇒ optimal.
- [[46 Definitions#Complete planner|Complete]] / resolution complete / [[46 Definitions#Probabilistically complete|probabilistically complete]].

## Grid (10.4)
- Discretise and search; exponential in dimension.

## Sampling (10.5)
- [[46 Definitions#RRT|RRT]]: sample, nearest, extend. [[46 Definitions#PRM|PRM]]: roadmap for many queries.

## Fields and smoothing (10.6–10.8)
- [[46 Definitions#Potential field|Potential field]]: follow −∇P; local minima risk.
- Optimise and smooth sampled paths.

> [!mistake] Common mistakes
> - Planning in workspace instead of C-space for arms.
> - Thinking potential fields always reach the goal.

> [!pagefoot]
> [[46 Source Notes|← Source notes]] [[46 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
