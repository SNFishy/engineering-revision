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

## What the second moment of area means
The **second moment of area** (often called the area moment of inertia), I, measures how a cross-section's area is distributed about an axis. It is defined as I = ∫y² dA: each small piece of area is multiplied by the square of its distance from the axis. Because of the squared distance, area far from the axis counts much more than area near it.

## Why engineers care
I tells you how stiff a beam is in bending and how high its bending stresses will be. A beam's deflection is inversely proportional to EI, and bending stress is My/I. That is why I-beams are shaped the way they are: most material in the flanges, far from the neutral axis, gives a large I for the weight. A plank is much stiffer on edge than flat, because the same area is spread further from the bending axis.

## Standard results
For a rectangle of width b and height h about its centroidal axis: I = bh³/12. Doubling the depth increases I eightfold, while doubling the width only doubles it. For a circle of radius r: I = πr⁴/4. The **polar moment** J = I_x + I_y measures resistance to twisting and is used for shafts in torsion.

## Parallel axis theorem
To find I about an axis that doesn't pass through a shape's centroid, use the **parallel axis theorem**: I = I_c + A d², where I_c is about the centroid and d is the distance between the axes. This is the key to composite sections.

*Worked example.* A T-section has a flange 100 × 20 mm and a web 20 × 80 mm. First find the centroid (as in the centroid chapter). Then for each rectangle, calculate bh³/12 about its own centroid and add A d², where d is the distance to the overall centroid. Summing gives I for the whole T. The A d² terms are usually much larger than the bh³/12 terms for flanges.

## Radius of gyration
The **radius of gyration** k = √(I/A) is the distance at which all the area could be concentrated to give the same I. It is used in column buckling, where slenderness is measured by effective length divided by k.

## Mass moment of inertia
In dynamics, the **mass moment of inertia** (∫r² dm) plays the same role for rotation as mass does for straight-line motion. It's a different quantity from the area moment, with different units, though the mathematics is similar.

> [!pagefoot]
> [[88 Source Notes|← Source notes]] [[88 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
