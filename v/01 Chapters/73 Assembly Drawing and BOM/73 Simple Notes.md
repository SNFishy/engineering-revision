---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 73
page: "simple"
field: "cad"
tags: ["oc/ch73", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 73"]]})
```

> [!tabs]
> [[73 Source Notes|Source]] **Simple** [[73 Trainers|Trainers]] [[73 Derivations|Derivs]] [[73 Flashcards|Flashcards]] [[73 Practice Questions|Questions]] [[73 Exam Paper|Paper]] [[73 Definitions|Defs]] [[73 Equations|Eqns]] [[72 Simple Notes|◀ 72]] [[74 Simple Notes|74 ▶]]

# 73 · Assembly Drawing and BOM (simple)

> [!lede]
> Notes for chapter 73 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 73, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 73, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 73})
```

> [!oneline] In one sentence
> An assembly drawing shows views of the assembly, balloons numbering each component, and a bill of materials table linked to part properties, finished with a title block and exported to PDF.

## Prepare
- Open assembly with references; set materials and custom properties at part level so they flow into the BOM.

## Drawing
- New drawing from template/sheet size; insert model views (isometric, shaded), set scale.

## Balloons and BOM
- [[73 Definitions#Balloon|Auto Balloon]] labels each component; numbers match the [[73 Definitions#Bill of Materials|BOM]] item numbers.
- BOM columns: item no., part number, description, material, quantity; add columns from custom properties.

## Finish
- [[73 Definitions#Title block|Title block]]: drawing number, title, scale, author, date; notes; save .SLDDRW and export PDF.

## Why assembly drawings
An **assembly drawing** shows how parts fit together and lists them, so a technician can build the product. It is different from a part (detail) drawing, which shows one part fully dimensioned for manufacture. Assembly drawings usually have few dimensions (only overall sizes or critical setup dimensions) but include **balloons** and a **bill of materials**.

## Views
Typical views are a few standard orthographic views and an **isometric** or **exploded** view, which pulls the parts apart along their assembly directions to show the order of assembly. Exploded views are created in the assembly as an **explode configuration** and then shown on the drawing, sometimes with explode lines.

## The bill of materials
The **BOM** is a table listing every part: item number, part number, description and quantity. SOLIDWORKS generates it automatically from the assembly, using the file names and custom properties. If properties like Description or PartNo are filled in on each part, the BOM fills itself correctly.

## Balloons
**Balloons** are numbered circles with leader lines pointing to each part, matching the item numbers in the BOM. **Auto Balloon** places them quickly, and they should be tidied into neat rows so the drawing is easy to read.

## Title block and notes
Every drawing has a **title block** with the title, drawing number, revision, scale, units, material (for part drawings), the drafter's name and date. **Notes** cover things like torque values, adhesives or general tolerances. Following company or standard templates makes drawings consistent and easy to read.

## Keeping drawings linked
Because drawings are linked to the model, changes to parts and assemblies update the views and BOM automatically. This is a huge advantage, but it also means drawings should be checked and re-released whenever the design changes, with the revision recorded.

> [!mistake] Common mistakes
> - BOM material blank because material wasn't linked as a custom property.
> - Balloons overlapping or pointing to wrong parts.

> [!pagefoot]
> [[73 Source Notes|← Source notes]] [[73 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
