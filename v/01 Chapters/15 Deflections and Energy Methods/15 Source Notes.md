---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 15
page: "source"
field: "civil"
title: "15 Deflections and Energy Methods"
pdf_pages: [241, 276]
tags: ["oc/ch15", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> **Source** [[15 Simple Notes|Simple]] [[15 Trainers|Trainers]] [[15 Derivations|Derivs]] [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Source Notes|◀ 14]] [[16 Source Notes|16 ▶]]

# 15 · Deflections and Energy Methods

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 15, "strip": true})
```

> [!hero] Chapter 15 · Source Notes
> Notes on S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 241–276.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 15, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 15})
```

> [!toc]- Contents · 3 sections
> [[#4.1 Beam deflection differential equation|4.1]] [[#4.2 Energy principles|4.2]] [[#4.3 Principle of virtual work|4.3]]

## 4.1 Beam deflection differential equation

> [!sec]- Read 4.1
> Rajan derives deflection from curvature. (PDF pp. 241–252)
> - For small slopes, curvature equals $d^2v/dx^2$, and moment–curvature gives $EI\,\dfrac{d^2v}{dx^2} = M(x)$.
> - Integrating once gives the slope θ(x), twice gives the deflection v(x). Constants of integration come from boundary conditions: zero deflection at supports, zero slope at a fixed end, and continuity at load points.
> - Differentiating further: $EI v''' = V$ and $EI v'''' = -w$ (with sign convention), so load, shear, moment, slope and deflection form a chain.
> - Standard results: simply supported UDL $\delta_{max} = 5wL^4/(384EI)$; central point load $PL^3/(48EI)$; cantilever tip load $PL^3/(3EI)$; cantilever UDL $wL^4/(8EI)$.

## 4.2 Energy principles

> [!sec]- Read 4.2
> - Work done by a gradually applied load is ½Pδ; it is stored as **strain energy** U. (pp. 252–258)
> - Strain energy expressions: axial $U = \sum \dfrac{N^2L}{2AE}$, bending $U = \int \dfrac{M^2}{2EI}dx$, torsion $\int \dfrac{T^2}{2GJ}dx$.
> - **Castigliano's second theorem**: the deflection at a load point in the direction of the load is $\delta = \partial U/\partial P$.
> - **Conservation of energy** gives deflection directly only for a single load at its own point.

## 4.3 Principle of virtual work

> [!sec]- Read 4.3
> - Virtual work: for a deformable body in equilibrium, external virtual work equals internal virtual work. (pp. 258–276)
> - **Unit load method (beams and frames)**: apply a unit load at the point and direction of the wanted displacement; find its moment m(x). Then $\Delta = \int \dfrac{M m}{EI}\,dx$. For a rotation, use a unit couple.
> - **Unit load method (trusses)**: $\Delta = \sum \dfrac{N n L}{AE}$, where N are member forces from real loads and n from the unit load. Temperature or fabrication errors use $\Delta = \sum n\,\alpha\,\Delta T\,L$ or $\sum n\,\Delta L$.
> - Product integrals $\int Mm\,dx$ can be read from tables for standard shapes (rectangles, triangles, parabolas).

> [!pagefoot]
> [[15 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
