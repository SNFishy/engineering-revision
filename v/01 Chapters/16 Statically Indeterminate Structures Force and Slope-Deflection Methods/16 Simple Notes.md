---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 16
page: "simple"
field: "civil"
tags: ["oc/ch16", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 16"]]})
```

> [!tabs]
> [[16 Source Notes|Source]] **Simple** [[16 Trainers|Trainers]] [[16 Derivations|Derivs]] [[16 Flashcards|Flashcards]] [[16 Practice Questions|Questions]] [[16 Exam Paper|Paper]] [[16 Definitions|Defs]] [[16 Equations|Eqns]] [[15 Simple Notes|◀ 15]] [[17 Simple Notes|17 ▶]]

# 16 · Statically Indeterminate Structures: Force and Slope-Deflection Methods (simple)

> [!lede]
> Notes for chapter 16 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 16, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 16, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 16})
```

> [!oneline] In one sentence
> Indeterminate structures need compatibility: the force method finds redundant forces from displacement conditions, and slope-deflection finds joint rotations from moment equilibrium.

## Force method (5.1)
- Remove [[16 Definitions#Redundant|redundants]] → [[16 Definitions#Primary structure|primary structure]]. Compatibility: $\Delta_{10} + f_{11}R_1 = 0$.
- [[16 Definitions#Flexibility coefficient|Flexibility]] $f_{ij}$ = displacement at i due to unit load at j; $f_{ij} = f_{ji}$ (Maxwell).
- Propped cantilever UDL: prop $3wL/8$, wall moment $wL^2/8$.

## Slope-deflection (5.2)
- $M_{AB} = \frac{2EI}{L}(2\theta_A + \theta_B - 3\psi) + FEM_{AB}$.
- [[16 Definitions#Fixed-end moment|FEMs]]: UDL $wL^2/12$; central P $PL/8$.
- Joint equilibrium ΣM = 0 at each free joint; sway adds a shear equation.

> [!mistake] Common mistakes
> - Choosing redundants that leave an unstable primary structure.
> - Sign of FEMs: clockwise positive on the member end in slope-deflection.
> - Forgetting the sway term ψ in unbraced frames.

> [!pagefoot]
> [[16 Source Notes|← Source notes]] [[16 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
