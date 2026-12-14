---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 17
page: "eqns"
field: "civil"
tags: ["oc/ch17", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] [[17 Trainers|Trainers]] [[17 Derivations|Derivs]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] **Eqns** [[16 Equations|◀ 16]] [[18 Equations|18 ▶]]

# 17 · Matrix Structural Analysis and the Finite Element Method · Equations

> [!lede]
> Chapter 17: Matrix Structural Analysis and the Finite Element Method

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Global system
$$[K]\{D\} = \{F\}$$
where $K$ stiffness, $D$ displacements, $F$ loads.
Use after assembly and boundary conditions.

### Truss element (local)
$$k = \frac{AE}{L}\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$$
where axial DOFs only.
Use for bar elements.

### Truss member force
$$N = \frac{AE}{L}\left[c(u_2-u_1) + s(v_2-v_1)\right]$$
where $c=\cos\theta$, $s=\sin\theta$.
Use after solving displacements.

### Potential energy
$$\Pi = \tfrac12 \{D\}^T[K]\{D\} - \{D\}^T\{F\}$$
where stationary ⇒ $KD = F$.
Use to derive element equations.
