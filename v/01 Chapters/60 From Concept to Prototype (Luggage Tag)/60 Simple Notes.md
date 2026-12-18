---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 60
page: "simple"
field: "cad"
tags: ["oc/ch60", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 60"]]})
```

> [!tabs]
> [[60 Source Notes|Source]] **Simple** [[60 Trainers|Trainers]] [[60 Derivations|Derivs]] [[60 Flashcards|Flashcards]] [[60 Practice Questions|Questions]] [[60 Exam Paper|Paper]] [[60 Definitions|Defs]] [[60 Equations|Eqns]] [[59 Simple Notes|◀ 59]] [[61 Simple Notes|61 ▶]]

# 60 · From Concept to Prototype (Luggage Tag) (simple)

> [!lede]
> Notes for chapter 60 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 60, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 60, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 60})
```

> [!oneline] In one sentence
> A product goes from client needs to measurable requirements, concept sketches, a parametric CAD model designed for 3D printing, and an exported STL for slicing.

## Design process
- Problem definition → concept development → CAD modelling → prototyping. CAD is one step, not the whole process.
- Turn client statements into [[60 Definitions#Design requirement|measurable requirements]]: functional (attach, readable, durable), aesthetic, manufacturing constraints.

## Concepts and intent
- Quick freehand sketches explore alternatives; function before geometry.
- [[60 Definitions#Design intent|Design intent]]: deliberate dimensions so the model updates predictably.

## Design for additive manufacturing
- [[60 Definitions#DFAM|DFAM]]: minimum feature/text size, [[60 Definitions#Overhang|overhangs]] (≈45° rule), layer orientation (weaker between layers), rounded corners, adequate slot size.

## Export
- Save As → STL; Options → resolution (Coarse/Fine/Custom) controls triangle count.

## CAD is one step in design
This project follows a product from a problem to a printed prototype. It shows that CAD is not the start of design: first you understand the user's needs, turn them into requirements, explore concepts, and only then model the chosen concept. After CAD comes prototyping and testing, which often sends you back to change the design.

## From needs to requirements
Clients say things like "it should be easy to attach" or "it must be durable". A designer turns these into **measurable requirements**: "attaches to a 25 mm strap without tools", "survives 100 drops from 1 m", "fits in a 60 × 40 × 5 mm envelope". Measurable requirements let you judge concepts objectively and know when the design is finished. Constraints such as the manufacturing method and budget also become requirements.

## Concepts
Quick hand sketches let you explore many ideas cheaply. Concepts are compared using a **decision matrix**, which scores each against weighted criteria. It's important to generate several concepts before choosing; the first idea is rarely the best.

## Modelling for 3D printing
Designing for 3D printing has its own rules. Walls must be thick enough to print (often at least 1–2 mm), overhangs steeper than about 45° may need supports, small holes print undersized, and moving parts need clearance. Text and logos can be embossed or engraved but must be large enough to resolve. Orientation on the print bed affects strength, because printed parts are weakest between layers.

## Exporting
When the model is ready, it is exported as an **STL** (or 3MF) file, which describes the surface as many small triangles. Export settings control how fine the triangles are: too coarse and curves look faceted, too fine and the file becomes huge. The STL is then opened in a **slicer**, which converts it into printer instructions.

## Iterate
The first print almost always reveals problems: a clip too tight, text too small, a corner too fragile. Because the model is parametric, fixing these is usually a quick change to a few dimensions and a reprint. This **iteration** loop is the heart of prototyping.

> [!mistake] Common mistakes
> - Text too thin to print; slot too small for the strap; sharp corners (stress concentration); unsupported overhangs.

> [!pagefoot]
> [[60 Source Notes|← Source notes]] [[60 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
