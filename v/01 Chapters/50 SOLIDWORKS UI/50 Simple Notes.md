---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 50
page: "simple"
field: "cad"
tags: ["oc/ch50", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 50"]]})
```

> [!tabs]
> [[50 Source Notes|Source]] **Simple** [[50 Trainers|Trainers]] [[50 Derivations|Derivs]] [[50 Flashcards|Flashcards]] [[50 Practice Questions|Questions]] [[50 Exam Paper|Paper]] [[50 Definitions|Defs]] [[50 Equations|Eqns]] [[49 Simple Notes|◀ 49]] [[51 Simple Notes|51 ▶]]

# 50 · SOLIDWORKS UI (simple)

> [!lede]
> Notes for chapter 50 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 50, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 50, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 50})
```

> [!oneline] In one sentence
> SOLIDWORKS is organised around the graphics area, the CommandManager ribbon of tools, and the FeatureManager design tree that records every feature in order.

## Starting a part
- Launch from the icon, search or program list → **New** → **Part** (or Advanced → Part) → OK.
- Pin the [[50 Definitions#Menu bar|menu bar]] using the arrow at top left.

## Parts of the window
- [[50 Definitions#CommandManager|CommandManager]]: context tabs (Features, Sketch, Evaluate…) of tool buttons.
- [[50 Definitions#FeatureManager design tree|FeatureManager design tree]]: history of planes, origin, sketches and features.
- [[50 Definitions#Graphics area|Graphics area]] with the Heads-up View toolbar (zoom, section, view orientation, display style).
- [[50 Definitions#PropertyManager|PropertyManager]] appears when a command is active; Task Pane on the right holds resources, Design Library, appearances.
- Status bar shows sketch status (under/fully defined) and units.

## Navigating
- Middle mouse drag = rotate; scroll = zoom; Ctrl + middle drag = pan. Spacebar opens the View Selector / orientation. Standard views: Front, Top, Right, Isometric.

## What parametric CAD means
SOLIDWORKS is a **parametric, feature-based** solid modeller. You don't draw a 3D shape directly. You build it as a history of **features** (extrudes, cuts, fillets, holes), each controlled by dimensions and relations. Change a dimension and every feature that depends on it updates. This is powerful, but it means the order and logic of the features matter as much as the final shape.

## Finding your way around the interface
- The **CommandManager** across the top groups tools into tabs (Features, Sketch, Evaluate and so on).
- The **FeatureManager design tree** on the left lists every feature in the order it was made. It is the "recipe" of the part: you can roll back, edit or reorder features here.
- The **PropertyManager** replaces the tree while you are using a command and shows that command's options.
- The **graphics area** shows the model, with the **heads-up view toolbar** for view orientation and display style.
- The **task pane** on the right holds design libraries, file explorer and appearances.
Learning the mouse controls (middle button to rotate, Ctrl + middle to pan, scroll to zoom) and the **view orientation** shortcuts (spacebar menu, Ctrl+1 to 8) saves a lot of time.

## The three file types
SOLIDWORKS uses three linked file types: **parts** (.sldprt) are single solid components, **assemblies** (.sldasm) combine parts with mates, and **drawings** (.slddrw) are 2D engineering drawings made from parts or assemblies. Because they are linked, changing a part updates every assembly and drawing that uses it. That is also why files must be kept together and renamed carefully inside SOLIDWORKS, or the links break.

## Units and standards
Before modelling, set the **document properties**: units (for example MMGS, millimetre-gram-second, or IPS, inch-pound-second), decimal places and the drafting standard (ANSI or ISO). Getting these right at the start avoids having to fix dimensions and drawings later. Templates can store these settings so every new part starts correctly.

## Good habits from day one
Save often with clear names, keep each project in its own folder, and name important features in the design tree so others (and you, later) can understand the model. A model that is easy to read and edit is far more useful than one that only looks right.

> [!mistake] Common mistakes
> - Working without pinning the menu bar and losing File/Tools menus.
> - Confusing the PropertyManager (command options) with the FeatureManager (history).

> [!pagefoot]
> [[50 Source Notes|← Source notes]] [[50 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
