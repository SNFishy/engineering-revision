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

## Configuration and degrees of freedom
The **configuration** of a robot is a complete description of where every point on it is. The minimum number of numbers needed to describe the configuration is the robot's **degrees of freedom (dof)**. The set of all possible configurations is the **configuration space** (C-space).

A rigid body moving in a plane has 3 dof (two positions and an angle). A rigid body moving freely in space has 6 dof (three positions and three orientation angles). A robot arm with six revolute joints in series typically has 6 dof, enough to put its end-effector at any position and orientation within its reach.

## Grübler's formula
To count the dof of a mechanism, start with the freedom of all the bodies and subtract the freedom removed by the joints. **Grübler's formula** does this: dof = m(N − 1 − J) + Σfᵢ, where m is 3 for planar and 6 for spatial mechanisms, N is the number of links including the ground, J is the number of joints, and fᵢ is the freedom each joint allows (1 for revolute and prismatic joints, 3 for a spherical joint).

*Worked example.* A planar four-bar linkage has N = 4 links (including ground) and J = 4 revolute joints, each with f = 1. dof = 3(4 − 1 − 4) + 4 = 1. One motor is enough to drive it, which is why four-bar linkages are so common in machines. Grübler's formula can be wrong for special geometries where constraints are not independent, so always sanity-check the answer.

## The shape of configuration space
C-space is not always a flat space like a sheet of paper. A single revolute joint's angle wraps around a circle: 0° and 360° are the same. Two revolute joints give a C-space shaped like a torus (a doughnut). The **topology** of C-space matters when planning motions, because a path that looks long in one representation may be short going "the other way round".

## Task space and workspace
**Task space** is the space in which the job is described, for example the position of a pen tip on paper. The **workspace** is the set of end-effector positions the robot can actually reach. A robot may have more joints than a task needs: such a robot is **redundant** and can reach the same tool position in many ways, which helps it avoid obstacles.

## Constraints
**Holonomic constraints** restrict the configuration directly, like the loop of a four-bar linkage. **Nonholonomic constraints** restrict velocities without reducing the reachable configurations, like a car, which cannot slide sideways but can still reach any position and heading by manoeuvring.

> [!mistake] Common mistakes
> - Forgetting to count the ground as a link in N.
> - Assuming Grübler's count is always exact — redundant constraints can raise dof.

> [!pagefoot]
> [[38 Source Notes|← Source notes]] [[38 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
