---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 20
page: "simple"
field: "civil"
tags: ["oc/ch20", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] **Simple** [[20 Trainers|Trainers]] [[20 Derivations|Derivs]] [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] [[20 Exam Paper|Paper]] [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Simple Notes|◀ 19]] [[21 Simple Notes|21 ▶]]

# 20 · Code-Based Design of Steel and Concrete (simple)

> [!lede]
> Notes for chapter 20 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 20, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 20, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 20})
```

> [!oneline] In one sentence
> An FEM program reads nodes, elements, properties, supports and loads, assembles and solves [K]{D} = {F}, then outputs displacements, member forces and reactions.

## Software process (9.1)
- Specify → design → code → test/[[20 Definitions#Verification|verify]] → document. Separate input, analysis and output modules.

## Truss program (9.2)
- Input: coordinates, [[20 Definitions#Connectivity|connectivity]], A, E, fixity codes, loads.
- Loop elements: L, c, s → k → assemble. Apply BCs → [[20 Definitions#Gaussian elimination|solve]] → member forces, reactions.
- [[20 Definitions#Bandwidth|Bandwidth]] depends on node numbering: number nodes across the short direction.

## Extensions (9.3–9.6)
- Frames: 6×6 element matrices and member loads. Space structures: 3D direction cosines. Debug with tiny models and equilibrium checks.

## Why design codes exist
Codes of practice set out the minimum requirements a structure must meet. They gather decades of research, testing and lessons from failures into rules for loads, material strengths, safety factors and checks. Using a code means designs from different engineers reach a consistent level of safety and can be checked by others. Codes also change as knowledge improves, so engineers must use the current version required where they work.

## Limit state design
Modern codes use **limit state design**. An **ultimate limit state** is collapse or failure of a member (yielding, buckling, rupture, overturning). A **serviceability limit state** is anything that makes the structure unfit for use without collapse, such as large deflections, vibration or cracking. Loads are multiplied by **load factors** greater than one, and material strengths are reduced by **resistance factors** (or divided by partial factors), so that the factored resistance must exceed the factored load effect.

## Designing steel members
For steel, the main checks are:
- **Tension members**: the gross section must not yield, and the net section through bolt holes must not fracture.
- **Compression members**: the capacity depends on slenderness (effective length divided by radius of gyration), using column curves that account for buckling and real imperfections.
- **Beams**: bending capacity depends on whether the section can reach its full plastic moment, and on **lateral-torsional buckling**, where an unbraced beam twists and buckles sideways. Shear in the web is checked separately.
- **Connections**: bolt shear, bearing, weld strength and block shear.
Section **classification** (compact, non-compact, slender) decides how much of the plastic capacity can be used before local buckling of plates.

## Designing reinforced concrete
Concrete is designed assuming it carries compression and the steel bars carry tension. At ultimate, a rectangular **stress block** represents the concrete in compression; equating the force in the concrete with the force in the steel gives the depth of the compression zone and the moment capacity. Beams are designed to be **under-reinforced**, so the steel yields first and the beam deflects and cracks visibly before failing, rather than the concrete crushing suddenly. Shear is resisted by the concrete plus **stirrups** (links). Codes also set minimum **cover** to the bars for durability and fire protection, and limits on crack widths and deflections.

## The role of detailing
Many failures happen not because members were too small but because of poor **detailing**: bars not anchored long enough, connections that cannot transfer the force assumed, or lack of ties. Good detailing makes sure the structure actually behaves the way the calculations assume.

> [!mistake] Common mistakes
> - Off-by-one DOF indexing (node i has DOFs 2i−1, 2i in 1-based numbering).
> - Not checking input (zero-length elements, unsupported structure).

> [!pagefoot]
> [[20 Source Notes|← Source notes]] [[20 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
