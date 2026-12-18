---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 38
page: "simple"
field: "robo"
tags: ["oc/ch38", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 38"]]})
```

> [!tabs]
> [[38 Source Notes|Source]] **Simple** [[38 Trainers|Trainers]] [[38 Derivations|Derivs]] [[38 Flashcards|Flashcards]] [[38 Practice Questions|Questions]] [[38 Exam Paper|Paper]] [[38 Definitions|Defs]] [[38 Equations|Eqns]] [[37 Simple Notes|◀ 37]] [[39 Simple Notes|39 ▶]]

# 38 · Configuration Space (simple)

> [!lede]
> Notes for chapter 38 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 38, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 38, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 38})
```

> [!oneline] In one sentence
> Degrees of freedom count the numbers needed to describe a configuration, found with Grübler's formula, and the C-space's shape (topology) and constraints decide what motions are possible.

## Rigid-body dof (2.1)
- Planar body 3 dof; spatial body 6 dof. dof = freedoms − independent constraints.

## Grübler (2.2)
- $\text{dof} = m(N-1-J) + \sum f_i$, m = 3 planar, 6 spatial. N counts ground.
- Four-bar: 3(4−1−4)+4 = 1.

## Topology (2.3)
- [[38 Definitions#Topology|Topology]]: ℝ, S¹, T², S². 2R arm C-space = torus.
- Explicit (minimal coordinates) vs implicit (constrained embedding).

## Constraints (2.4)
- [[38 Definitions#Holonomic constraint|Holonomic]]: reduce C-space dimension. [[38 Definitions#Nonholonomic constraint|Nonholonomic]]: restrict velocities only (car, rolling disk).

## Task space and workspace (2.5)
- [[38 Definitions#Workspace|Workspace]] = reachable end-effector configurations.

> [!mistake] Common mistakes
> - Forgetting to count the ground as a link in N.
> - Assuming Grübler's count is always exact — redundant constraints can raise dof.

> [!pagefoot]
> [[38 Source Notes|← Source notes]] [[38 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
