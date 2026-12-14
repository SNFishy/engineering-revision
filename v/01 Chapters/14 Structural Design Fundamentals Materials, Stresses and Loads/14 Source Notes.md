---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 14
page: "source"
field: "civil"
title: "14 Structural Design Fundamentals: Materials, Stresses and Loads"
pdf_pages: [134, 240]
tags: ["oc/ch14", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> **Source** [[14 Simple Notes|Simple]] [[14 Trainers|Trainers]] [[14 Derivations|Derivs]] [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Source Notes|◀ 13]] [[15 Source Notes|15 ▶]]

# 14 · Structural Design Fundamentals: Materials, Stresses and Loads

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 14, "strip": true})
```

> [!hero] Chapter 14 · Source Notes
> Notes on S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 134–240.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 14, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 14})
```

## Contents
[[#3.1 Material behaviour|3.1]] · [[#3.2 Stress and strain computations|3.2]] · [[#3.3 Theories of failure|3.3]] · [[#3.4 Commonly used structural materials|3.4]] · [[#3.5 Modelling the structure and the loads|3.5]] · [[#3.6 Design specifications|3.6]] · [[#3.7 Simple design examples|3.7]]

## 3.1 Material behaviour

> [!sec]- Read 3.1
> Rajan opens design with how materials respond to load. (PDF pp. 134–160)
> - **Stress** is internal force per unit area; **strain** is change in length per original length. Normal stress acts perpendicular to a surface; shear stress acts along it.
> - Key material properties: Young's modulus E (slope of the elastic part of the stress–strain curve), yield stress, ultimate stress, Poisson's ratio ν (lateral strain ÷ axial strain, sign reversed), ductility.
> - **Hooke's law** in the linear elastic range: $\sigma = E\varepsilon$, $\tau = G\gamma$, with $G = E/[2(1+\nu)]$ for isotropic materials.
> - **Principal stresses** are the normal stresses on planes with zero shear; in 2D they are found from $\sigma_{1,2} = \frac{\sigma_x+\sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2 + \tau_{xy}^2}$ (Mohr's circle gives the same result graphically).

## 3.2 Stress and strain computations

> [!sec]- Read 3.2
> - Cross-section properties needed: area A, centroid, second moment of area I, section modulus S = I/c, first moment Q, radius of gyration $r = \sqrt{I/A}$. (pp. 160–185)
> - Axial: $\sigma = P/A$, elongation $\delta = PL/(AE)$.
> - Bending (flexure formula): $\sigma = My/I$, maximum $M/S$; stress is zero at the neutral axis.
> - Shear in beams: $\tau = VQ/(Ib)$; for a rectangle the maximum is 1.5 V/A at the neutral axis.
> - Torsion of circular shafts: $\tau = Tr/J$, twist $\phi = TL/(GJ)$.
> - Combined loading is handled by superposition while behaviour stays linear elastic.

## 3.3 Theories of failure

> [!sec]- Read 3.3
> - Structures fail by yielding, fracture, buckling, fatigue, excessive deflection, corrosion or connection failure; causes include design errors, overload, poor construction and material defects. (pp. 185–195)
> - **Maximum shear stress (Tresca)**: yield when $\tau_{max} = \sigma_Y/2$ — for plane stress with opposite-sign principal stresses, $|\sigma_1 - \sigma_2| = \sigma_Y$.
> - **Distortion energy (von Mises)**: $\sigma_{vm} = \sqrt{\sigma_1^2 - \sigma_1\sigma_2 + \sigma_2^2} \le \sigma_Y$ — the usual criterion for ductile metals.
> - **Maximum normal stress (Rankine)** suits brittle materials.

## 3.4 Commonly used structural materials

> [!sec]- Read 3.4
> - Structural steel (high strength, ductile, E ≈ 200 GPa), reinforced concrete (strong in compression, steel bars carry tension), timber (anisotropic, strength depends on grain), aluminium (E ≈ 70 GPa, light), masonry, and composites. (pp. 195–200)

## 3.5 Modelling the structure and the loads

> [!sec]- Read 3.5
> - Idealise members as lines, joints as pinned or rigid, supports by the restraint they provide, and loads as point, line or area loads. Tributary areas transfer floor loads to beams and columns. (pp. 200–205)

## 3.6 Design specifications

> [!sec]- Read 3.6
> - **Design codes** (e.g. ASCE 7 for loads, AISC for steel, ACI for concrete) set minimum loads and resistance rules. (pp. 205–230)
> - **Dead loads**: permanent self-weight of structure and fixed items. **Live loads**: occupancy loads that vary (offices, storage, crowds); may be reduced for large tributary areas.
> - **Wind loads**: velocity pressure grows with $V^2$ (basic form $q = 0.613 V^2$ Pa with V in m/s), modified by exposure, height and gust factors and pressure coefficients.
> - **Snow, rain and earthquake loads** come from maps and site factors; seismic base shear is a fraction of the building weight that depends on site, period and system.
> - **LRFD** (load and resistance factor design): factored loads ≤ φ × nominal resistance, e.g. 1.2D + 1.6L. **ASD** uses unfactored loads and an allowable stress with a factor of safety.

## 3.7 Simple design examples

> [!sec]- Read 3.7
> - Design checks: strength (stress or capacity), stability (buckling), and serviceability (deflection, vibration). (pp. 230–240)
> - Column buckling: Euler load $P_{cr} = \pi^2 EI/(KL)^2$; slenderness KL/r controls.
> - Design is iterative: choose a section, check all limit states, revise.

> [!pagefoot]
> [[14 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
