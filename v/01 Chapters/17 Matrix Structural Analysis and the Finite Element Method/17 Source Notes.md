---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 17
page: "source"
field: "civil"
title: "17 Matrix Structural Analysis and the Finite Element Method"
pdf_pages: [375, 483]
tags: ["oc/ch17", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> **Source** [[17 Simple Notes|Simple]] [[17 Trainers|Trainers]] [[17 Derivations|Derivs]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] [[17 Exam Paper|Paper]] [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Source Notes|◀ 16]] [[18 Source Notes|18 ▶]]

# 17 · Matrix Structural Analysis and the Finite Element Method

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 17, "strip": true})
```

> [!hero] Chapter 17 · Source Notes
> Notes on S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 375–483.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 17, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 17})
```

> [!toc]- Contents · 5 sections
> [[#6.1 Fundamentals of matrix algebra|6.1]] [[#6.2 Direct stiffness method|6.2]] [[#6.3 Theorem of minimum potential energy|6.3]] [[#6.4 Finite element method|6.4]] [[#6.5 Advanced topics|6.5]]

## 6.1 Fundamentals of matrix algebra

> [!sec]- Read 6.1
> Rajan reviews the matrix tools needed for computer analysis. (PDF pp. 375–390)
> - **Definitions**: matrix, vector, square, symmetric ($A = A^T$), diagonal, identity, banded matrices.
> - **Operations**: addition, multiplication (rows × columns, not commutative), transpose $(AB)^T = B^TA^T$, inverse $AA^{-1} = I$, determinant. Linear systems $[K]\{D\} = \{F\}$ are solved by Gaussian elimination rather than explicit inversion.

## 6.2 Direct stiffness method

> [!sec]- Read 6.2
> - **Overview**: unknowns are joint displacements (degrees of freedom). Each element has a stiffness matrix relating end forces to end displacements; these are assembled into the structure stiffness matrix. (pp. 390–430)
> - **Truss element** (axial only): local stiffness $\dfrac{AE}{L}\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$; in global coordinates with $c = \cos\theta$, $s = \sin\theta$ it becomes a 4×4 matrix $\dfrac{AE}{L}\begin{bmatrix} c^2 & cs & -c^2 & -cs\\ cs & s^2 & -cs & -s^2 \\ -c^2 & -cs & c^2 & cs \\ -cs & -s^2 & cs & s^2\end{bmatrix}$.
> - **Assembly**: add each element's entries into the global matrix at rows/columns given by its degree-of-freedom numbers.
> - **Boundary conditions**: delete (or penalise) rows and columns of restrained DOFs, solve the reduced system for free displacements, then find reactions and member forces: $N = \frac{AE}{L}[-c\;-s\;c\;s]\{d\}$.
> - **Frame element**: 6 DOFs (u, v, θ at each end) combining axial terms AE/L with bending terms 12EI/L³, 6EI/L², 4EI/L, 2EI/L.

## 6.3 Theorem of minimum potential energy

> [!sec]- Read 6.3
> - Total potential energy Π = strain energy U − work of loads. Among all compatible displacement fields, the true one makes Π stationary (a minimum for stable systems). Setting ∂Π/∂D = 0 gives $[K]\{D\} = \{F\}$. (pp. 430–440)

## 6.4 Finite element method

> [!sec]- Read 6.4
> - The FEM approximates displacements inside each element with **shape functions** and derives element matrices from minimum potential energy. For truss and frame elements it reproduces the direct stiffness results. (pp. 440–470)
> - Distributed loads on frame elements become **equivalent nodal loads** (for a UDL: wL/2 forces and ±wL²/12 moments).

## 6.5 Advanced topics

> [!sec]- Read 6.5
> - **Internal hinge**: release the rotational DOF at that end (or use separate rotation DOFs). **Skew supports**: transform the support DOFs to an inclined axis. **Support settlements**: prescribe the known displacement. **Typical connection** modelling (rigid offsets, semi-rigid springs). **Thermal loads**: equivalent nodal forces $\pm AE\alpha\Delta T$. (pp. 470–483)

> [!pagefoot]
> [[17 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
