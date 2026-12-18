---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 19
page: "eqns"
field: "civil"
tags: ["oc/ch19", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] [[19 Simple Notes|Simple]] [[19 Trainers|Trainers]] [[19 Derivations|Derivs]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] **Eqns** [[18 Equations|◀ 18]] [[20 Equations|20 ▶]]

# 19 · Structural Design and Optimisation · Equations

> [!lede]
> Chapter 19: Structural Design and Optimisation

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Standard optimisation problem
$$\min f(\mathbf{x}) \text{ s.t. } g_j(\mathbf{x}) \le 0,\; \mathbf{x}_L \le \mathbf{x} \le \mathbf{x}_U$$
where $\mathbf x$ design variables.
Use to state any design problem.

### Kuhn–Tucker conditions
$$\nabla f + \sum_j \lambda_j\nabla g_j = 0,\quad \lambda_j \ge 0,\quad \lambda_j g_j = 0$$
where $\lambda_j$ Lagrange multipliers.
Use to test optimality.

### Fully stressed design
$$A^{(k+1)} = A^{(k)}\frac{\sigma^{(k)}}{\sigma_{allow}}$$
where iteration k.
Use for truss sizing.

### Truss weight
$$W = \rho\sum A_i L_i$$
where $\rho$ density.
Use as objective.
