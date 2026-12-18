---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 20
page: "source"
field: "civil"
title: "20 Code-Based Design of Steel and Concrete"
pdf_pages: [621, 672]
tags: ["oc/ch20", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> **Source** [[20 Simple Notes|Simple]] [[20 Trainers|Trainers]] [[20 Derivations|Derivs]] [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Source Notes|◀ 19]] [[21 Source Notes|21 ▶]]

# 20 · Code-Based Design of Steel and Concrete

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 20, "strip": true})
```

> [!hero] Chapter 20 · Source Notes
> Notes on S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 621–672.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 20, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 20})
```

> [!toc]- Contents · 3 sections
> [[#9.1 Software development|9.1]] [[#9.2 Program for planar truss analysis|9.2]] [[#9.3–9.6 Extensions|9.3–9.6 Extensions]]

## 9.1 Software development

> [!sec]- Read 9.1
> Rajan closes with writing an FEM program. (PDF pp. 621–630)
> - Good engineering software follows a life cycle: requirements/specification, design (data structures and modules), coding, testing and verification, documentation and maintenance.
> - Structure the program into input, analysis and output modules; use clear data structures for nodes, elements, materials, supports and loads. Verify with problems that have known hand solutions.

## 9.2 Program for planar truss analysis

> [!sec]- Read 9.2
> - **Program specifications**: input nodal coordinates, element connectivity, A and E, supports (fixity codes), nodal loads; output displacements, member forces/stresses and reactions. (pp. 630–655)
> - **Program development** steps: (1) read and check input; (2) number the equations (free DOFs); (3) loop over elements: compute L, c, s, element stiffness, assemble into [K]; (4) assemble load vector; (5) apply boundary conditions; (6) solve with Gaussian elimination (exploit symmetry/banding); (7) compute member forces $N = \frac{AE}{L}[c(u_j-u_i) + s(v_j-v_i)]$ and reactions; (8) print results.
> - Banded/skyline storage reduces memory: bandwidth depends on the largest node-number difference in any element, so good node numbering matters.

## 9.3–9.6 Extensions

> [!sec]- Read 9.3–9.6 Extensions
> - The same structure extends to planar frames (6×6 element matrices, member loads), to space trusses/frames (3D transformation), and to checking and debugging techniques: test small cases, check equilibrium, and compare with known results. (pp. 655–672)

> [!pagefoot]
> [[20 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
