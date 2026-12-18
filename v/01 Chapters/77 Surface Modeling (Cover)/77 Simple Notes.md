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

## Solids versus surfaces
Most of SOLIDWORKS works with **solids**, closed volumes. **Surfaces** are zero-thickness sheets. Surface modelling lets you build complex, flowing shapes, such as product covers, car body panels and ergonomic handles, by creating and joining individual faces and then turning the result into a solid. It gives much finer control over shape than solid features alone.

## Main surface tools
- **Extruded, revolved, swept and lofted surfaces** work like their solid equivalents but create sheets.
- **Boundary Surface** creates a surface bounded by curves in two directions, giving excellent control over smoothness at the edges.
- **Filled Surface** patches a hole bounded by edges.
- **Trim** and **Extend** cut back or lengthen surfaces.
- **Knit** joins surfaces into one; if they enclose a volume, knitting can create a solid.
- **Thicken** gives a surface a thickness, turning a cover shape into a solid shell.

## Continuity
How smoothly surfaces meet matters for appearance. **Contact (G0)** means they touch, **tangent (G1)** means no visible edge but reflections bend, and **curvature-continuous (G2)** means reflections flow smoothly across, which is what high-quality products need. Many surface tools let you set the continuity at each edge.

## Checking quality
**Zebra stripes** reflect stripes onto the surface; smooth, continuous stripes across an edge show good continuity, while kinks or breaks show problems. Curvature combs and the deviation analysis tool give more detail.

## A typical workflow
A cover is often built by creating its main surfaces from carefully drawn curves, trimming them to shape, knitting them together, thickening to the wall thickness and then adding solid features such as bosses and ribs. Surface modelling takes practice, but it is how most consumer products get their shape.

> [!mistake] Common mistakes
> - Gaps between surfaces so Knit cannot form a closed body.
> - Thickening in the wrong direction.

> [!pagefoot]
> [[77 Source Notes|← Source notes]] [[77 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
