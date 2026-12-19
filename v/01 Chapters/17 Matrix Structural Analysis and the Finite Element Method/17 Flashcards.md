---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 17
page: "cards"
field: "civil"
tags: ["oc/ch17", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] [[17 Trainers|Trainers]] [[17 Derivations|Derivs]] **Flashcards** [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Flashcards|◀ 16]] [[18 Flashcards|18 ▶]]

# 17 · Matrix Structural Analysis and the Finite Element Method · Flashcards

> [!lede]
> 35 flashcards for chapter 17. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Matrix basics
#flashcards/oc/ch17/matrix-basics
What property does a stiffness matrix have?::Square and symmetric (and positive definite once supports are applied).
Is matrix multiplication commutative?::No, AB ≠ BA in general.
(AB)ᵀ = ?::BᵀAᵀ.
Why solve [K]{D}={F} by elimination rather than inversion?::Far fewer operations and better numerical accuracy.

## Direct stiffness
#flashcards/oc/ch17/direct-stiffness
What are the unknowns in the direct stiffness method?::Joint (nodal) displacements.
Local stiffness matrix of a truss element?::(AE/L)[ [1, −1], [−1, 1]].
How many DOFs does a 2D truss element have?::Four (u, v at each end).
How many DOFs does a 2D frame element have?::Six (u, v, θ at each end).
What is c in the truss global stiffness?::cos θ of the member angle.
What does assembly mean?::Adding each element's stiffness terms into the global matrix at its DOF positions.
How are supports applied?::Remove (or penalise) rows/columns of restrained DOFs.
What does a singular stiffness matrix indicate?::Insufficient supports or a mechanism.
Truss member force from displacements?::N = (AE/L)[c(u₂ − u₁) + s(v₂ − v₁)].
Frame bending stiffness terms?::12EI/L³, 6EI/L², 4EI/L, 2EI/L.
How are reactions found after solving?::Multiply full K by D and subtract applied loads at restrained DOFs.

## Energy and FEM
#flashcards/oc/ch17/energy-and-fem
Total potential energy?::Π = U − W (strain energy minus work of loads).
Minimum potential energy theorem?::The true displacement field makes Π a minimum among compatible fields.
What is a shape function?::A function interpolating displacement within an element from nodal values.
Equivalent nodal loads for a UDL on a beam element?::wL/2 forces and ±wL²/12 moments at each end.

## Advanced topics
#flashcards/oc/ch17/advanced-topics
How is an internal hinge modelled?::Release the rotational DOF at that element end.
How is a skew support modelled?::Transform the node's DOFs to the inclined support axis.
How is a support settlement modelled?::Prescribe the known displacement at that DOF.
Equivalent nodal forces for a thermal load on a truss member?::±AEαΔT along the member axis.

## Definitions
#flashcards/oc/ch17/definitions
Define: Degree of freedom::An independent displacement or rotation at a node.
Define: Stiffness matrix::Matrix relating nodal forces to nodal displacements.
Define: Assembly::Adding element matrices into the global matrix using DOF numbering.
Define: Boundary conditions::Known displacements (supports) imposed on the system of equations.
Define: Minimum potential energy::Principle that the equilibrium configuration minimises total potential energy.
Define: Shape function::Interpolation function for displacement within a finite element.
Define: Equivalent nodal load::Nodal forces and moments that replace a distributed load on an element.
Define: Transformation matrix::Matrix rotating element quantities between local and global axes.

## Equations
#flashcards/oc/ch17/equations
Write the equation: Global system::$$[K]\{D\} = \{F\}$$
Write the equation: Truss element (local)::$$k = \frac{AE}{L}\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$$
Write the equation: Truss member force::$$N = \frac{AE}{L}\left[c(u_2-u_1) + s(v_2-v_1)\right]$$
Write the equation: Potential energy::$$\Pi = \tfrac12 \{D\}^T[K]\{D\} - \{D\}^T\{F\}$$

> [!pagefoot]
> [[17 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
