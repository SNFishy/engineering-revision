---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 55
page: "simple"
field: "cad"
tags: ["oc/ch55", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 55"]]})
```

> [!tabs]
> [[55 Source Notes|Source]] **Simple** [[55 Trainers|Trainers]] [[55 Derivations|Derivs]] [[55 Flashcards|Flashcards]] [[55 Practice Questions|Questions]] [[55 Exam Paper|Paper]] [[55 Definitions|Defs]] [[55 Equations|Eqns]] [[54 Simple Notes|◀ 54]] [[56 Simple Notes|56 ▶]]

# 55 · Shaft (simple)

> [!lede]
> Notes for chapter 55 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 55, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 55, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 55})
```

> [!oneline] In one sentence
> A shaft is revolved from a profile, then given keyways or flats with mid-plane extruded cuts, grooves with revolved cuts, and finished with fillets and chamfers.

## Why revolve
- Shafts are turned on lathes, so a [[55 Definitions#Revolved Boss/Base|revolved]] profile matches manufacture.

## Workflow
1. Horizontal and vertical infinite centerlines through origin.
2. Half cross-section with lines and arcs, relations, diametric dimensions → revolve.
3. [[55 Definitions#Mid Plane cut|Extruded Cut (Mid Plane)]] for symmetric slots/keyways.
4. [[55 Definitions#Revolved Cut|Revolved Cut]] for grooves (e.g. circlip grooves).
5. Fillets on shoulders, chamfers on ends.

## Manufacturability
- Shoulders locate bearings; fillets at shoulders reduce stress concentration; chamfers ease assembly.

> [!mistake] Common mistakes
> - Sharp internal shoulders (stress raisers).
> - Keyway not symmetric about the shaft axis.

> [!pagefoot]
> [[55 Source Notes|← Source notes]] [[55 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
