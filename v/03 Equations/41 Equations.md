---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 41
page: "eqns"
field: "robo"
tags: ["oc/ch41", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 41"]]})
```

> [!tabs]
> [[41 Source Notes|Source]] [[41 Simple Notes|Simple]] [[41 Trainers|Trainers]] [[41 Derivations|Derivs]] [[41 Flashcards|Flashcards]] [[41 Practice Questions|Questions]] [[41 Exam Paper|Paper]] [[41 Definitions|Defs]] **Eqns** [[40 Equations|◀ 40]] [[42 Equations|42 ▶]]

# 41 · Velocity Kinematics and Statics · Equations

> [!lede]
> Chapter 41: Velocity Kinematics and Statics

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Velocity kinematics
$$\mathcal V = J(\theta)\dot\theta$$
where $J$ is 6×n.
Use for end-effector velocity.

### Statics
$$\tau = J^T(\theta)\mathcal F$$
where $\mathcal F$ end-effector wrench.
Use for force control and payload torques.

### Planar 2R Jacobian
$$J = \begin{bmatrix}-L_1s_1 - L_2s_{12} & -L_2s_{12}\\ L_1c_1 + L_2c_{12} & L_2c_{12}\end{bmatrix},\quad \det J = L_1L_2 s_2$$
where tip position only.
Use for 2R arms.

### Manipulability
$$\mu_1 = \sqrt{\frac{\lambda_{max}}{\lambda_{min}}},\quad \mu_3 = \sqrt{\det(JJ^T)}$$
where eigenvalues of $JJ^T$.
Use to rate configurations.
