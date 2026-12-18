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

## The motion planning problem
**Motion planning** finds a collision-free path from a start configuration to a goal, taking into account obstacles, joint limits and sometimes dynamics. It is easiest to think about in configuration space: each obstacle in the real world corresponds to a region of C-space (the **C-obstacle**) where the robot would collide. Planning becomes finding a path for a single point through the free part of C-space.

## Complete, resolution-complete and probabilistically complete
Planners are judged by whether they are guaranteed to find a path when one exists.
- **Complete** planners always do, but are usually too slow for robots with many joints.
- **Resolution-complete** planners, such as grid searches, find a path if one exists at the chosen grid resolution.
- **Probabilistically complete** planners, such as sampling methods, find a path with probability approaching one as they keep running.

## Grid and graph search
A simple approach divides C-space into a grid and searches it. **A\*** search explores the most promising cells first, using a cost-so-far plus an optimistic estimate of the remaining cost (a **heuristic**) such as straight-line distance. A* finds the shortest path on the grid, but the number of cells explodes as the number of joints grows.

## Sampling-based planners
For high-dimensional robots, **sampling** is more practical. A **probabilistic roadmap (PRM)** scatters random collision-free configurations, connects nearby ones with simple collision-free motions, and then searches the resulting graph. A **rapidly-exploring random tree (RRT)** grows a tree from the start towards random samples, quickly spreading through free space. Variants grow trees from both ends or keep improving the path (RRT*).

## Potential fields and optimisation
**Potential field** methods imagine the goal attracting the robot and obstacles repelling it, and move the robot downhill. They are fast and simple but can get stuck in **local minima**, where forces balance short of the goal. **Trajectory optimisation** methods start with a rough path and adjust it to reduce a cost such as length or effort while staying clear of obstacles.

## Smoothing
Paths from sampling planners are often jagged. **Shortcutting**, which repeatedly tries to replace a section of the path with a straight segment, and smoothing with splines make them more efficient and pleasant before a trajectory is applied.

> [!mistake] Common mistakes
> - Planning in workspace instead of C-space for arms.
> - Thinking potential fields always reach the goal.

> [!pagefoot]
> [[46 Source Notes|← Source notes]] [[46 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
