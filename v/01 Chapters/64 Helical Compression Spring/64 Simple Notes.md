---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 64
page: "simple"
field: "cad"
tags: ["oc/ch64", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 64"]]})
```

> [!tabs]
> [[64 Source Notes|Source]] **Simple** [[64 Trainers|Trainers]] [[64 Derivations|Derivs]] [[64 Flashcards|Flashcards]] [[64 Practice Questions|Questions]] [[64 Exam Paper|Paper]] [[64 Definitions|Defs]] [[64 Equations|Eqns]] [[63 Simple Notes|◀ 63]] [[65 Simple Notes|65 ▶]]

# 64 · Helical Compression Spring (simple)

> [!lede]
> Notes for chapter 64 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 64, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 64, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 64})
```

> [!oneline] In one sentence
> A compression spring is a circular wire profile swept along a (variable-pitch) helix, with ground-style ends added by partial revolves.

## Helix
- Insert → Curve → [[64 Definitions#Helix|Helix/Spiral]] from a circle (coil diameter). Define by Height and Pitch, [[64 Definitions#Variable pitch|variable pitch]] for closed ends; set direction and start angle.

## Sweep
- Profile circle (wire Ø) on a plane at the helix start; [[64 Definitions#Pierce relation|Pierce]] to the helix → Swept Boss/Base (Follow Path).

## Ends
- Reference axis from intersecting planes; partial revolves (e.g. 225°) to form end coils.

## Spring parameters
- Mean coil diameter D, wire diameter d, pitch p, free length, number of active coils n. Spring index C = D/d. Stiffness $k = \frac{Gd^4}{8D^3n}$.

## How springs are modelled
A helical compression spring is a wire wound into a helix. In CAD it is modelled by drawing a **helix** curve and then **sweeping** a circle (the wire's cross-section) along it. Getting the helix right, including the ends, is the key to a realistic spring.

## The helix
The **Helix/Spiral** tool creates a helix from a sketched circle, which sets the coil diameter. You define the helix by two of: **height**, **pitch** (the distance between coils) and number of **revolutions**, and the start angle and direction (clockwise or anticlockwise). A **variable pitch** helix lets the pitch change along the length, which is how the closed ends of a real spring are modelled, with the end coils touching.

## The sweep
The wire profile is a circle sketched on a plane at the start of the helix. A **Pierce** relation snaps the circle's centre to the helix where it passes through the sketch plane, which ensures the sweep starts correctly. **Swept Boss/Base** then follows the path to make the solid wire.

## Spring parameters
A spring's behaviour is described by:
- **Wire diameter** d and **mean coil diameter** D (spring index C = D/d, usually 4–12),
- **number of active coils**, which actually flex,
- **free length** and **solid length** (fully compressed),
- **spring rate** k = Gd⁴/(8D³N), where G is the shear modulus of the wire material and N the number of active coils.
The formula shows that the rate is very sensitive to the wire diameter and coil diameter.

*Worked example.* Steel wire (G ≈ 79 GPa) of d = 2 mm in coils of D = 16 mm with N = 8 active coils gives k = 79,000 × 2⁴ / (8 × 16³ × 8) ≈ 4.8 N/mm.

## Ends
Spring ends can be plain, closed, or closed and ground flat so the spring stands square. Modelling closed ends means varying the pitch to zero at each end, and ground ends can be made by cutting the solid with planes. These details matter for drawings and for how the spring sits in an assembly.

> [!mistake] Common mistakes
> - Pitch smaller than wire diameter (coils intersect).
> - Profile not pierced to the helix start.

> [!pagefoot]
> [[64 Source Notes|← Source notes]] [[64 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
