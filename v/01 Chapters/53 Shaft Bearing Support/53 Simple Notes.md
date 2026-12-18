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

> [!mistake] Common mistakes
> - Applying fillets early, which complicates later features.
> - Using Blind depth for holes that must always go through.

> [!pagefoot]
> [[53 Source Notes|← Source notes]] [[53 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
