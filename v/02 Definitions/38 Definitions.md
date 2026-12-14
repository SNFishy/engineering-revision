---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 38
page: "defs"
field: "robo"
tags: ["oc/ch38", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 38"]]})
```

> [!tabs]
> [[38 Source Notes|Source]] [[38 Simple Notes|Simple]] [[38 Trainers|Trainers]] [[38 Derivations|Derivs]] [[38 Flashcards|Flashcards]] [[38 Practice Questions|Questions]] [[38 Exam Paper|Paper]] **Defs** [[38 Equations|Eqns]] [[37 Definitions|◀ 37]] [[39 Definitions|39 ▶]]

# 38 · Configuration Space · Definitions

> [!lede]
> Chapter 38: Configuration Space

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Configuration
A specification of the position of every point of a robot.

### Configuration space
The set of all possible configurations.

### Degrees of freedom
The dimension of the configuration space.

### Grübler's formula
dof = m(N − 1 − J) + Σfᵢ for mechanisms.

### Topology
The intrinsic shape of a space, unchanged by stretching.

### Holonomic constraint
A constraint on configuration that reduces C-space dimension.

### Nonholonomic constraint
A non-integrable velocity constraint.

### Task space
The space in which the robot's task is naturally expressed.

### Workspace
The set of configurations the end-effector can reach.
