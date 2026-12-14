---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 42
page: "eqns"
field: "robo"
tags: ["oc/ch42", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 42"]]})
```

> [!tabs]
> [[42 Source Notes|Source]] [[42 Simple Notes|Simple]] [[42 Trainers|Trainers]] [[42 Derivations|Derivs]] [[42 Flashcards|Flashcards]] [[42 Practice Questions|Questions]] [[42 Exam Paper|Paper]] [[42 Definitions|Defs]] **Eqns** [[41 Equations|◀ 41]] [[43 Equations|43 ▶]]

# 42 · Inverse Kinematics · Equations

> [!lede]
> Chapter 42: Inverse Kinematics

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### 2R inverse kinematics
$$\cos\theta_2 = \frac{x^2+y^2-L_1^2-L_2^2}{2L_1L_2},\quad \theta_1 = \text{atan2}(y,x) - \text{atan2}(L_2s_2, L_1+L_2c_2)$$
where two signs of $\theta_2$.
Use for planar arms.

### Newton–Raphson
$$\theta^{k+1} = \theta^k + J^\dagger(\theta^k)\mathcal V_b$$
where $[\mathcal V_b] = \log(T_{sb}^{-1}T_{sd})$.
Use for numerical IK.

### Pseudoinverse
$$J^\dagger = J^T(JJ^T)^{-1}$$
where J has full row rank.
Use for redundant robots.
