---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 42
page: "defs"
field: "robo"
tags: ["oc/ch42", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 42"]]})
```

> [!tabs]
> [[42 Source Notes|Source]] [[42 Simple Notes|Simple]] [[42 Trainers|Trainers]] [[42 Derivations|Derivs]] [[42 Flashcards|Flashcards]] [[42 Practice Questions|Questions]] [[42 Exam Paper|Paper]] **Defs** [[42 Equations|Eqns]] [[41 Definitions|◀ 41]] [[43 Definitions|43 ▶]]

# 42 · Inverse Kinematics · Definitions

> [!lede]
> Chapter 42: Inverse Kinematics

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Inverse kinematics
Finding joint values for a desired end-effector pose.

### Elbow-up/elbow-down
The two IK solutions of a 2R arm for one target.

### Kinematic decoupling
Separating position and orientation IK using a spherical wrist.

### Newton–Raphson IK
Iterative IK using the Jacobian to reduce pose error.

### Pseudoinverse
Generalised inverse giving least-squares or minimum-norm solutions.

### Redundant robot
A robot with more joints than task dimensions.
