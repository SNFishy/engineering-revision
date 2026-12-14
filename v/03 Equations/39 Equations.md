---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 39
page: "eqns"
field: "robo"
tags: ["oc/ch39", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 39"]]})
```

> [!tabs]
> [[39 Source Notes|Source]] [[39 Simple Notes|Simple]] [[39 Trainers|Trainers]] [[39 Derivations|Derivs]] [[39 Flashcards|Flashcards]] [[39 Practice Questions|Questions]] [[39 Exam Paper|Paper]] [[39 Definitions|Defs]] **Eqns** [[38 Equations|◀ 38]] [[40 Equations|40 ▶]]

# 39 · Rigid-Body Motions · Equations

> [!lede]
> Chapter 39: Rigid-Body Motions

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Rotation matrix properties
$$R^TR = I,\quad \det R = 1,\quad R^{-1} = R^T$$
where $R \in SO(3)$.
Use to check and invert orientations.

### Rodrigues' formula
$$e^{[\hat\omega]\theta} = I + \sin\theta[\hat\omega] + (1-\cos\theta)[\hat\omega]^2$$
where $\hat\omega$ unit axis.
Use to build rotations from axis-angle.

### Transform inverse
$$T = \begin{bmatrix}R&p\\0&1\end{bmatrix},\quad T^{-1} = \begin{bmatrix}R^T&-R^Tp\\0&1\end{bmatrix}$$
where $T \in SE(3)$.
Use to change reference frames.

### Twist adjoint
$$\mathcal V_a = [\mathrm{Ad}_{T_{ab}}]\mathcal V_b,\quad [\mathrm{Ad}_T] = \begin{bmatrix}R&0\\ [p]R & R\end{bmatrix}$$
where $[p]$ skew matrix of p.
Use to change twist frames.

### Power
$$P = \mathcal V^T\mathcal F$$
where twist and wrench in the same frame.
Use for statics and wrench transforms.
