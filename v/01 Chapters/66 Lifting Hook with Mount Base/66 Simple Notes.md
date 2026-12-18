---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 66
page: "simple"
field: "cad"
tags: ["oc/ch66", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 66"]]})
```

> [!tabs]
> [[66 Source Notes|Source]] **Simple** [[66 Trainers|Trainers]] [[66 Derivations|Derivs]] [[66 Flashcards|Flashcards]] [[66 Practice Questions|Questions]] [[66 Exam Paper|Paper]] [[66 Definitions|Defs]] [[66 Equations|Eqns]] [[65 Simple Notes|◀ 65]] [[67 Simple Notes|67 ▶]]

# 66 · Lifting Hook with Mount Base (simple)

> [!lede]
> Notes for chapter 66 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 66, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 66, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 66})
```

> [!oneline] In one sentence
> The lifting hook combines a multi-arc sketch with tangent relations, partial revolves, embossed text along a curve, converted geometry and large fillets for a strong mounting base.

## Curved profiles
- Lines, circles, tangent arcs, centre-point arcs; [[66 Definitions#Tangent relation|tangent]], horizontal, vertical relations; construction geometry; dimension radii.

## Features
- [[66 Definitions#Partial revolve|Partial revolve]] (e.g. 90°) about a reference axis.
- Offset planes; axes from intersecting planes.
- [[66 Definitions#Convert Entities|Convert Entities]] to reuse edges.

## Text
- [[66 Definitions#Sketch text|Sketch text]] along a curve, font and height; Extruded Boss for raised text; face appearances.

## Strength
- Large-radius fillets at transitions; mounting holes positioned from references.

## A hook as a design problem
A lifting hook must carry a heavy load safely, so its shape is driven by strength. Its cross-section is deepest where the bending moment is largest (at the bottom of the curve, opposite the load) and tapers towards the tip. Modelling it brings together sweeps, lofts and careful shape control.

## Building the shape
The hook's centreline is drawn as a 2D sketch of arcs and lines that form the curve. Cross-section profiles, often trapezoidal or rounded for strength, are placed at key points along it. A **loft** through the sections using the centreline as a guide (or a **sweep** with a profile that changes) creates the curved body. The tip is closed off with a **dome** or fillet.

## The mount base
The hook is attached to a mounting base, often with a shank, a threaded end, or a swivel. These parts are modelled with extrudes, revolves and holes, and joined to the hook body. Using **Combine** or multibody features lets you build the hook and base separately in one part and then merge them.

## Why the cross-section is shaped that way
In a curved beam, the bending stress is higher on the inside of the curve than on the outside. That is why hook cross-sections are often wider on the inside (a trapezoid or T shape). Putting more material where stress is highest uses material efficiently.

## Safety factors
Lifting equipment is designed with large **safety factors** (often 4 or 5 or more), because failure can kill. The rated load is marked on the hook, and hooks are designed to deform visibly before they break, giving warning. A safety **latch** stops the sling slipping off the tip.

## Checking the design
A finite element study in SOLIDWORKS Simulation can show stress concentrations, especially at the inside of the curve and where the hook meets its shank. Results should be compared with curved-beam hand calculations to make sure the model is behaving sensibly.

> [!mistake] Common mistakes
> - Arcs meeting at corners (not tangent) → stress concentration.
> - Text too small to emboss cleanly.

> [!pagefoot]
> [[66 Source Notes|← Source notes]] [[66 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
