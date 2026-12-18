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

> [!mistake] Common mistakes
> - Using the same sign convention for M and m inconsistently.
> - Forgetting that a truss member with n = 0 contributes nothing.
> - Mixing units: keep N and mm (MPa) or kN and m consistently with EI.

> [!pagefoot]
> [[15 Source Notes|← Source notes]] [[15 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
