---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 14
page: "simple"
field: "civil"
tags: ["oc/ch14", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 14"]]})
```

> [!tabs]
> [[14 Source Notes|Source]] **Simple** [[14 Trainers|Trainers]] [[14 Derivations|Derivs]] [[14 Flashcards|Flashcards]] [[14 Practice Questions|Questions]] [[14 Exam Paper|Paper]] [[14 Definitions|Defs]] [[14 Equations|Eqns]] [[13 Simple Notes|◀ 13]] [[15 Simple Notes|15 ▶]]

# 14 · Stresses, Materials and Design for Strength (simple)

> [!lede]
> Notes for chapter 14 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 14, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 14, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 14})
```

> [!oneline] In one sentence
> Design means checking that stresses from factored code loads stay below what the material and member can resist (strength, buckling) and that deflections stay acceptable.

## Stress and strain (3.1)
- [[14 Definitions#Stress|Stress]] σ = F/A, [[14 Definitions#Strain|strain]] ε = δ/L, Hooke: σ = Eε.
- Steel E ≈ 200 GPa, aluminium ≈ 70 GPa, concrete ≈ 25–35 GPa.
- [[14 Definitions#Principal stress|Principal stresses]]: max/min normal stress where shear is zero.

## Member stresses (3.2)
- Axial σ = P/A; bending σ = My/I = M/S; beam shear τ = VQ/(Ib) (rectangle max 1.5V/A); torsion τ = Tr/J.

## Failure (3.3)
- Ductile: [[14 Definitions#von Mises criterion|von Mises]] or [[14 Definitions#Tresca criterion|Tresca]]. Brittle: max normal stress.

## Loads and codes (3.5–3.6)
- [[14 Definitions#Dead load|Dead]] (permanent), [[14 Definitions#Live load|live]] (occupancy), wind ∝ V², snow, seismic.
- [[14 Definitions#LRFD|LRFD]]: factored load (e.g. 1.2D + 1.6L) ≤ φRₙ. ASD: actual stress ≤ allowable.

## Design checks (3.7)
- Strength, buckling ($P_{cr} = \pi^2EI/(KL)^2$), deflection. Iterate.

> [!mistake] Common mistakes
> - Using the elastic section modulus S where the plastic Z is required (or vice versa).
> - Forgetting to factor loads in LRFD.
> - Using I about the wrong axis for buckling (always check the weak axis).

> [!pagefoot]
> [[14 Source Notes|← Source notes]] [[14 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
