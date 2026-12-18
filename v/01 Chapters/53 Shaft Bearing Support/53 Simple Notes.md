---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 53
page: "simple"
field: "cad"
tags: ["oc/ch53", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 53"]]})
```

> [!tabs]
> [[53 Source Notes|Source]] **Simple** [[53 Trainers|Trainers]] [[53 Derivations|Derivs]] [[53 Flashcards|Flashcards]] [[53 Practice Questions|Questions]] [[53 Exam Paper|Paper]] [[53 Definitions|Defs]] [[53 Equations|Eqns]] [[52 Simple Notes|◀ 52]] [[54 Simple Notes|54 ▶]]

# 53 · Shaft Bearing Support (simple)

> [!lede]
> Notes for chapter 53 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 53, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 53, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 53})
```

> [!oneline] In one sentence
> Build a robust bearing support with fully defined sketches, sensible end conditions (Blind, Through All, Mid Plane) and finishing fillets and chamfers in a logical order.

## Setup
- Document Properties: ANSI, IPS, three decimals. Consistent file names and folders.

## Sketching
- Rectangle centred at origin (centre rectangle); use midpoints, centerlines and existing edges as references.

## Features
- [[53 Definitions#Extruded Boss/Base|Boss]], [[53 Definitions#Extruded Cut|Cut]], [[53 Definitions#Fillet|Fillet]], [[53 Definitions#Chamfer|Chamfer]].
- End conditions: Blind, Through All, Mid Plane — pick by intent.

## Quality
- Change dimensions and check predictable updates; logical feature sequence; inspect views.

## A bearing support and its job
A shaft bearing support (sometimes called a pillow block) holds a bearing that supports a rotating shaft. Its design must locate the bearing accurately, carry the loads from the shaft down to the base, and provide bolt holes so it can be fixed to a frame. Modelling it brings together several features and introduces careful dimensioning so the bearing bore is exactly where it should be.

## Revolved features
Round features such as bores, bosses and grooves can be made with the **Revolve** feature: sketch half of the cross-section on a plane and spin it around a **centreline**. A **Revolved Cut** removes material the same way. Revolving is often clearer than stacking several extrudes and cuts, because one sketch captures the whole profile with all its diameters and steps.

## Diameter dimensions in revolve sketches
When dimensioning a revolve sketch, dimension from the centreline to a line and drag the dimension across the centreline before placing it: SOLIDWORKS then shows a **diameter** instead of a radius. Diameters match how machinists measure round parts and how drawings should be dimensioned.

## Linking dimensions with equations
Sometimes sizes depend on each other, for example the boss diameter might always be 1.5 times the bore. **Global variables** and **equations** (Tools → Equations) let you write these relationships so that changing one value updates the others correctly. This is a core part of building robust parametric models.

## Patterns
Bolt holes often repeat in a regular arrangement. The **Linear Pattern** repeats a feature in rows and columns, and the **Circular Pattern** repeats it around an axis. Patterning a single hole keeps all the copies identical and lets you change their number or spacing with one edit.

## Checking fit
A bearing support only works if the bearing fits. Use **Measure** to confirm the bore diameter and centre height, and later check the fit with the real bearing in an assembly. Thinking about tolerances, such as whether the bearing should press in or slide in, is part of designing a part that can actually be made and assembled.

> [!mistake] Common mistakes
> - Applying fillets early, which complicates later features.
> - Using Blind depth for holes that must always go through.

> [!pagefoot]
> [[53 Source Notes|← Source notes]] [[53 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
