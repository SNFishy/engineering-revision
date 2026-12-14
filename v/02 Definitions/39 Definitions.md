---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 39
page: "defs"
field: "robo"
tags: ["oc/ch39", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 39"]]})
```

> [!tabs]
> [[39 Source Notes|Source]] [[39 Simple Notes|Simple]] [[39 Trainers|Trainers]] [[39 Derivations|Derivs]] [[39 Flashcards|Flashcards]] [[39 Practice Questions|Questions]] [[39 Exam Paper|Paper]] **Defs** [[39 Equations|Eqns]] [[38 Definitions|◀ 38]] [[40 Definitions|40 ▶]]

# 39 · Rigid-Body Motions · Definitions

> [!lede]
> Chapter 39: Rigid-Body Motions

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Rotation matrix
A 3×3 orthogonal matrix with determinant +1 representing orientation.

### Skew-symmetric matrix
A matrix equal to minus its transpose; [ω] represents the cross product.

### Rodrigues' formula
Closed form of the matrix exponential of a rotation.

### Homogeneous transformation
A 4×4 matrix combining rotation and translation.

### Twist
A 6-vector of angular and linear velocity of a rigid body.

### Screw axis
The axis about which a rigid body rotates and along which it translates.

### Adjoint
A 6×6 matrix transforming twists between frames.

### Wrench
A 6-vector of moment and force.
