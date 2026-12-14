---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 41
page: "defs"
field: "robo"
tags: ["oc/ch41", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 41"]]})
```

> [!tabs]
> [[41 Source Notes|Source]] [[41 Simple Notes|Simple]] [[41 Trainers|Trainers]] [[41 Derivations|Derivs]] [[41 Flashcards|Flashcards]] [[41 Practice Questions|Questions]] [[41 Exam Paper|Paper]] **Defs** [[41 Equations|Eqns]] [[40 Definitions|◀ 40]] [[42 Definitions|42 ▶]]

# 41 · Velocity Kinematics and Statics · Definitions

> [!lede]
> Chapter 41: Velocity Kinematics and Statics

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Jacobian
Matrix mapping joint velocities to end-effector velocity.

### Space Jacobian
Jacobian whose columns are joint screws in the space frame.

### Body Jacobian
Jacobian expressed in the end-effector frame.

### Statics relation
τ = JᵀF linking end-effector wrenches to joint torques.

### Kinematic singularity
Configuration where the Jacobian loses rank.

### Manipulability ellipsoid
Ellipsoid of achievable end-effector velocities for unit joint speeds.
