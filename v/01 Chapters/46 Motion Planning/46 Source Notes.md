---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 46
page: "source"
field: "robo"
title: "46 Motion Planning"
pdf_pages: [375, 424]
tags: ["oc/ch46", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 46"]]})
```

> [!tabs]
> **Source** [[46 Simple Notes|Simple]] [[46 Trainers|Trainers]] [[46 Derivations|Derivs]] [[46 Flashcards|Flashcards]] [[46 Practice Questions|Questions]] [[46 Exam Paper|Paper]] [[46 Definitions|Defs]] [[46 Equations|Eqns]] [[45 Source Notes|◀ 45]] [[47 Source Notes|47 ▶]]

# 46 · Motion Planning

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 46, "strip": true})
```

> [!hero] Chapter 46 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 375–424.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 46, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 46})
```

> [!toc]- Contents · 6 sections
> [[#10.1 Overview of motion planning|10.1]] [[#10.2 Foundations|10.2]] [[#10.3 Complete path planners|10.3]] [[#10.4 Grid methods|10.4]] [[#10.5 Sampling methods|10.5]] [[#10.6–10.8 Potential fields, optimisation, smoothing|10.6–10.8 Potential fields, optimisati…]]

## 10.1 Overview of motion planning

> [!sec]- Read 10.1
> Lynch and Park define the problem of finding collision-free motions. (PDF pp. 375–380)
> - **Motion planning**: find a path or trajectory from start to goal that avoids obstacles and respects constraints (joint limits, torque limits, nonholonomic constraints).
> - Planners are judged on **completeness** (finds a solution if one exists), **optimality**, and computational cost. Variants: path vs motion planning, online vs offline, single vs multiple queries, exact vs approximate.

## 10.2 Foundations

> [!sec]- Read 10.2
> - **Configuration-space obstacles**: obstacles mapped into C-space (C-obstacles); free space $\mathcal C_{free}$. For a disc robot among polygons, C-obstacles are obstacles grown by the robot's radius (Minkowski sum). (pp. 380–390)
> - Distance measurement and collision detection (e.g. bounding spheres) are core subroutines. Graphs and trees represent the free space.
> - **Graph search**: A* finds an optimal path on a graph using cost-to-come plus an admissible heuristic (never overestimates). Dijkstra is A* with zero heuristic. Breadth-first search is complete but not cost-optimal.

## 10.3 Complete path planners

> [!sec]- Read 10.3
> - Exact methods (e.g. visibility graphs for polygonal C-spaces) are complete but scale poorly with dimension. (pp. 390–391)

## 10.4 Grid methods

> [!sec]- Read 10.4
> - Discretise C-space into cells; search with A* or wavefront. **Resolution complete**. Cost grows exponentially with dimension. Multi-resolution grids (quadtrees) help. (pp. 391–400)

## 10.5 Sampling methods

> [!sec]- Read 10.5
> - **RRT** (rapidly-exploring random tree): sample a random configuration, find the nearest tree node, extend toward the sample by a step, add if collision-free. Bidirectional RRT grows trees from start and goal. RRT* rewires for asymptotic optimality.
> - **PRM** (probabilistic roadmap): sample many free configurations, connect nearby ones with collision-free local paths, then search the roadmap — good for multiple queries.
> - Sampling methods are **probabilistically complete**. (pp. 400–408)

## 10.6–10.8 Potential fields, optimisation, smoothing

> [!sec]- Read 10.6–10.8 Potential fields, optimisati…
> - **Virtual potential fields**: attractive potential to the goal plus repulsive potentials from obstacles; follow −∇P. Fast and reactive but can get stuck in **local minima**; navigation functions avoid this. (pp. 408–414)
> - **Nonlinear optimisation** refines trajectories by minimising cost subject to constraints. **Smoothing** shortens jerky paths from sampling planners. (pp. 414–416)

> [!pagefoot]
> [[46 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
