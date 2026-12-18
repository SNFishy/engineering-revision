---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 18
page: "simple"
field: "civil"
tags: ["oc/ch18", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] **Simple** [[18 Trainers|Trainers]] [[18 Derivations|Derivs]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] [[18 Exam Paper|Paper]] [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Simple Notes|◀ 17]] [[19 Simple Notes|19 ▶]]

# 18 · Modelling Structures for Computer Analysis (simple)

> [!lede]
> Notes for chapter 18 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 18, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 18, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 18})
```

> [!oneline] In one sentence
> A computer model is only as good as its idealisation: choose elements, connections, supports and loads carefully, then check equilibrium, deflected shape and hand calculations.

## Terms (7.1–7.2)
- [[18 Definitions#Node|Nodes]], [[18 Definitions#Element|elements]], [[18 Definitions#Mesh|mesh]]; pre-processing → solution → [[18 Definitions#Post-processing|post-processing]].

## Building the model (7.3–7.4)
- Centreline geometry, element type (truss/frame/shell/solid), connections, supports, linear elastic material, load cases and combinations.
- Use [[18 Definitions#Symmetry|symmetry]] only if geometry, supports and loads are all symmetric.

## Checks (7.5)
- ΣReactions = Σloads; sensible deflected shape; hand-calc comparison; units; no mechanism; [[18 Definitions#Convergence|mesh convergence]].

## Advanced (7.7)
- [[18 Definitions#Modal analysis|Modal]]: $\omega = \sqrt{k/m}$, $f = \omega/2\pi$. [[18 Definitions#Buckling analysis|Buckling]]: lowest load factor λ.

## A model is a simplification
Structural software solves the model it is given, not the real building. The engineer's job is to build a model that captures what matters: geometry, member properties, connections, supports and loads. Most mistakes in computer analysis come from the model, not the solver, so good modelling is a core skill.

## Members and connections
Beams and columns are usually modelled as **line elements** along their centrelines, with properties such as area, second moment of area and material. Connections are modelled as **rigid** or **pinned** (with "releases" that let a member end rotate freely). The choice changes the results a lot: a beam modelled as fixed at both ends has a midspan moment a third of a simply supported one. Real connections are somewhere in between (semi-rigid), so engineers choose the assumption that is safe for the check being made, sometimes checking both.

## Supports and foundations
Supports may be modelled as pinned, fixed or as **springs** representing the stiffness of the soil or the structure beneath. Assuming a fully fixed base when the foundation can rotate underestimates sway and column moments, so it is not always the safe choice.

## Slabs, walls and diaphragms
Floors are often modelled as **rigid diaphragms**, which tie all the columns at a floor level together so they move as a unit sideways. This is a good assumption for concrete slabs but less so for light timber floors. Walls and slabs may be modelled with **shell elements** when their in-plane or bending behaviour matters, which requires meshing them into finite elements.

## Loads and load cases
Loads are applied as point loads, line loads on members or pressures on surfaces. Separate **load cases** (dead, live, wind from each direction, snow) are analysed and then combined using code **load combinations** with the appropriate factors. Live load is often **patterned** (placed on some spans and not others) because that can produce larger moments than loading every span.

## Checking the output
Before trusting any results, check them:
- the sum of reactions equals the total applied load,
- the deflected shape looks physically sensible,
- moments and forces in a few key members agree roughly with hand calculations,
- there are no unexpected mechanisms or huge displacements, which usually point to missing supports or wrong releases.
A simple hand check that matches to within about 10–20% gives confidence that the model is set up correctly.

> [!mistake] Common mistakes
> - Trusting software output without equilibrium and hand checks.
> - Modelling all connections as rigid (or all pinned) without thinking.
> - Using symmetry when the loading is not symmetric.

> [!pagefoot]
> [[18 Source Notes|← Source notes]] [[18 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
