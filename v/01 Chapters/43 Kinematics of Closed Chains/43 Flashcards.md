---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 43
page: "cards"
field: "robo"
tags: ["oc/ch43", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 43"]]})
```

> [!tabs]
> [[43 Source Notes|Source]] [[43 Simple Notes|Simple]] [[43 Trainers|Trainers]] [[43 Derivations|Derivs]] **Flashcards** [[43 Practice Questions|Questions]] [[43 Exam Paper|Paper]] [[43 Definitions|Defs]] [[43 Equations|Eqns]] [[42 Flashcards|◀ 42]] [[44 Flashcards|44 ▶]]

# 43 · Kinematics of Closed Chains · Flashcards

> [!lede]
> 23 flashcards for chapter 43. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Closed chains
#flashcards/oc/ch43/closed-chains
What is a passive joint?::An unactuated joint whose motion is determined by the others.
Loop-closure equations?::Constraints stating that going around a closed loop returns to the start.
For parallel robots, which is easier: IK or FK?::IK.
Stewart platform IK formula?::lᵢ = ‖p + R bᵢ − aᵢ‖.
Number of FK solutions of a general Stewart platform?::Up to 40.
Number of legs on a Stewart–Gough platform?::Six.
Example of a planar parallel robot?::3×RPR (or 3×RRR) mechanism.
Example of a fast pick-and-place parallel robot?::Delta robot.

## Differential kinematics and singularities
#flashcards/oc/ch43/differential-kinematics-and-si
How are joint velocities related in a closed chain?::By differentiating the loop-closure equations.
Statics of a Stewart platform?::Platform wrench F = J⁻ᵀ τ (leg forces τ).
Actuator singularity?::Actuators cannot control motion in some direction; the mechanism may move freely.
Configuration space singularity?::A point where the C-space is not smooth (bifurcation).
End-effector singularity?::The end-effector loses a direction of motion.
Advantages of parallel robots?::High stiffness, accuracy, speed, light moving mass.
Disadvantages of parallel robots?::Small workspace, complex FK and singularities.

## Definitions
#flashcards/oc/ch43/definitions
Define: Closed chain::A mechanism with at least one kinematic loop.
Define: Passive joint::A joint without an actuator.
Define: Loop-closure equation::Constraint equation expressing that a loop closes.
Define: Stewart platform::Six-leg parallel mechanism giving 6-dof platform motion.
Define: Actuator singularity::Configuration where actuated joints cannot control the mechanism fully.
Define: Delta robot::A parallel robot with three parallelogram arms for fast translation.

## Equations
#flashcards/oc/ch43/equations
Write the equation: Stewart platform leg length::$$l_i = \left\| p + R\,b_i - a_i \right\|$$
Write the equation: Parallel statics::$$\mathcal F = J^{-T}\tau$$

> [!pagefoot]
> [[43 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
