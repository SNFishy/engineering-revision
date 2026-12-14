---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 37
page: "cards"
field: "robo"
tags: ["oc/ch37", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 37"]]})
```

> [!tabs]
> [[37 Source Notes|Source]] [[37 Simple Notes|Simple]] [[37 Trainers|Trainers]] [[37 Derivations|Derivs]] **Flashcards** [[37 Practice Questions|Questions]] [[37 Exam Paper|Paper]] [[37 Definitions|Defs]] [[37 Equations|Eqns]] [[36 Flashcards|◀ 36]] [[38 Flashcards|38 ▶]]

# 37 · Preview · Flashcards

> [!lede]
> 20 flashcards for chapter 37. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Anatomy
#flashcards/oc/ch37/anatomy
What are the main parts of a robot?::Links, joints, actuators, sensors and a controller.
Open chain vs closed chain?::Open: single serial path from base to end-effector. Closed: contains at least one loop.
Example of a closed-chain robot?::Stewart–Gough platform (or delta robot).
What is the end-effector?::The tool or gripper at the end of a robot arm.

## Joints
#flashcards/oc/ch37/joints
Revolute joint DOF?::1 (rotation about an axis).
Prismatic joint DOF?::1 (translation along an axis).
Helical (screw) joint DOF?::1 (rotation coupled with translation).
Cylindrical joint DOF?::2 (rotation and translation about one axis).
Universal joint DOF?::2 (two perpendicular rotations).
Spherical joint DOF?::3 (ball joint).

## Approach
#flashcards/oc/ch37/approach
Main mathematical tool used by Lynch and Park?::Screw theory: twists, wrenches and matrix exponentials (product of exponentials).
What older convention do they treat as secondary?::Denavit–Hartenberg parameters.
Kinematics vs dynamics?::Kinematics: motion without forces. Dynamics: relation between forces/torques and motion.

## Definitions
#flashcards/oc/ch37/definitions
Define: Link::A rigid body forming part of a robot.
Define: Joint::A connection between links that allows relative motion.
Define: Actuator::A device (motor, hydraulic cylinder) that drives a joint.
Define: End-effector::The tool or gripper at the end of a manipulator.
Define: Open chain::A serial mechanism with no closed loops.
Define: Closed chain::A mechanism containing one or more loops.

## Equations
#flashcards/oc/ch37/equations
Write the equation: Joint freedoms::$$f_R = f_P = f_H = 1,\quad f_C = f_U = 2,\quad f_S = 3$$

> [!pagefoot]
> [[37 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
