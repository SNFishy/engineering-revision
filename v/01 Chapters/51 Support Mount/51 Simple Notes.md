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

> [!mistake] Common mistakes
> - Leaving sketches blue (under defined) so they move when edited.
> - Sketching on the wrong face or plane.

> [!pagefoot]
> [[51 Source Notes|← Source notes]] [[51 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
