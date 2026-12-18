---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 59
page: "simple"
field: "cad"
tags: ["oc/ch59", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 59"]]})
```

> [!tabs]
> [[59 Source Notes|Source]] **Simple** [[59 Trainers|Trainers]] [[59 Derivations|Derivs]] [[59 Flashcards|Flashcards]] [[59 Practice Questions|Questions]] [[59 Exam Paper|Paper]] [[59 Definitions|Defs]] [[59 Equations|Eqns]] [[58 Simple Notes|◀ 58]] [[60 Simple Notes|60 ▶]]

# 59 · Spatial Tube Frame (simple)

> [!lede]
> Notes for chapter 59 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 59, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 59, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 59})
```

> [!oneline] In one sentence
> A spatial tube frame is a circular profile swept along a 3D sketch path, connected by a Pierce relation on a plane normal to the path.

## 3D sketch
- [[59 Definitions#3D Sketch|3D Sketch]]: Tab switches the active plane (XY, YZ, ZX); lines follow axis indicators.
- Dimension each segment; [[59 Definitions#Sketch Fillet|Sketch Fillet]] at bends; fully define.

## Profile and sweep
- Reference plane at path end (edge + endpoint). Circle profile; [[59 Definitions#Pierce relation|Pierce]] centre to path.
- [[59 Definitions#Swept Boss/Base|Swept Boss/Base]]: profile + path. Change diameter → wall thickness changes.

## Context
- Roll cages, piping, frames, curved beams.

## Frames from paths
A spatial tube frame, such as a bike frame, roll cage or furniture frame, is made of tubes following lines in 3D space. Instead of modelling each tube separately, you draw the **paths** first, as a **3D sketch** or several 2D sketches, and then sweep a profile along them or use the Structure System or Weldments tools.

## 3D sketching
A **3D sketch** lets you draw lines in any direction, not just on one plane. Pressing Tab switches the drawing plane between XY, YZ and ZX as you sketch, and relations such as **Along X**, **Along Y** and **Along Z** lock lines to the axes. Dimensioning in 3D needs care: it's easy to leave a point floating, so check that the sketch is fully defined.

## Sweeps
A **Sweep** moves a profile (for example a circle for a round tube, or an annulus for a hollow one) along a path. For frames with several connected paths, the **Weldments** tools are better: they use standard structural profiles (tube, box, angle, channel), place them along sketch segments, and handle the **trimming** and mitring where members meet.

## Weldments and cut lists
In a weldment part, each member is a separate body, and SOLIDWORKS builds a **cut list** that groups identical members with their lengths. That cut list goes straight onto the drawing, telling the fabricator how many pieces of each length to cut. End treatments (mitred, butt joints) and gaps for welds can be set at each corner.

## Design considerations
Frames are designed so loads travel along members as tension and compression, which tubes handle efficiently, and triangulation is used to stop the frame from racking. Joints are the weak points, so their design (welds, gussets, brackets) matters. In CAD, keeping the layout sketch as the master means you can change the frame's shape and every member updates.

> [!mistake] Common mistakes
> - Bend radius smaller than the tube radius (self-intersecting sweep).
> - Profile plane not normal to the path.

> [!pagefoot]
> [[59 Source Notes|← Source notes]] [[59 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
