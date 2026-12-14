---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 40
page: "defs"
field: "robo"
tags: ["oc/ch40", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 40"]]})
```

> [!tabs]
> [[40 Source Notes|Source]] [[40 Simple Notes|Simple]] [[40 Trainers|Trainers]] [[40 Derivations|Derivs]] [[40 Flashcards|Flashcards]] [[40 Practice Questions|Questions]] [[40 Exam Paper|Paper]] **Defs** [[40 Equations|Eqns]] [[39 Definitions|◀ 39]] [[41 Definitions|41 ▶]]

# 40 · Forward Kinematics · Definitions

> [!lede]
> Chapter 40: Forward Kinematics

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Forward kinematics
Computing end-effector pose from joint variables.

### Home configuration
The reference configuration where all joint variables are zero.

### Product of exponentials
FK formula multiplying matrix exponentials of joint screws.

### Screw axis
A normalised twist describing a joint's motion.

### Denavit–Hartenberg parameters
Four parameters per link describing frame-to-frame transforms.

### URDF
XML format describing robot links and joints.
