---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 58
page: "simple"
field: "cad"
tags: ["oc/ch58", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 58"]]})
```

> [!tabs]
> [[58 Source Notes|Source]] **Simple** [[58 Trainers|Trainers]] [[58 Derivations|Derivs]] [[58 Flashcards|Flashcards]] [[58 Practice Questions|Questions]] [[58 Exam Paper|Paper]] [[58 Definitions|Defs]] [[58 Equations|Eqns]] [[57 Simple Notes|◀ 57]] [[59 Simple Notes|59 ▶]]

# 58 · Reinforced Mounting Bracket (simple)

> [!lede]
> Notes for chapter 58 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 58, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 58, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 58})
```

> [!oneline] In one sentence
> A reinforced bracket uses Mirror, Convert and Trim Entities for symmetric sketches, Linear Pattern for repeated features, and the Hole Wizard for standard threaded and counterbored holes.

## Sketch tools
- [[58 Definitions#Mirror Entities|Mirror Entities]] about a centerline. [[58 Definitions#Convert Entities|Convert Entities]] projects edges into the sketch. Trim Entities cleans up.

## Features
- Extrude with suitable end conditions; [[58 Definitions#Linear Pattern|Linear Pattern]] copies features along a direction (watch parent–child links).

## Hole Wizard
- [[58 Definitions#Hole Wizard|Hole Wizard]]: standard (ANSI Inch), type (tapped, counterbore, countersink), size, end condition; Positions tab places centres.

## Why reinforce a bracket
A mounting bracket is often an L-shaped plate carrying a load at some distance from where it is bolted. Bending stresses concentrate at the inside corner, and thin plates flex. Adding **ribs** (gussets) across the corner stiffens the bracket dramatically for very little extra material.

## The Rib feature
The **Rib** feature turns an open sketch line into a thin wall that extends until it meets the surrounding geometry. You choose the thickness and whether it grows on one side or both sides of the line, and you can add **draft** if the part will be moulded or cast. Because the rib finds its own boundaries, it updates automatically if the bracket changes size.

## Shell and thin features
Hollow parts can be made with **Shell**, which removes material from inside a solid to leave walls of a set thickness, opening one or more chosen faces. Thin-feature extrudes create a wall of a given thickness directly from an open sketch. These are quicker and more robust than cutting out the inside manually.

## Fillets where they matter
Fillets at the root of ribs and at internal corners reduce stress concentrations, which is where fatigue cracks start. On cast or moulded parts they also help the material flow and the part release from the mould. A good habit is to add structural fillets deliberately rather than filleting every edge.

## Checking strength with simulation
SOLIDWORKS Simulation (or a simple hand calculation) can estimate the stress and deflection of a bracket under load. Even a quick study shows where stress is highest, which guides where ribs and fillets should go. Simulation results depend heavily on loads, restraints and mesh, so they should be sanity-checked with simple beam formulas.

## Designing for manufacture
How will the bracket be made? A machined bracket favours simple shapes and avoids deep pockets. A cast bracket needs draft angles and uniform wall thickness. A sheet-metal bracket uses bends instead of ribs. Thinking about the manufacturing method early avoids designs that look good on screen but are expensive or impossible to make.

> [!mistake] Common mistakes
> - Using simple cuts where a tapped hole is required (no thread data in drawings).
> - Patterning a feature whose reference later gets deleted.

> [!pagefoot]
> [[58 Source Notes|← Source notes]] [[58 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
