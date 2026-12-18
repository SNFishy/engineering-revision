---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 20
page: "cards"
field: "civil"
tags: ["oc/ch20", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] [[20 Simple Notes|Simple]] [[20 Trainers|Trainers]] [[20 Derivations|Derivs]] **Flashcards** [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Flashcards|◀ 19]] [[21 Flashcards|21 ▶]]

# 20 · Code-Based Design of Steel and Concrete · Flashcards

> [!lede]
> 23 flashcards for chapter 20. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Software process
#flashcards/oc/ch20/software-process
Stages of the software life cycle?::Specification, design, coding, testing/verification, documentation/maintenance.
Why verify with hand-solvable problems?::To confirm the program gives known correct answers.
Three main program modules?::Input, analysis (assemble and solve), output.

## Truss program
#flashcards/oc/ch20/truss-program
Inputs to a planar truss program?::Nodal coordinates, connectivity, A and E, support codes, nodal loads.
Outputs of a truss program?::Nodal displacements, member forces/stresses, reactions.
DOFs of node i (1-based, 2 per node)?::2i − 1 and 2i.
What is computed for each element before assembly?::Length L, direction cosines c and s, element stiffness matrix.
Common method to solve [K]{D}={F}?::Gaussian elimination (or Cholesky) exploiting symmetry.
What controls the bandwidth of K?::Largest difference in node numbers within any element.
How do you reduce bandwidth?::Number nodes across the short dimension of the structure.
Why use banded or skyline storage?::It stores only non-zero bands, saving memory and time.
How are reactions computed?::R = K_full·D − F at restrained DOFs.

## Extensions and debugging
#flashcards/oc/ch20/extensions-and-debugging
Element matrix size for a planar frame?::6 × 6.
Direction cosines needed for a space truss?::cx, cy, cz (three per element).
Good debugging approach?::Test a tiny model with a known answer and check equilibrium.

## Definitions
#flashcards/oc/ch20/definitions
Define: Connectivity::The list of nodes that each element joins.
Define: Fixity code::A flag showing whether a DOF is free or restrained.
Define: Gaussian elimination::A direct method for solving linear equations by forward elimination and back substitution.
Define: Bandwidth::The width of the non-zero band about the diagonal of a stiffness matrix.
Define: Verification::Checking that software solves its equations correctly, e.g. against known solutions.
Define: Skyline storage::Storing each column of a symmetric matrix from its first non-zero to the diagonal.

## Equations
#flashcards/oc/ch20/equations
Write the equation: Element length and cosines::$$L = \sqrt{(x_j-x_i)^2 + (y_j-y_i)^2},\quad c = \frac{x_j-x_i}{L},\quad s = \frac{y_j-y_i}{L}$$
Write the equation: Semi-bandwidth (2 DOF/node)::$$b = 2\,(\max|n_j - n_i| + 1)$$

> [!pagefoot]
> [[20 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
