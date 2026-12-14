---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 38
page: "cards"
field: "robo"
tags: ["oc/ch38", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 38"]]})
```

> [!tabs]
> [[38 Source Notes|Source]] [[38 Simple Notes|Simple]] [[38 Trainers|Trainers]] [[38 Derivations|Derivs]] **Flashcards** [[38 Practice Questions|Questions]] [[38 Exam Paper|Paper]] [[38 Definitions|Defs]] [[38 Equations|Eqns]] [[37 Flashcards|◀ 37]] [[39 Flashcards|39 ▶]]

# 38 · Configuration Space · Flashcards

> [!lede]
> 35 flashcards for chapter 38. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Rigid bodies
#flashcards/oc/ch38/rigid-bodies
What is a configuration?::A complete specification of the position of every point of the robot.
What is C-space?::The space of all configurations of the robot.
Dof of a planar rigid body?::3 (x, y, θ).
Dof of a spatial rigid body?::6 (3 translation, 3 rotation).
General rule for dof?::Sum of freedoms of points minus number of independent constraints.

## Grübler
#flashcards/oc/ch38/gr-bler
Grübler's formula?::dof = m(N − 1 − J) + Σfᵢ.
Value of m for planar mechanisms?::3.
Value of m for spatial mechanisms?::6.
What does N include?::All links including the ground.
Dof of a planar four-bar linkage?::1.
Dof of a planar five-bar linkage (5 R joints)?::2.
Dof of a Stewart platform (6 UPS legs)?::6.
When can Grübler's formula be wrong?::When constraints are not independent (special geometry).

## Topology
#flashcards/oc/ch38/topology
C-space of a revolute joint angle?::A circle S¹.
C-space topology of a 2R planar arm?::Torus T² = S¹ × S¹.
C-space of a spherical pendulum?::Sphere S².
Explicit representation?::Minimum number of coordinates (may have singularities).
Implicit representation?::Embedding in a higher-dimensional space with constraint equations.
How many constraints does a rotation matrix satisfy?::6 (RᵀR = I gives 6 independent equations), leaving 3 dof.

## Constraints and workspace
#flashcards/oc/ch38/constraints-and-workspace
Holonomic constraint?::A configuration constraint that reduces the dimension of C-space.
Nonholonomic constraint?::A non-integrable velocity constraint; restricts velocities, not reachable configurations.
Example of a nonholonomic system?::A car or rolling coin: cannot slide sideways but can reach any pose.
Pfaffian constraint form?::A(θ)θ̇ = 0.
Task space vs workspace?::Task space: where the task is described. Workspace: what the end-effector can reach.

## Definitions
#flashcards/oc/ch38/definitions
Define: Configuration::A specification of the position of every point of a robot.
Define: Configuration space::The set of all possible configurations.
Define: Degrees of freedom::The dimension of the configuration space.
Define: Grübler's formula::dof = m(N − 1 − J) + Σfᵢ for mechanisms.
Define: Topology::The intrinsic shape of a space, unchanged by stretching.
Define: Holonomic constraint::A constraint on configuration that reduces C-space dimension.
Define: Nonholonomic constraint::A non-integrable velocity constraint.
Define: Task space::The space in which the robot's task is naturally expressed.
Define: Workspace::The set of configurations the end-effector can reach.

## Equations
#flashcards/oc/ch38/equations
Write the equation: Grübler's formula::$$\text{dof} = m(N - 1 - J) + \sum_{i=1}^{J} f_i$$
Write the equation: Pfaffian constraint::$$A(\theta)\,\dot\theta = 0$$

> [!pagefoot]
> [[38 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
