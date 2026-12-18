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

## From hand methods to matrices
Real structures have hundreds or thousands of members, far too many for hand calculations. **Matrix structural analysis** organises the stiffness method so a computer can do it. Each member is described by a **stiffness matrix** that relates the forces at its ends to the displacements at its ends. These member matrices are assembled into one large **global stiffness matrix** K for the whole structure, and the problem becomes the equation K·d = F, where d is the list of unknown joint displacements and F is the list of applied joint loads.

## The steps of the direct stiffness method
1. Number the joints and the **degrees of freedom** (the ways each joint can move: two translations for a plane truss joint, two translations and a rotation for a plane frame joint).
2. Write each member's stiffness matrix in its own **local** axes. For an axial bar it is simply (AE/L) times a small pattern of ones and minus ones.
3. **Transform** each matrix to the global axes using the member's angle.
4. **Assemble**: add each member's terms into the global matrix at the rows and columns of its degrees of freedom.
5. Apply the **boundary conditions** by removing rows and columns for degrees of freedom that are fixed by supports.
6. Solve K·d = F for the displacements.
7. Go back to each member and use its stiffness matrix to find the member end forces, then find the reactions.

## Properties of the stiffness matrix
The global stiffness matrix is **symmetric** and, once supports are applied, it can be inverted. If it is **singular** (cannot be solved), the structure is unstable: a mechanism, or a support is missing. Most entries are zero because each joint connects to only a few others, so software stores and solves it efficiently.

## The finite element method
The **finite element method (FEM)** extends the same idea to continuous bodies such as plates, shells and solid parts. The body is divided into small **elements** (triangles, quadrilaterals, bricks) connected at **nodes**. Within each element the displacement is assumed to vary in a simple way described by **shape functions**. From these, each element's stiffness matrix is built, assembled and solved exactly as in matrix analysis, giving displacements at the nodes and then strains and stresses inside each element.

## Using FEM sensibly
FEM answers are only as good as the model. A finer **mesh** gives more accurate stresses, especially near holes and corners where stress concentrates, but takes longer to solve. Engineers check results by refining the mesh until the answer stops changing (a **convergence study**), comparing with simple hand calculations, and checking that reactions balance the applied loads. A colourful stress plot is not proof of a correct model.

> [!mistake] Common mistakes
> - Wrong DOF numbering during assembly.
> - Forgetting to transform to global coordinates.
> - Singular [K]: supports missing or a mechanism exists.

> [!pagefoot]
> [[17 Source Notes|← Source notes]] [[17 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
