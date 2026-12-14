---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 47
page: "defs"
field: "robo"
tags: ["oc/ch47", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 47"]]})
```

> [!tabs]
> [[47 Source Notes|Source]] [[47 Simple Notes|Simple]] [[47 Trainers|Trainers]] [[47 Derivations|Derivs]] [[47 Flashcards|Flashcards]] [[47 Practice Questions|Questions]] [[47 Exam Paper|Paper]] **Defs** [[47 Equations|Eqns]] [[46 Definitions|◀ 46]] [[48 Definitions|48 ▶]]

# 47 · Robot Control · Definitions

> [!lede]
> Chapter 47: Robot Control

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Error dynamics
Differential equation governing how tracking error evolves.

### Damping ratio
ζ, describing how oscillatory a second-order response is.

### Critical damping
ζ = 1, the fastest non-overshooting response.

### PID control
Feedback using proportional, integral and derivative terms of error.

### Computed torque control
Model-based control cancelling robot dynamics.

### Hybrid motion–force control
Controlling force and motion in complementary directions.

### Impedance control
Regulating the dynamic relation between motion and contact force.

### Steady-state error
Error remaining after transients die out.
