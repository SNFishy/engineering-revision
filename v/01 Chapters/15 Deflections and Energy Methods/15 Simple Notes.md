---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 15
page: "simple"
field: "civil"
tags: ["oc/ch15", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 15"]]})
```

> [!tabs]
> [[15 Source Notes|Source]] **Simple** [[15 Trainers|Trainers]] [[15 Derivations|Derivs]] [[15 Flashcards|Flashcards]] [[15 Practice Questions|Questions]] [[15 Exam Paper|Paper]] [[15 Definitions|Defs]] [[15 Equations|Eqns]] [[14 Simple Notes|◀ 14]] [[16 Simple Notes|16 ▶]]

# 15 · Deflections and Energy Methods (simple)

> [!lede]
> Notes for chapter 15 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 15, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 15, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 15})
```

> [!oneline] In one sentence
> Deflections come either from integrating EI v'' = M with boundary conditions, or from energy: the unit load method Δ = ∫Mm/EI dx (beams) or ΣNnL/AE (trusses).

## Double integration (4.1)
- $EI v'' = M$; integrate twice; apply [[15 Definitions#Boundary condition|boundary conditions]].
- Simply supported UDL: $5wL^4/384EI$. Central P: $PL^3/48EI$. Cantilever tip P: $PL^3/3EI$. Cantilever UDL: $wL^4/8EI$.

## Energy (4.2)
- [[15 Definitions#Strain energy|Strain energy]]: axial $N^2L/2AE$, bending $\int M^2/2EI$.
- [[15 Definitions#Castigliano's theorem|Castigliano]]: $\delta = \partial U/\partial P$.

## Virtual work (4.3)
- [[15 Definitions#Unit load method|Unit load]]: put 1 where you want Δ. Beams $\int Mm/EI$; trusses $\sum NnL/AE$; rotation → unit couple.
- Temperature in trusses: $\Delta = \sum n\alpha\Delta T L$.

## Why deflections matter
A structure can be strong enough and still be unusable if it deflects too much. Floors that sag crack the ceilings below and feel bouncy, beams over windows can jam them, and large deflections can damage finishes or let water pond on roofs. Codes limit deflection, typically to a fraction of the span such as span/360 for floors carrying brittle finishes. Deflections are also needed to analyse indeterminate structures, where compatibility of deformation gives the extra equations.

## The elastic curve
For a beam, the **elastic curve** is the shape of the deflected neutral axis. Its curvature is related to the bending moment by EI d²y/dx² = M(x). Integrating once gives the slope and integrating twice gives the deflection, with the constants found from the support conditions (for example, zero deflection at a pinned support, zero slope at a fixed end). This **double integration method** works well for simple loading.

*Worked example.* A simply supported beam of span L carrying a uniform load w has a maximum deflection at midspan of 5wL⁴/(384EI). For a steel beam (E = 200 GPa, I = 8 × 10⁷ mm⁴) spanning 6 m with w = 10 kN/m, this gives 5 × 10 × 6000⁴ / (384 × 200,000 × 8 × 10⁷) ≈ 10.5 mm, which is less than span/360 = 16.7 mm, so it is acceptable.

## Moment-area and conjugate beam methods
The **moment-area method** uses the M/EI diagram directly: the change in slope between two points equals the area of the M/EI diagram between them, and the deviation of one point from the tangent at another equals the moment of that area. It is quick for finding deflection at one particular point. The **conjugate beam** method turns the same idea into a fictitious beam loaded by M/EI, whose shear and moment give the slope and deflection of the real beam.

## Energy methods
Energy methods are powerful because they work for beams, trusses and frames alike. When a structure is loaded slowly, the work done by the loads is stored as **strain energy**. The **principle of virtual work** says that if you apply an imaginary unit load where you want the deflection, the deflection equals the sum over the structure of (internal force from the real loads × internal force from the unit load × length ÷ stiffness). For a truss this becomes Δ = Σ(F·f·L)/(AE). **Castigliano's theorem** gives the same result by differentiating the strain energy with respect to a load.

## Why this matters next
These deflection methods are the bridge to indeterminate structures. If a structure has one redundant support, you can remove it, find the deflection there, and then find the force the support must provide to push the deflection back to zero. That is exactly the force method in the next chapter.

> [!mistake] Common mistakes
> - Using the same sign convention for M and m inconsistently.
> - Forgetting that a truss member with n = 0 contributes nothing.
> - Mixing units: keep N and mm (MPa) or kN and m consistently with EI.

> [!pagefoot]
> [[15 Source Notes|← Source notes]] [[15 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
