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

## Stress and strain
When a member carries a load, the material inside it is stressed. **Normal stress** is force divided by the area it acts on (σ = F/A) and is either tensile or compressive. **Shear stress** is force acting parallel to a surface. **Strain** is the change in length divided by the original length, a ratio with no units. For most structural materials at working loads, stress is proportional to strain (**Hooke's law**), and the constant is **Young's modulus** E: about 200 GPa for steel, 70 GPa for aluminium and around 30 GPa for concrete.

## How materials behave
A tensile test plots stress against strain. Steel is **ductile**: it behaves elastically up to its **yield stress**, then stretches a lot (yields) before it finally breaks at its ultimate strength. That ductility is valuable because a steel structure gives visible warning before it collapses. Concrete is strong in compression but very weak in tension, so it cracks easily; steel reinforcing bars are placed where tension occurs, giving **reinforced concrete**. Timber is strong along the grain, weaker across it, and its strength depends on moisture, defects and load duration.

## Bending stress
A beam in bending has compression on one side and tension on the other, with a **neutral axis** in between where the stress is zero. The bending stress at a distance y from the neutral axis is σ = My/I, where M is the bending moment and I is the **second moment of area** of the cross-section. Material far from the neutral axis does the most work, which is why I-beams put most of their material in the flanges.

*Worked example.* A rectangular timber beam 100 mm wide and 200 mm deep carries a maximum moment of 6 kN·m. I = bh³/12 = 100 × 200³ / 12 = 6.67 × 10⁷ mm⁴. The extreme fibre is 100 mm from the neutral axis, so σ = 6 × 10⁶ × 100 / 6.67 × 10⁷ = 9 MPa, which would be compared with the allowable stress for that grade of timber.

## Designing for strength
A member is safe if the stress (or force) caused by the loads is less than what it can resist. Older **allowable stress design** divides the material strength by a single factor of safety. Modern **limit state design** (or LRFD) multiplies loads by load factors and divides strengths by material factors, so the uncertainty in each is treated separately. Members must be checked for every way they can fail: yielding, buckling, shear, bearing, fatigue under repeated loading, and the connections between them.

## Buckling
Slender members in compression can fail by **buckling** sideways at loads well below the crushing strength of the material. Euler's formula gives the critical load P = π²EI/L², where L is the effective length. Doubling the length cuts the buckling load to a quarter, which is why long columns need bracing, and why the end conditions (pinned, fixed or free) matter so much.

> [!mistake] Common mistakes
> - Using the elastic section modulus S where the plastic Z is required (or vice versa).
> - Forgetting to factor loads in LRFD.
> - Using I about the wrong axis for buckling (always check the weak axis).

> [!pagefoot]
> [[14 Source Notes|← Source notes]] [[14 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
