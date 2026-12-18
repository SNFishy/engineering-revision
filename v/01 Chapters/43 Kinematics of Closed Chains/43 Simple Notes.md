---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 43
page: "simple"
field: "robo"
tags: ["oc/ch43", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 43"]]})
```

> [!tabs]
> [[43 Source Notes|Source]] **Simple** [[43 Trainers|Trainers]] [[43 Derivations|Derivs]] [[43 Flashcards|Flashcards]] [[43 Practice Questions|Questions]] [[43 Exam Paper|Paper]] [[43 Definitions|Defs]] [[43 Equations|Eqns]] [[42 Simple Notes|◀ 42]] [[44 Simple Notes|44 ▶]]

# 43 · Kinematics of Closed Chains (simple)

> [!lede]
> Notes for chapter 43 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 43, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 43, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 43})
```

> [!oneline] In one sentence
> Closed-chain (parallel) robots satisfy loop-closure constraints; their IK is easy (e.g. leg lengths of a Stewart platform) but FK is hard, and they have extra singularity types.

## Kinematics (7.1)
- [[43 Definitions#Loop-closure equation|Loop closure]] links actuated and [[43 Definitions#Passive joint|passive]] joints.
- [[43 Definitions#Stewart platform|Stewart]] IK: $l_i = \|p + Rb_i - a_i\|$. FK: up to 40 solutions.

## Differential kinematics (7.2)
- Differentiate loop equations; statics $\mathcal F = J^{-T}\tau$.

## Singularities (7.3)
- [[43 Definitions#Actuator singularity|Actuator]], C-space, end-effector singularities.
- Parallel: stiff, accurate, fast; small workspace.

## What closed chains are
In a **closed-chain** mechanism, the links form one or more loops. A **parallel robot** has several legs connecting a fixed base to a moving platform, like the Stewart–Gough platform used in flight simulators, which has six extendable legs, or the delta robot used for fast pick-and-place in packaging. Because the load is shared by several legs, these robots are stiff, accurate and fast.

## Kinematics is reversed
For serial robots, forward kinematics is easy and inverse kinematics is hard. For parallel robots it is the other way round. Given the platform pose, each leg's length (or joint angle) can be found independently with simple geometry, so **inverse kinematics is easy**. But given the leg lengths, finding the platform pose means solving the loop equations together, so **forward kinematics is hard** and can have many solutions (a Stewart platform can have up to 40).

## Actuated and passive joints
Not every joint in a closed chain is motorised. Typically one joint per leg is **actuated** and the rest are **passive**, moving as needed to keep the loops closed. The loop-closure equations link the passive joints to the actuated ones. The number of actuators usually equals the mechanism's degrees of freedom.

## Singularities in closed chains
Closed chains have more kinds of singularity than serial robots.
- At an **actuator singularity**, the actuators can no longer control the platform in some direction: the platform can move or wobble even with the actuators locked. This is dangerous because the robot loses stiffness and control.
- At a **configuration-space singularity**, the mechanism reaches a point where the configuration space itself has a fold or branch.
- At an **end-effector singularity**, the platform loses the ability to move in some direction, as in serial robots.
Designers keep the working range well away from actuator singularities.

## Velocities and forces
The relationship between actuator speeds and platform velocity can again be written with a Jacobian, found by differentiating the loop-closure equations. The transpose relationship between Jacobians and forces still holds, which is how the leg forces needed to support a load on the platform are calculated.

> [!mistake] Common mistakes
> - Assuming FK of a parallel robot is as easy as for a serial arm.
> - Ignoring passive joints when counting dof.

> [!pagefoot]
> [[43 Source Notes|← Source notes]] [[43 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
