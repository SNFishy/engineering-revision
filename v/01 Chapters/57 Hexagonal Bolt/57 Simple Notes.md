---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 57
page: "simple"
field: "cad"
tags: ["oc/ch57", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 57"]]})
```

> [!tabs]
> [[57 Source Notes|Source]] **Simple** [[57 Trainers|Trainers]] [[57 Derivations|Derivs]] [[57 Flashcards|Flashcards]] [[57 Practice Questions|Questions]] [[57 Exam Paper|Paper]] [[57 Definitions|Defs]] [[57 Equations|Eqns]] [[56 Simple Notes|◀ 56]] [[58 Simple Notes|58 ▶]]

# 57 · Hexagonal Bolt (simple)

> [!lede]
> Notes for chapter 57 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 57, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 57, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 57})
```

> [!oneline] In one sentence
> A hex bolt is a polygon-sketched, extruded head plus a cylindrical shank, with a revolved cut chamfering the head corners like a real fastener.

## Workflow
- Sketch on the right plane; centerlines anchored to origin.
- [[57 Definitions#Polygon tool|Polygon tool]]: 6 sides, inscribed/circumscribed circle, across-flats dimension → extrude head.
- Circle on head face → extrude shank.
- [[57 Definitions#Revolved Cut|Revolved Cut]] triangle about axis → 30° chamfer on head corners.
- Optional [[57 Definitions#Cosmetic thread|cosmetic thread]].

## Context
- Bolts are specified by nominal diameter, thread pitch, length; head size across flats.

## Standard fasteners
A hexagon-head bolt is one of the most common engineering parts. Bolts are specified by **nominal diameter**, **thread pitch** and **length** (for example M10 × 1.5 × 40), with the head size measured **across flats**, the distance between opposite flat sides, which matches the spanner size. Modelling one teaches the Polygon tool and revolved cuts, and shows how real fasteners are dimensioned.

## Polygon and the hex head
The **Polygon** sketch tool draws a regular polygon from its centre. For a hexagon head, set six sides and choose whether the construction circle is **inscribed** (touching the flats) or **circumscribed** (through the corners). Dimensioning across flats is the natural choice for a bolt head. The hexagon is extruded to the head height.

## Chamfering the head
Real bolt heads have their corners chamfered at about 30°, giving the familiar rounded look on top. This can be made with a **revolved cut**: sketch a small triangle on a plane through the bolt's axis and revolve it around the axis, trimming the corners of the hexagon evenly all round. It is a neat example of using a revolve to modify a non-round shape.

## The shank and threads
The shank is a cylinder extruded from the underside of the head. Threads are usually shown with a **cosmetic thread** rather than modelled fully, to keep the model light. For realistic renders or 3D printing, a helical thread can be modelled with a sweep along a helix.

## Using libraries instead
For everyday design, engineers rarely model standard bolts themselves. **SOLIDWORKS Toolbox** and supplier websites provide accurate fastener models in standard sizes. Modelling one by hand is still valuable, though, because it teaches how fasteners are specified and how to model similar custom parts.

## Choosing a bolt
In practice a bolt is chosen by the load it must carry, the materials it joins and the space available. Its **property class** (such as 8.8 or 10.9) gives its strength, and its length is chosen so that enough thread engages in the nut or tapped hole: for a nut, a couple of threads should protrude beyond it.

> [!mistake] Common mistakes
> - Dimensioning across corners when the standard specifies across flats.
> - Polygon not fully defined (needs a horizontal/vertical relation on one side).

> [!pagefoot]
> [[57 Source Notes|← Source notes]] [[57 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
