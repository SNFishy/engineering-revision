---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 76
page: "simple"
field: "cad"
tags: ["oc/ch76", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 76"]]})
```

> [!tabs]
> [[76 Source Notes|Source]] **Simple** [[76 Trainers|Trainers]] [[76 Derivations|Derivs]] [[76 Flashcards|Flashcards]] [[76 Practice Questions|Questions]] [[76 Exam Paper|Paper]] [[76 Definitions|Defs]] [[76 Equations|Eqns]] [[75 Simple Notes|◀ 75]] [[77 Simple Notes|77 ▶]]

# 76 · Curved Support Frame Bracket (simple)

> [!lede]
> Notes for chapter 76 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 76, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 76, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 76})
```

> [!oneline] In one sentence
> The curved support bracket sweeps a profile along a filleted trajectory, then adds Hole Wizard holes, slots and graded fillets while keeping symmetry.

## Trajectory and profile
- Line chain with relations (parallel), Smart Dimensions, [[76 Definitions#Sketch Fillet|Sketch Fillet]] corners. Plane at an endpoint; profile; [[76 Definitions#Pierce relation|Pierce]] → [[76 Definitions#Swept Boss/Base|Swept Boss/Base]].

## Holes and slots
- [[76 Definitions#Hole Wizard|Hole Wizard]] (ANSI Metric drill sizes), Positions tab + Smart Dimension. Slot tool → cuts on different faces.

## Finish
- Fillets of different radii on edge groups; modify path and watch updates.

## Curved frames
A curved support frame bracket follows a curved path rather than straight lines. Modelling it combines **sweeps** along curved paths with features that tie it into mounting plates. Curved members are common in furniture, vehicle frames and architecture, where they look good and can carry loads efficiently.

## Paths with arcs and splines
The path can be made of **arcs** and lines with tangent relations, which are easy to dimension and make, or **splines**, which are smooth free-form curves. Arcs and lines are usually better for parts that must be bent or machined, because they can be described exactly on a drawing. Splines suit organic shapes but are harder to dimension.

## Sweeping the profile
The cross-section (for example a rectangle or tube) is sketched on a plane normal to the path at its start and swept along it. The **orientation** option controls whether the profile follows the path (stays perpendicular to it) or stays parallel to its original orientation. Twisting or keeping the profile normal matters for how the frame looks and fits.

## Joining to plates
Mounting plates at the ends are added with extrudes, and holes with Hole Wizard. The swept member and plates may be separate bodies that are combined, or the plate can be sketched directly on the sweep's end face so it stays attached as the path changes.

## Bending in manufacture
Curved metal members are made by bending tube or bar, and bending has limits: a tube can't be bent to a tighter radius than about two to three times its diameter without kinking, unless special tooling is used. Designing curves with standard bend radii makes parts cheaper and easier to make, and the CAD model should reflect the real radius so drawings and cut lengths are correct.

> [!mistake] Common mistakes
> - Profile plane not at the path end.
> - Holes placed without symmetric references.

> [!pagefoot]
> [[76 Source Notes|← Source notes]] [[76 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
