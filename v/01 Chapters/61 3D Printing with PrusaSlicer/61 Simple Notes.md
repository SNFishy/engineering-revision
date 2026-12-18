---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 61
page: "simple"
field: "cad"
tags: ["oc/ch61", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 61"]]})
```

> [!tabs]
> [[61 Source Notes|Source]] **Simple** [[61 Trainers|Trainers]] [[61 Derivations|Derivs]] [[61 Flashcards|Flashcards]] [[61 Practice Questions|Questions]] [[61 Exam Paper|Paper]] [[61 Definitions|Defs]] [[61 Equations|Eqns]] [[60 Simple Notes|◀ 60]] [[62 Simple Notes|62 ▶]]

# 61 · 3D Printing with PrusaSlicer (simple)

> [!lede]
> Notes for chapter 61 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 61, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 61, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 61})
```

> [!oneline] In one sentence
> A slicer such as PrusaSlicer turns an STL into G-code by setting printer, filament, layer height, infill and supports, then previewing the toolpaths.

## Setup
- Configuration Wizard: choose printer (e.g. Prusa FFF), filaments, and profiles.

## Preparing a print
- Add model → Place on Face → position/scale/rotate.
- Settings: [[61 Definitions#Layer height|layer height]] (quality vs time), [[61 Definitions#Infill|infill]] % and pattern, [[61 Definitions#Supports|supports]] (on build plate only/everywhere), [[61 Definitions#Brim|brim]] for adhesion.
- Slice → preview layers and toolpaths; check time and filament.

## Output
- Export [[61 Definitions#G-code|G-code]]; save project as .3mf.

## What a slicer does
A 3D printer can't read a CAD model directly. A **slicer** such as PrusaSlicer cuts the model into thin horizontal **layers** and works out the path the nozzle must follow for each layer, producing a **G-code** file of movement and extrusion commands. Slicer settings have as much effect on print quality as the model itself.

## Key settings
- **Layer height**: thinner layers (0.1 mm) give smoother surfaces but take longer; thicker layers (0.3 mm) are faster but show visible steps.
- **Perimeters** (walls): the number of outer loops. More perimeters give stronger parts.
- **Infill**: the internal pattern and density (for example 15% gyroid). More infill is stronger and heavier but slower.
- **Supports**: temporary structures under overhangs. They add time and leave marks, so orienting the part to avoid them is better.
- **Brim** or **raft**: extra material around or under the part to help it stick to the bed.
- **Temperatures** and **speeds**: set for the filament material.

## Orientation
How the part sits on the bed affects strength, surface finish and support needs. Layers bond less strongly to each other than along a layer, so a part that will be bent should be oriented so the bending stresses run along the layers, not across them. Flat faces on the bed print best.

## Materials
**PLA** is easy to print and rigid but softens at fairly low temperatures. **PETG** is tougher and more heat-resistant. **ABS** and **ASA** are stronger and more heat-resistant still but need enclosures because they warp. **TPU** is flexible. Each has its own temperature and speed settings, usually provided as presets.

## Previewing and troubleshooting
The slicer's **preview** shows every layer, so you can check for gaps, missing supports or thin walls before printing. Common print problems such as poor bed adhesion, stringing, warping and layer shifts have known causes (bed level and temperature, retraction settings, drafts, loose belts), and fixing them is part of the skill.

> [!mistake] Common mistakes
> - Printing a part on its smallest face (falls over, needs supports).
> - 100% infill when 15–20% would do.

> [!pagefoot]
> [[61 Source Notes|← Source notes]] [[61 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
