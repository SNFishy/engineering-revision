---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 71
page: "simple"
field: "cad"
tags: ["oc/ch71", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 71"]]})
```

> [!tabs]
> [[71 Source Notes|Source]] **Simple** [[71 Trainers|Trainers]] [[71 Derivations|Derivs]] [[71 Flashcards|Flashcards]] [[71 Practice Questions|Questions]] [[71 Exam Paper|Paper]] [[71 Definitions|Defs]] [[71 Equations|Eqns]] [[70 Simple Notes|◀ 70]] [[72 Simple Notes|72 ▶]]

# 71 · Using SOLIDWORKS Toolbox and McMaster (simple)

> [!lede]
> Notes for chapter 71 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 71, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 71, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 71})
```

> [!oneline] In one sentence
> Standard hardware is not modelled by hand: insert sized fasteners from the SOLIDWORKS Toolbox (with auto-placement) or download models from supplier repositories such as McMaster-Carr.

## Toolbox
- Design Library → Toolbox → standard (ANSI Inch/Metric) → category (bolts and screws, nuts, washers, bearings). Drag into assembly; configure size, length, thread display.
- [[71 Definitions#Smart Fasteners|Auto-placement]]: drop on a hole edge and it snaps with mates.

## Supplier models
- Find part by thread size, length, material → download CAD (SLDPRT/STEP) → insert and mate.

## Why
- Speed, standard compliance, accurate BOM.

## Don't model what you can download
Engineers rarely model standard parts like bolts, nuts, washers, bearings and pins themselves. **SOLIDWORKS Toolbox** provides a library of standard fasteners and components that can be dragged into an assembly at the correct size. Supplier catalogues such as McMaster-Carr offer downloadable CAD models of thousands of parts. Using these saves time and ensures accuracy.

## Using Toolbox
Toolbox parts are chosen by standard (ANSI inch or ISO metric), type and size. When dropped onto a hole, a Toolbox bolt can automatically size itself to the hole and mate in place. The part's properties include a description and part number, which flow into the bill of materials.

## Supplier models
Downloaded models come in formats such as STEP or native SOLIDWORKS files. STEP files import as solid geometry without a feature history, so they can't be edited parametrically, but that is fine for bought-in parts. Checking the part number and dimensions against the catalogue before ordering is important.

## Keeping files organised
Downloaded and Toolbox parts should be stored in a consistent library location, not scattered in project folders, so that every assembly finds them. If the files move, assemblies show missing references. **Pack and Go** gathers every file an assembly needs into one folder for sharing.

## Choosing standard parts
Choosing a fastener involves its size, length, head type, material and strength grade, as well as whether washers or locking features are needed. Bearings are chosen by bore, outside diameter, load rating and speed. Designing around standard parts reduces cost and lead time compared with custom parts.

## Bills of materials
Because standard parts carry part numbers and descriptions, they appear correctly in the **BOM** on assembly drawings. That BOM becomes the purchasing list, so getting the properties right saves mistakes later.

> [!mistake] Common mistakes
> - Choosing a screw length that bottoms out in a tapped hole.
> - Downloading in a format without mates/geometry needed.

> [!pagefoot]
> [[71 Source Notes|← Source notes]] [[71 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
