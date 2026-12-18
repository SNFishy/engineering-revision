---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 16
page: "source"
field: "civil"
title: "16 Statically Indeterminate Structures: Force and Slope-Deflection Methods"
pdf_pages: [277, 374]
tags: ["oc/ch16", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> **Source** [[16 Simple Notes|Simple]] [[16 Trainers|Trainers]] [[16 Derivations|Derivs]] [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] [[16 Equations|Eqns]] [[15 Source Notes|◀ 15]] [[17 Source Notes|17 ▶]]

# 16 · Statically Indeterminate Structures: Force and Slope-Deflection Methods

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 16, "strip": true})
```

> [!hero] Chapter 16 · Source Notes
> Notes on S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 277–374.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 16, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 16})
```

> [!toc]- Contents · 2 sections
> [[#5.1 Force method|5.1]] [[#5.2 Slope-deflection method|5.2]]

## 5.1 Force method

> [!sec]- Read 5.1
> Rajan's first approach to indeterminate structures treats redundants as unknown forces. (PDF pp. 277–330)
> - Choose redundants equal to the degree of indeterminacy; remove them to leave a stable, determinate **primary structure**.
> - Compute displacements at the redundant locations from the real loads ($\Delta_{10}$) and from unit values of each redundant (**flexibility coefficients** $f_{ij}$).
> - **Compatibility**: the total displacement where a redundant was removed must match the real support (usually zero): $\Delta_{10} + f_{11}R_1 = 0$ for one redundant; for several, $[f]\{R\} = -\{\Delta_0\}$.
> - **Maxwell's reciprocal theorem**: $f_{ij} = f_{ji}$, so the flexibility matrix is symmetric.
> - **5.1.1 Beams**: e.g. a propped cantilever with UDL has prop reaction $3wL/8$ and fixed-end moment $wL^2/8$.
> - **5.1.2 Frames** and **5.1.3 Trusses** follow the same steps, using ∫Mm/EI or ΣNnL/AE for the coefficients; a redundant truss member is cut and the compatibility condition is that the cut ends close.
> - **5.1.4 Higher degrees**: solve the simultaneous compatibility equations.

## 5.2 Slope-deflection method

> [!sec]- Read 5.2
> - A displacement method: unknowns are joint rotations (and sway). (pp. 330–374)
> - Slope-deflection equation for member AB: $M_{AB} = \dfrac{2EI}{L}(2\theta_A + \theta_B - 3\psi) + FEM_{AB}$, where ψ = Δ/L is the chord rotation.
> - Fixed-end moments: UDL $\pm wL^2/12$; central point load $\pm PL/8$.
> - **5.2.1 Beams**: write equations for each member, then impose joint equilibrium (sum of moments at each free joint = 0) and solve for rotations.
> - **5.2.2 Frames without sidesway**: same as beams when the frame is braced or symmetric.
> - **5.2.3 Frames with sidesway**: add the sway Δ as an unknown and a shear (horizontal equilibrium) equation for the storey.

> [!pagefoot]
> [[16 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
