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

## Centre of gravity and centroid
The **centre of gravity** is the point where the entire weight of a body can be considered to act. For a uniform body, it coincides with the **centroid**, the geometric centre of its shape. The **centre of mass** is the mass-weighted average position. For most engineering bodies on Earth, all three coincide unless the material is not uniform.

## Finding centroids
For a shape made of simple parts, the centroid is found by a weighted average: x̄ = Σ(Aᵢ x̄ᵢ)/ΣAᵢ, and similarly for ȳ. Each part's area is multiplied by its own centroid position, the results are added, and the total is divided by the total area. **Holes** are included as negative areas.

*Worked example.* An L-shape is made of a 100 × 20 mm rectangle along the bottom (centroid at x = 50, y = 10) and a 20 × 80 mm rectangle up the left side, above it (centroid at x = 10, y = 60). Areas: 2,000 and 1,600 mm². x̄ = (2,000 × 50 + 1,600 × 10)/3,600 = 32.2 mm, ȳ = (2,000 × 10 + 1,600 × 60)/3,600 = 32.2 mm. The centroid lies outside the material, in the corner, which is normal for L-shapes.

## Using symmetry
If a shape has an axis of symmetry, its centroid lies on that axis. If it has two, the centroid is where they cross. Using symmetry can cut a calculation in half.

## Integration
For curved shapes, the centroid is found by integration: x̄ = ∫x dA / ∫dA. Standard results (a semicircle's centroid is 4r/3π from its diameter, a triangle's is one third of its height from the base) come from this and are tabulated for use in composite shapes.

## Why it matters
Centroids are used everywhere: to find the resultant of distributed loads, to locate the neutral axis of beams, to check stability (a vehicle tips over when its centre of gravity moves outside its wheelbase), and to calculate second moments of area. The **theorems of Pappus–Guldinus** use centroids to find the surface area and volume of solids of revolution quickly: volume = area × distance travelled by its centroid.

> [!pagefoot]
> [[85 Source Notes|← Source notes]] [[85 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
