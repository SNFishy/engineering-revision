---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 77
page: "simple"
field: "cad"
tags: ["oc/ch77", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 77"]]})
```

> [!tabs]
> [[77 Source Notes|Source]] **Simple** [[77 Trainers|Trainers]] [[77 Derivations|Derivs]] [[77 Flashcards|Flashcards]] [[77 Practice Questions|Questions]] [[77 Exam Paper|Paper]] [[77 Definitions|Defs]] [[77 Equations|Eqns]] [[76 Simple Notes|◀ 76]] [[78 Simple Notes|78 ▶]]

# 77 · Surface Modeling (Cover) (simple)

> [!lede]
> Notes for chapter 77 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 77, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 77, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 77})
```

> [!oneline] In one sentence
> Surface modelling builds zero-thickness surfaces (revolved, extruded), trims, patterns and knits them into a closed shape, then thickens them into a solid cover.

## Solid vs surface
- [[77 Definitions#Surface body|Surfaces]] define shape without volume; useful for complex enclosures, consumer and aerodynamic shapes.

## Workflow (cover)
1. Sketch with mirror, coradial, symmetric relations and sketch fillets → [[77 Definitions#Revolved Surface|Revolved Surface]].
2. [[77 Definitions#Extruded Surface|Extruded Surface]] → [[77 Definitions#Trim Surface|Trim Surface]] to remove regions.
3. Circular Pattern surface bodies.
4. [[77 Definitions#Knit Surface|Knit Surface]] (merge entities, check gaps/open edges).
5. [[77 Definitions#Thicken|Thicken]] to a solid with chosen thickness and direction.

> [!mistake] Common mistakes
> - Gaps between surfaces so Knit cannot form a closed body.
> - Thickening in the wrong direction.

> [!pagefoot]
> [[77 Source Notes|← Source notes]] [[77 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
