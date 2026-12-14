---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 46
page: "defs"
field: "robo"
tags: ["oc/ch46", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 46"]]})
```

> [!tabs]
> [[46 Source Notes|Source]] [[46 Simple Notes|Simple]] [[46 Trainers|Trainers]] [[46 Derivations|Derivs]] [[46 Flashcards|Flashcards]] [[46 Practice Questions|Questions]] [[46 Exam Paper|Paper]] **Defs** [[46 Equations|Eqns]] [[45 Definitions|◀ 45]] [[47 Definitions|47 ▶]]

# 46 · Motion Planning · Definitions

> [!lede]
> Chapter 46: Motion Planning

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Motion planning
Computing a collision-free motion from start to goal.

### C-obstacle
Configurations in collision with an obstacle.

### Complete planner
A planner guaranteed to find a solution if one exists.

### Probabilistically complete
Success probability approaches one with more samples.

### A* search
Best-first graph search using cost-to-come plus a heuristic.

### RRT
Rapidly-exploring random tree sampling planner.

### PRM
Probabilistic roadmap sampling planner.

### Potential field
Artificial potential whose gradient guides the robot.
