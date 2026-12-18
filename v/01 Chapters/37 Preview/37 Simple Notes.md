---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 37
page: "simple"
field: "robo"
tags: ["oc/ch37", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 37"]]})
```

> [!tabs]
> [[37 Source Notes|Source]] **Simple** [[37 Trainers|Trainers]] [[37 Derivations|Derivs]] [[37 Flashcards|Flashcards]] [[37 Practice Questions|Questions]] [[37 Exam Paper|Paper]] [[37 Definitions|Defs]] [[37 Equations|Eqns]] [[36 Simple Notes|◀ 36]] [[38 Simple Notes|38 ▶]]

# 37 · Preview (simple)

> [!lede]
> Notes for chapter 37 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 37, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 37, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 37})
```

> [!oneline] In one sentence
> A robot is links joined by joints, moved by actuators under control, and the course builds from geometry (kinematics) to forces (dynamics) to planning and control.

## Robot anatomy
- [[37 Definitions#Link|Links]] + [[37 Definitions#Joint|joints]] + actuators + sensors + controller.
- [[37 Definitions#Open chain|Open chain]]: one path base → tool. [[37 Definitions#Closed chain|Closed chain]]: loops (e.g. Stewart platform).

## Joints
- Revolute R (1 DOF rotation), prismatic P (1 DOF slide), cylindrical C (2), universal U (2), spherical S (3).

## Road map
- C-space → rigid motions → FK → Jacobians → IK → closed chains → dynamics → trajectories → planning → control → grasping → mobile robots.

## What a robot is, mechanically
A robot arm is a chain of rigid **links** joined by **joints**, driven by motors, with a tool or gripper (the **end-effector**) at the end. Most industrial joints are either **revolute** (rotating, like an elbow) or **prismatic** (sliding, like a telescope). Sensors measure the joint positions, and a controller decides what torques or forces the motors should apply. Mobile robots add wheels or legs so the whole base can move.

## The big questions of robotics
The subject can be organised around a few questions that this course answers in turn:
- **Configuration**: how do we describe exactly where every part of the robot is?
- **Kinematics**: given the joint angles, where is the end-effector (forward kinematics), and what joint angles put the end-effector where we want it (inverse kinematics)?
- **Velocity kinematics**: how do joint speeds relate to how fast the end-effector moves?
- **Dynamics**: what motor torques are needed to produce a motion, given the masses and inertias of the links?
- **Planning**: how should the robot move from here to there without hitting anything?
- **Control**: how do we make the real robot follow the plan despite errors and disturbances?
- **Manipulation**: how does the robot grasp and move objects through contact?

## Open and closed chains
In a **serial** (open-chain) robot, each link connects to the next in a single line from the base to the tool, like a human arm. In a **parallel** (closed-chain) robot, the tool is supported by several legs at once, like a flight simulator platform. Serial robots reach further and are easier to analyse; parallel robots are stiffer, faster and more precise but have smaller workspaces.

## Why the mathematics matters
Robots move in three dimensions, where positions and orientations combine in ways that are easy to get wrong. The course uses tools such as rotation matrices, homogeneous transformations, twists and screws to describe motion cleanly. These are not just abstract: they are what robot software uses internally to plan, check reach and control motion. Learning them makes it possible to reason about any robot, not just one particular design.

> [!mistake] Common mistakes
> - Calling a universal joint 1 DOF (it is 2).
> - Thinking all robots are serial arms — parallel and mobile robots matter too.

> [!pagefoot]
> [[37 Source Notes|← Source notes]] [[37 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
