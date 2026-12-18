---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 69
page: "simple"
field: "cad"
tags: ["oc/ch69", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 69"]]})
```

> [!tabs]
> [[69 Source Notes|Source]] **Simple** [[69 Trainers|Trainers]] [[69 Derivations|Derivs]] [[69 Flashcards|Flashcards]] [[69 Practice Questions|Questions]] [[69 Exam Paper|Paper]] [[69 Definitions|Defs]] [[69 Equations|Eqns]] [[68 Simple Notes|◀ 68]] [[70 Simple Notes|70 ▶]]

# 69 · Drone Arm Sub-Assembly (simple)

> [!lede]
> Notes for chapter 69 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 69, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 69, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 69})
```

> [!oneline] In one sentence
> A drone arm sub-assembly is built from a fixed base part using concentric and coincident mates, tested by dragging, and sped up with Copy with Mates for repeated hardware.

## Foundation
- New assembly, insert base part, fix at origin (aligned planes). Save files in an organised folder (extract downloaded zips first).

## Mates
- Concentric (hole axes), Coincident (stacked faces). Each mate removes DOF; drag parts to test.

## Reuse
- [[69 Definitions#Copy with Mates|Copy with Mates]]: duplicate a part and its mates by picking new references — fast for screws, spacers.

## Status
- Component prefixes: (f) fixed, (−) under defined, (+) over defined; no prefix = fully defined.

## Building a sub-assembly
A drone arm sub-assembly combines an arm, a motor mount, a motor, screws and spacers. It starts with the main structural part, fixed at the assembly origin with its planes aligned, so the rest of the parts are positioned relative to it. Organising downloaded files properly before starting (extracting zip files into a project folder) avoids broken file references later.

## Concentric and coincident: the workhorse pair
Most hardware is positioned with two mates: **concentric** to put a screw or pin on a hole's axis, and **coincident** to seat its head against a face. Together they leave only rotation about the axis, which is harmless for a screw. Using these consistently makes assemblies predictable.

## Copy with Mates
Assemblies often have many identical screws or spacers. **Copy with Mates** duplicates a component together with its mates, asking you to pick new references (a different hole and face) for each copy. It is much faster than inserting and mating each one by hand. **Component patterns** can also repeat hardware by following a pattern already in a part.

## Reading component status
The FeatureManager tree shows each component's status with a prefix: **(f)** fixed, **(-)** under-defined (still free to move), **(+)** over-defined (conflicting mates), and no prefix for fully defined. Mate errors and warnings appear in the Mates folder. Resolving over-defined mates quickly matters, because they can make the assembly behave unpredictably.

## Why sub-assemblies help
Building the arm as its own sub-assembly lets it be reused four times in the main drone assembly, edited in one place, and shown in its own drawing. It also keeps the main assembly's tree short and fast to rebuild. Subassemblies can be **rigid** (moving as one block) or **flexible** (keeping their internal motion) in the parent assembly.

> [!mistake] Common mistakes
> - Working inside a zip (SOLIDWORKS cannot open references).
> - Over-constraining hardware.

> [!pagefoot]
> [[69 Source Notes|← Source notes]] [[69 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
