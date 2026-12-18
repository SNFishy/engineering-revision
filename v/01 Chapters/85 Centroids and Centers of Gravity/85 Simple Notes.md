---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 85
page: "simple"
field: "statics"
tags: ["oc/ch85", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 85"]]})
```

> [!tabs]
> [[85 Source Notes|Source]] **Simple** [[85 Trainers|Trainers]] [[85 Derivations|Derivs]] [[85 Flashcards|Flashcards]] [[85 Practice Questions|Questions]] [[85 Exam Paper|Paper]] [[85 Definitions|Defs]] [[85 Equations|Eqns]] [[84 Simple Notes|◀ 84]] [[86 Simple Notes|86 ▶]]

# 85 · Centroids and Centers of Gravity (simple)

> [!lede]
> Notes for chapter 85 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 85, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 85, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 85})
```

> [!oneline] In one sentence
> The centroid is the geometric centre of an area or volume, found by x̄ = ΣAx/ΣA (or by integration), and it tells you where a distributed load's resultant and a body's weight act.

## Key points
- **Centroid of an area**: x̄ = ∫x dA / ∫dA, or for composite shapes x̄ = ΣAᵢx̄ᵢ / ΣAᵢ.
- **Holes** are counted as negative areas.
- **Symmetry**: the centroid lies on any axis of symmetry.
- **Standard shapes**: rectangle at its centre; triangle at h/3 from the base; semicircle at 4r/(3π) from the diameter; quarter circle at 4r/(3π) from each edge.
- **Centre of gravity** = centroid for a uniform body in uniform gravity. **Centre of mass** uses density.
- **Distributed loads**: the resultant equals the area under the load diagram and acts through its centroid (uniform: wL at L/2; triangular: wL/2 at L/3 from the large end).
- **Pappus–Guldinus**: a surface or volume of revolution equals the generating line or area times the distance its centroid travels.

## Common mistakes
- Measuring a triangle's centroid from the wrong side.
- Forgetting to subtract cut-outs.

> [!pagefoot]
> [[85 Source Notes|← Source notes]] [[85 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
