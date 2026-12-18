---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 18
page: "source"
field: "civil"
title: "18 Modelling Structures for Computer Analysis"
pdf_pages: [484, 546]
tags: ["oc/ch18", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> **Source** [[18 Simple Notes|Simple]] [[18 Trainers|Trainers]] [[18 Derivations|Derivs]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Source Notes|◀ 17]] [[19 Source Notes|19 ▶]]

# 18 · Modelling Structures for Computer Analysis

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 18, "strip": true})
```

> [!hero] Chapter 18 · Source Notes
> Notes on S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 484–546.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 18, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 18})
```

> [!toc]- Contents · 5 sections
> [[#7.1–7.2 Overview and terminology|7.1–7.2 Overview and terminology]] [[#7.3–7.4 Building a mathematical model and steps|7.3–7.4 Building a mathematical model …]] [[#7.5 Some basic checks|7.5]] [[#7.6 More examples|7.6]] [[#7.7 Advanced finite element analysis|7.7]]

## 7.1–7.2 Overview and terminology

> [!sec]- Read 7.1–7.2 Overview and terminology
> Rajan explains how real structures are turned into computer models. (PDF pp. 484–495)
> - A **finite element model** is made of nodes, elements, material and section properties, supports and loads. Analysis software solves the model; the engineer remains responsible for whether the model represents reality.
> - Key terms: node, element (truss, beam/frame, plate/shell, solid), mesh, DOF, load case, load combination, pre-processing (building the model), solution, post-processing (interpreting results).

## 7.3–7.4 Building a mathematical model and steps

> [!sec]- Read 7.3–7.4 Building a mathematical model …
> - Decide the purpose of the analysis, then idealise: geometry (centrelines), member types, connections (pinned, rigid, semi-rigid), supports, material behaviour (usually linear elastic), loads and combinations. (pp. 495–520)
> - Steps: understand the structure → choose model type (2D/3D, element types) → generate nodes and elements → assign properties → apply supports → apply loads → run → check → interpret and design.
> - Exploit symmetry where geometry, supports and loads are all symmetric.

## 7.5 Some basic checks

> [!sec]- Read 7.5
> - Equilibrium: sum of reactions equals total applied load. Deflected shape looks sensible. Compare with hand calculations (wL²/8, etc.). Check units, support conditions and that no mechanism exists. (pp. 520–530)
> - **Convergence**: refine the mesh until results stop changing significantly.

## 7.6 More examples

> [!sec]- Read 7.6
> - Worked models of trusses, frames and buildings show modelling choices and their effects. (pp. 530–538)

## 7.7 Advanced finite element analysis

> [!sec]- Read 7.7
> - **Modal analysis**: solve $([K] - \omega^2[M])\{\phi\} = 0$ for natural frequencies and mode shapes; single DOF $\omega = \sqrt{k/m}$, $f = \omega/2\pi$. (pp. 538–546)
> - **Buckling analysis**: solve $([K] + \lambda[K_G])\{\phi\} = 0$ for the critical load factor λ; the lowest λ times the applied load is the buckling load.

> [!pagefoot]
> [[18 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
