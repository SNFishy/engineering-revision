---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 18
page: "cards"
field: "civil"
tags: ["oc/ch18", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] [[18 Simple Notes|Simple]] [[18 Trainers|Trainers]] [[18 Derivations|Derivs]] **Flashcards** [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Flashcards|◀ 17]] [[19 Flashcards|19 ▶]]

# 18 · Modelling Structures for Computer Analysis · Flashcards

> [!lede]
> 33 flashcards for chapter 18. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Terms
#flashcards/oc/ch18/terms
What is a node?::A point where elements connect and where displacements are computed.
What is an element?::A simple piece of the structure (bar, beam, shell, solid) with its own stiffness.
What is a mesh?::The arrangement of nodes and elements that discretise the structure.
What happens in pre-processing?::Building the model: geometry, elements, properties, supports, loads.
What happens in post-processing?::Viewing and interpreting results: deflections, forces, stresses.
Load case vs load combination?::A case is one source of load (dead, live, wind); a combination factors and adds cases.

## Modelling
#flashcards/oc/ch18/modelling
Which element suits a pin-jointed truss?::Truss (bar) element: axial force only.
Which element suits a rigid-jointed frame?::Beam/frame element: axial, shear and moment.
Which element suits a floor slab?::Plate or shell element.
Where is member geometry usually placed?::Along member centrelines.
When can symmetry be used?::When geometry, supports, materials and loads are all symmetric.
What is a semi-rigid connection?::A connection with finite rotational stiffness, between pinned and rigid.

## Checks
#flashcards/oc/ch18/checks
First check of any analysis?::Sum of reactions equals total applied load.
Why compare with hand calculations?::To catch modelling or input errors.
What is mesh convergence?::Refining the mesh until results stop changing significantly.
What does a near-singular stiffness warning suggest?::A mechanism or missing restraint.

## Advanced
#flashcards/oc/ch18/advanced
Equation for modal analysis?::([K] − ω²[M]){φ} = 0.
Natural frequency of a single-DOF system?::ω = √(k/m), f = ω/(2π).
Equation for linear buckling analysis?::([K] + λ[K_G]){φ} = 0.
Meaning of the buckling load factor λ?::Multiplier on applied loads that causes buckling; the lowest one governs.
What is a mode shape?::The deformed pattern associated with a natural frequency or buckling load.

## Definitions
#flashcards/oc/ch18/definitions
Define: Node::A connection point in a model where displacements are unknowns.
Define: Element::A discrete part of a model with a defined stiffness relationship.
Define: Mesh::The set of nodes and elements discretising a structure.
Define: Pre-processing::Creating the analysis model and its inputs.
Define: Post-processing::Interpreting and displaying analysis results.
Define: Symmetry::Using a mirror plane to model half a structure when all conditions are symmetric.
Define: Convergence::The tendency of results to stabilise as the mesh is refined.
Define: Modal analysis::Analysis to find natural frequencies and mode shapes.
Define: Buckling analysis::Eigenvalue analysis to find critical load factors for instability.

## Equations
#flashcards/oc/ch18/equations
Write the equation: Single-DOF natural frequency::$$\omega = \sqrt{\frac{k}{m}} \qquad f = \frac{\omega}{2\pi} \qquad T = \frac{1}{f}$$
Write the equation: Modal eigenproblem::$$\left([K] - \omega^2[M]\right)\{\phi\} = 0$$
Write the equation: Buckling eigenproblem::$$\left([K] + \lambda[K_G]\right)\{\phi\} = 0$$

> [!pagefoot]
> [[18 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
