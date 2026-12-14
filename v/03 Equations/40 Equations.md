---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 40
page: "eqns"
field: "robo"
tags: ["oc/ch40", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 40"]]})
```

> [!tabs]
> [[40 Source Notes|Source]] [[40 Simple Notes|Simple]] [[40 Trainers|Trainers]] [[40 Derivations|Derivs]] [[40 Flashcards|Flashcards]] [[40 Practice Questions|Questions]] [[40 Exam Paper|Paper]] [[40 Definitions|Defs]] **Eqns** [[39 Equations|◀ 39]] [[41 Equations|41 ▶]]

# 40 · Forward Kinematics · Equations

> [!lede]
> Chapter 40: Forward Kinematics

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Space PoE
$$T(\theta) = e^{[\mathcal S_1]\theta_1}e^{[\mathcal S_2]\theta_2}\cdots e^{[\mathcal S_n]\theta_n}M$$
where $\mathcal S_i$ in space frame at home.
Use for FK.

### Body PoE
$$T(\theta) = M e^{[\mathcal B_1]\theta_1}\cdots e^{[\mathcal B_n]\theta_n}$$
where $\mathcal B_i = [\mathrm{Ad}_{M^{-1}}]\mathcal S_i$.
Use for FK in end-effector frame.

### Revolute screw axis
$$\mathcal S = \begin{bmatrix}\omega\\ -\omega\times q\end{bmatrix}$$
where $q$ point on axis.
Use to build PoE.

### Planar 2R
$$x = L_1c_1 + L_2c_{12},\quad y = L_1s_1 + L_2s_{12}$$
where $c_{12} = \cos(\theta_1+\theta_2)$.
Use for quick FK.
