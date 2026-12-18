---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 88
page: "simple"
field: "statics"
tags: ["oc/ch88", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 88"]]})
```

> [!tabs]
> [[88 Source Notes|Source]] **Simple** [[88 Trainers|Trainers]] [[88 Derivations|Derivs]] [[88 Flashcards|Flashcards]] [[88 Practice Questions|Questions]] [[88 Exam Paper|Paper]] [[88 Definitions|Defs]] [[88 Equations|Eqns]] [[87 Simple Notes|◀ 87]] [[89 Simple Notes|89 ▶]]

# 88 · Moments of Inertia (simple)

> [!lede]
> Notes for chapter 88 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 88, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 88, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 88})
```

> [!oneline] In one sentence
> The second moment of area I = ∫y² dA measures how an area is spread from an axis, sets a beam's bending stiffness and strength, and is moved between parallel axes with I = I_c + Ad².

## Key points
- **Area moment of inertia**: I_x = ∫y² dA (units m⁴ or mm⁴). Material far from the axis counts most.
- **Rectangle** about its centroid: bh³/12. **About its base**: bh³/3.
- **Solid circle** about a diameter: πd⁴/64. **Polar** moment about the centre: J = πd⁴/32.
- **Parallel axis theorem**: I = I_c + Ad². You can only move from the centroidal axis.
- **Composite shapes**: find the centroid, move each part's I to it with the parallel axis theorem, then add (subtract holes).
- **Radius of gyration**: k = √(I/A).
- **Mass moment of inertia** (for rotation): I = ∫r² dm. It is different from the area version.
- **Why I-beams**: flanges far from the neutral axis give a big I for little material.

## Common mistakes
- Using b and h the wrong way round (h is the depth perpendicular to the axis, and it is the cubed term).
- Applying the parallel axis theorem between two non-centroidal axes.

> [!pagefoot]
> [[88 Source Notes|← Source notes]] [[88 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
