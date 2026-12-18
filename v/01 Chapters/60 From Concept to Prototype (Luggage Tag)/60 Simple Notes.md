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

> [!mistake] Common mistakes
> - Text too thin to print; slot too small for the strap; sharp corners (stress concentration); unsupported overhangs.

> [!pagefoot]
> [[60 Source Notes|← Source notes]] [[60 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
