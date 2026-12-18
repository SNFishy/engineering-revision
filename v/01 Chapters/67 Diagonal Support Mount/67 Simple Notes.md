---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 67
page: "simple"
field: "cad"
tags: ["oc/ch67", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 67"]]})
```

> [!tabs]
> [[67 Source Notes|Source]] **Simple** [[67 Trainers|Trainers]] [[67 Derivations|Derivs]] [[67 Flashcards|Flashcards]] [[67 Practice Questions|Questions]] [[67 Exam Paper|Paper]] [[67 Definitions|Defs]] [[67 Equations|Eqns]] [[66 Simple Notes|◀ 66]] [[68 Simple Notes|68 ▶]]

# 67 · Diagonal Support Mount (simple)

> [!lede]
> Notes for chapter 67 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 67, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 67, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 67})
```

> [!oneline] In one sentence
> The diagonal support mount uses planes from a point and line, a swept diagonal member, Up-To-Surface cuts, linear and circular patterns, ribs and sequenced fillets.

## Planes and sweep
- Plane through a point and a line; offset planes. Trajectory sketch, profile on non-default plane, [[67 Definitions#Pierce relation|Pierce]] → Swept Boss.

## Cuts
- [[67 Definitions#Up To Surface|Up To Surface]] end condition for exact removal; multiple cuts on different faces.

## Patterns and ribs
- [[67 Definitions#Linear Pattern|Linear Pattern]] using an edge as direction; [[67 Definitions#Circular Pattern|Circular Pattern]] about a cylindrical face/axis.
- Ribs on custom planes; thickness and direction; construction geometry guides placement.

## Fillets
- Different radii for different edge groups; sequence fillets for stability.

> [!mistake] Common mistakes
> - Choosing Blind when the cut must stop exactly at a face.
> - Filleting in an order that breaks later fillets.

> [!pagefoot]
> [[67 Source Notes|← Source notes]] [[67 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
