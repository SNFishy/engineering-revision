---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 52
page: "simple"
field: "cad"
tags: ["oc/ch52", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 52"]]})
```

> [!tabs]
> [[52 Source Notes|Source]] **Simple** [[52 Trainers|Trainers]] [[52 Derivations|Derivs]] [[52 Flashcards|Flashcards]] [[52 Practice Questions|Questions]] [[52 Exam Paper|Paper]] [[52 Definitions|Defs]] [[52 Equations|Eqns]] [[51 Simple Notes|◀ 51]] [[53 Simple Notes|53 ▶]]

# 52 · Shaft Support Bracket (simple)

> [!lede]
> Notes for chapter 52 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 52, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 52, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 52})
```

> [!oneline] In one sentence
> Parametric modelling lets dimensions and relations drive geometry, so choosing a good first sketch plane and fully defining sketches keeps the design intent when things change.

## Parametric modelling
- [[52 Definitions#Parametric modeling|Parametric]]: dimensions and constraints define geometry; change a value and the model updates.
- [[52 Definitions#Design intent|Design intent]]: how the part should behave when edited (e.g. hole stays centred).

## First sketch plane
- Orient so the Front view shows the most descriptive shape. Keep it simple: break complex shapes into steps.

## Sketching well
- Centerlines, circles and lines anchored to origin. Relations: tangent, equal, [[52 Definitions#Coradial relation|coradial]], vertical, horizontal. Trim Entities to tidy.
- Avoid under-defined geometry, duplicate entities and disconnected endpoints.

## Finishing
- Fillets to smooth intersections; secondary features referencing existing geometry.

> [!mistake] Common mistakes
> - Choosing the Top plane by habit when the profile belongs on Front.
> - Overlapping duplicate lines that break the extrude.

> [!pagefoot]
> [[52 Source Notes|← Source notes]] [[52 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
