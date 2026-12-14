---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 46
page: "cards"
field: "robo"
tags: ["oc/ch46", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 46"]]})
```

> [!tabs]
> [[46 Source Notes|Source]] [[46 Simple Notes|Simple]] [[46 Trainers|Trainers]] [[46 Derivations|Derivs]] **Flashcards** [[46 Practice Questions|Questions]] [[46 Exam Paper|Paper]] [[46 Definitions|Defs]] [[46 Equations|Eqns]] [[45 Flashcards|◀ 45]] [[47 Flashcards|47 ▶]]

# 46 · Motion Planning · Flashcards

> [!lede]
> 30 flashcards for chapter 46. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Basics
#flashcards/oc/ch46/basics
What is motion planning?::Finding a collision-free path or trajectory from start to goal under constraints.
Complete planner?::Finds a solution whenever one exists, and reports failure otherwise.
Resolution complete?::Complete down to the grid resolution.
Probabilistically complete?::Probability of finding an existing solution → 1 as samples increase.
Single-query vs multiple-query planning?::Single: one start/goal (RRT). Multiple: reuse a roadmap (PRM).

## Foundations
#flashcards/oc/ch46/foundations
What is a C-obstacle?::The set of configurations where the robot collides with an obstacle.
C-obstacle of a disc robot among polygons?::Obstacles grown by the disc radius (Minkowski sum).
A* cost function?::f(n) = g(n) + h(n): cost-to-come + heuristic cost-to-go.
When is A* optimal?::When the heuristic is admissible (never overestimates).
Dijkstra's algorithm relative to A*?::A* with h = 0.
Common admissible heuristic on a grid?::Euclidean (or Manhattan for 4-connected) distance to goal.

## Grids and sampling
#flashcards/oc/ch46/grids-and-sampling
Main drawback of grid methods?::Cost grows exponentially with C-space dimension.
RRT steps?::Sample random q, find nearest tree node, step toward q, add if collision-free.
What does RRT* add?::Rewiring for asymptotic optimality.
PRM steps?::Sample free configurations, connect neighbours with local planners, search the graph.
Why are sampling planners popular for arms?::They scale to high-dimensional C-spaces.

## Potential fields and smoothing
#flashcards/oc/ch46/potential-fields-and-smoothing
Potential field method?::Attractive potential to goal + repulsive from obstacles; follow negative gradient.
Main problem with potential fields?::Local minima where the robot gets stuck.
What is a navigation function?::A potential with a single minimum at the goal.
Why smooth a sampled path?::Remove unnecessary detours and jerky segments.

## Definitions
#flashcards/oc/ch46/definitions
Define: Motion planning::Computing a collision-free motion from start to goal.
Define: C-obstacle::Configurations in collision with an obstacle.
Define: Complete planner::A planner guaranteed to find a solution if one exists.
Define: Probabilistically complete::Success probability approaches one with more samples.
Define: A* search::Best-first graph search using cost-to-come plus a heuristic.
Define: RRT::Rapidly-exploring random tree sampling planner.
Define: PRM::Probabilistic roadmap sampling planner.
Define: Potential field::Artificial potential whose gradient guides the robot.

## Equations
#flashcards/oc/ch46/equations
Write the equation: A* evaluation::$$f(n) = g(n) + h(n)$$
Write the equation: Potential field::$$P(q) = P_{att}(q) + P_{rep}(q),\quad \dot q = -\nabla P(q)$$

> [!pagefoot]
> [[46 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
