---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 17
page: "simple"
field: "civil"
tags: ["oc/ch17", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] **Simple** [[17 Trainers|Trainers]] [[17 Derivations|Derivs]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Simple Notes|◀ 16]] [[18 Simple Notes|18 ▶]]

# 17 · Matrix Structural Analysis and the Finite Element Method (simple)

> [!lede]
> Notes for chapter 17 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 17, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 17, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 17})
```

> [!oneline] In one sentence
> Matrix analysis assembles element stiffness matrices into [K]{D} = {F}, applies supports, solves for joint displacements, and back-calculates member forces.

## Matrices (6.1)
- [[17 Definitions#Stiffness matrix|Stiffness matrices]] are square and symmetric. Solve by elimination, not inversion.

## Direct stiffness (6.2)
- Truss element local: $\frac{AE}{L}\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$; global uses c = cos θ, s = sin θ.
- [[17 Definitions#Assembly|Assemble]] by DOF numbers → apply [[17 Definitions#Boundary conditions|supports]] → solve → member force $N = \frac{AE}{L}(c(u_2-u_1)+s(v_2-v_1))$.
- Frame element: 6 DOF; terms 12EI/L³, 6EI/L², 4EI/L, 2EI/L.

## Energy and FEM (6.3–6.4)
- [[17 Definitions#Minimum potential energy|Min potential energy]] ⇒ [K]{D} = {F}. [[17 Definitions#Shape function|Shape functions]] interpolate displacement. UDL → nodal wL/2 and wL²/12.

## Extras (6.5)
- Hinges (release θ), skew supports (rotate DOFs), settlements (prescribe d), thermal (±AEαΔT).

> [!mistake] Common mistakes
> - Wrong DOF numbering during assembly.
> - Forgetting to transform to global coordinates.
> - Singular [K]: supports missing or a mechanism exists.

> [!pagefoot]
> [[17 Source Notes|← Source notes]] [[17 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
