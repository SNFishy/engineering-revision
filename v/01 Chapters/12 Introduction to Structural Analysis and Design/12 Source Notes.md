---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 12
page: "source"
field: "civil"
title: "12 Introduction to Structural Analysis and Design"
pdf_pages: [18, 37]
tags: ["oc/ch12", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> **Source** [[12 Simple Notes|Simple]] [[12 Trainers|Trainers]] [[12 Derivations|Derivs]] [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Source Notes|◀ 11]] [[13 Source Notes|13 ▶]]

# 12 · Introduction to Structural Analysis and Design

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 12, "strip": true})
```

> [!hero] Chapter 12 · Source Notes
> Notes on S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 18–37.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 12, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 12})
```

> [!toc]- Contents · 4 sections
> [[#1.1 Structural engineering|1.1]] [[#1.2 Types of structural systems|1.2]] [[#1.3 Structural analysis|1.3]] [[#1.4 Structural design|1.4]]

## 1.1 Structural engineering

> [!sec]- Read 1.1
> Structural engineering is about making structures that carry their loads safely, serve their purpose, and are economical to build and maintain. The structural engineer works within a larger team (architects, builders, other engineers, the client) and must balance safety, function, cost, appearance and environmental impact. The book stresses that analysis and design are tied together: you cannot design without analysing, and you analyse in order to design. (PDF pp. 18–21)
>
> Key ideas:
> - A structure is an assembly of members joined together that transfers loads to the ground (or to supports).
> - Requirements: strength (it does not break), stiffness (it does not deflect or vibrate too much), stability (it does not buckle or topple), and economy.
> - Failures teach important lessons; codes of practice record collective experience.

## 1.2 Types of structural systems

> [!sec]- Read 1.2
> Structures are classified by form and by how members carry load. (pp. 21–28)
> - **Trusses**: straight members pinned at joints, loaded at the joints, so members carry axial force only (tension or compression). Used in roofs and bridges.
> - **Beams**: members loaded transversely that resist load by bending and shear.
> - **Frames**: beams and columns rigidly connected so joints transmit moment; members carry axial force, shear and bending.
> - **Cables and arches**: cables carry pure tension and take the shape of the load (funicular); arches carry mainly compression.
> - **Plates, shells and membranes**: surface structures (slabs, domes, tents).
> - Systems may be planar (2D) or space (3D) structures.

## 1.3 Structural analysis

> [!sec]- Read 1.3
> Analysis predicts how a structure responds to loads: internal forces, stresses, deflections and support reactions. (pp. 28–33)
> - An idealised **mathematical model** replaces the real structure: members become lines, joints become pins or rigid connections, supports become idealised restraints, and loads become point or distributed loads.
> - Classical (hand) methods suit small problems and checking; matrix/finite element methods on computers handle large problems.
> - Assumptions commonly made: linear elastic material, small displacements, static loads.

## 1.4 Structural design

> [!sec]- Read 1.4
> Design chooses the layout, members, materials and sizes so the structure meets its requirements. (pp. 33–37)
> - Design is iterative: assume sizes → analyse → check against code limits → revise.
> - Design must satisfy strength (ultimate limit states) and serviceability (deflection, vibration, cracking).
> - Load and resistance factor design (LRFD) / limit state design applies factors to loads and resistances to allow for uncertainty.
> - Computers help but engineering judgement is needed to check results ("Is the answer reasonable?").

> [!pagefoot]
> [[12 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
