---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 51
page: "simple"
field: "cad"
tags: ["oc/ch51", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 51"]]})
```

> [!tabs]
> [[51 Source Notes|Source]] **Simple** [[51 Trainers|Trainers]] [[51 Derivations|Derivs]] [[51 Flashcards|Flashcards]] [[51 Practice Questions|Questions]] [[51 Exam Paper|Paper]] [[51 Definitions|Defs]] [[51 Equations|Eqns]] [[50 Simple Notes|◀ 50]] [[52 Simple Notes|52 ▶]]

# 51 · Support Mount (simple)

> [!lede]
> Notes for chapter 51 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 51, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 51, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 51})
```

> [!oneline] In one sentence
> Every part starts with a fully defined 2D sketch on a plane, turned into 3D with Extruded Boss/Base and refined with Extruded Cuts, slots, ribs and holes.

## Set up the part
- New → Advanced → Part. Options → Document Properties: drafting standard (ANSI), units (IPS: inch, pound, second, or MMGS), decimals.
- Save into a clear folder with a meaningful name.

## Sketch
- Rectangle, line, circle, [[51 Definitions#Centerline|centerline]] tools. Add [[51 Definitions#Sketch relation|relations]] (horizontal, vertical, midpoint, equal) and Smart Dimensions.
- Aim for a [[51 Definitions#Fully defined sketch|fully defined]] sketch (black lines; blue = under defined).

## Features
- [[51 Definitions#Extruded Boss/Base|Extruded Boss/Base]] adds material; [[51 Definitions#Extruded Cut|Extruded Cut]] removes it.
- End conditions: Blind, Through All, Mid Plane, Up To Surface.
- Slots, ribs and holes are added on chosen faces; use reference geometry (origin, midpoints) for symmetry.

## Check and submit
- Inspect with standard and isometric views; screenshot; submit part files.

## Sketch first, then feature
Every solid feature starts from a **2D sketch** on a plane or flat face. The sketch defines the profile, and the feature turns it into 3D: an **Extruded Boss/Base** adds material by pushing the profile a distance, and an **Extruded Cut** removes material. Choosing the right starting plane (Front, Top or Right) matters, because it sets how the part sits in the drawing views later. A common rule is to sketch the part's most characteristic profile on the Front plane.

## Fully defined sketches
A sketch is made of geometry plus **dimensions** and **relations** (horizontal, vertical, coincident, equal, tangent, midpoint and so on). A sketch is **fully defined** when every line and point is fixed in position and size. SOLIDWORKS shows this with colours: blue lines are under-defined (they can still move), black lines are fully defined, and red means over-defined (conflicting constraints). Fully defined sketches behave predictably when the design changes; under-defined ones can distort unexpectedly when you edit a dimension.

## Relations versus dimensions
Use relations to capture geometric intent and dimensions to capture sizes. If two holes must always be the same size, an **equal** relation says so directly, and one dimension then controls both. If a slot must always be centred, a **midpoint** or **symmetric** relation keeps it centred even when the part's width changes. Anchoring sketches to the **origin** fixes them in space.

## Building up a bracket
A support mount is typically built as a base extrude, then features that add or remove material: holes for fasteners, slots that allow adjustment, and ribs that stiffen thin walls. The **Rib** feature makes a thin wall from an open sketch line, saving you from drawing a closed profile. **Hole Wizard** creates standard holes (counterbored, countersunk, tapped) sized for real fasteners, which is better than plain circular cuts.

## Checking the part
Use **Measure** to check distances and **Mass Properties** to check volume and mass once a material is applied. Rotating the model and looking at it from several sides catches mistakes such as a cut going the wrong way or not through all the material.

> [!mistake] Common mistakes
> - Leaving sketches blue (under defined) so they move when edited.
> - Sketching on the wrong face or plane.

> [!pagefoot]
> [[51 Source Notes|← Source notes]] [[51 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
