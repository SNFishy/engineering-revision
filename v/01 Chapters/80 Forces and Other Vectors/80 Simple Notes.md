---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 80
page: "simple"
field: "statics"
tags: ["oc/ch80", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 80"]]})
```

> [!tabs]
> [[80 Source Notes|Source]] **Simple** [[80 Trainers|Trainers]] [[80 Derivations|Derivs]] [[80 Flashcards|Flashcards]] [[80 Practice Questions|Questions]] [[80 Exam Paper|Paper]] [[80 Definitions|Defs]] [[80 Equations|Eqns]] [[79 Simple Notes|◀ 79]] [[81 Simple Notes|81 ▶]]

# 80 · Forces and Other Vectors (simple)

> [!lede]
> Notes for chapter 80 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 80, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 80, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 80})
```

> [!oneline] In one sentence
> Forces are vectors, so we add them by splitting each into x, y (and z) components, adding the components, and rebuilding the resultant's size and direction.

## Key points
- A force has **magnitude, direction and point of application**.
- **Components**: F_x = F cos θ and F_y = F sin θ when θ is measured from the +x axis.
- **Resultant**: R_x = ΣF_x, R_y = ΣF_y, then R = √(R_x² + R_y²) and θ = atan2(R_y, R_x).
- **Graphical methods**: the parallelogram rule and the triangle (tip-to-tail) rule give the same result.
- **Unit vectors**: û = F/|F|. In 3D, F = F_x i + F_y j + F_z k, and the direction cosines are cos α = F_x/F and so on.
- **Position vectors**: the vector from A to B is r_AB = (x_B − x_A) i + (y_B − y_A) j + (z_B − z_A) k. A force along a cable is F times the unit vector along it.
- **Dot product**: A·B = |A||B| cos θ. It gives the angle between vectors and the component of one along another.

## Common mistakes
- Using sin where cos is needed: check which angle you were given.
- Getting the quadrant wrong for θ. Use atan2 or sketch the components.

> [!pagefoot]
> [[80 Source Notes|← Source notes]] [[80 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
