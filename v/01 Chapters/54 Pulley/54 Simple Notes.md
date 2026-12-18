---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 54
page: "simple"
field: "cad"
tags: ["oc/ch54", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 54"]]})
```

> [!tabs]
> [[54 Source Notes|Source]] **Simple** [[54 Trainers|Trainers]] [[54 Derivations|Derivs]] [[54 Flashcards|Flashcards]] [[54 Practice Questions|Questions]] [[54 Exam Paper|Paper]] [[54 Definitions|Defs]] [[54 Equations|Eqns]] [[53 Simple Notes|◀ 53]] [[55 Simple Notes|55 ▶]]

# 54 · Pulley (simple)

> [!lede]
> Notes for chapter 54 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 54, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 54, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 54})
```

> [!oneline] In one sentence
> Axisymmetric parts like pulleys are made by revolving a half-profile about a centerline, dimensioned with diameters, and can be completed by mirroring the body.

## Revolve workflow
- Sketch a [[54 Definitions#Half-profile|half-profile]] on one side of a [[54 Definitions#Axis of revolution|centerline]] (axis).
- Use [[54 Definitions#Diametric dimension|diametric dimensions]] (dimension to the far side of the centerline).
- Fully define → [[54 Definitions#Revolve Boss/Base|Revolve Boss/Base]] (360°).

## Symmetry
- [[54 Definitions#Mirror body|Mirror]] the whole body about a plane when the part is symmetric — faster and keeps intent.
- Anchor geometry to origin and reference axes.

## What a pulley needs
A pulley transmits motion from a belt to a shaft. It has a **hub** that fits on the shaft, a **groove** shaped to match the belt (often a V-groove), and usually a **keyway** or set screw to stop it slipping on the shaft. Its design must be balanced and concentric, so it is naturally modelled as a revolved part.

## Revolving the profile
The pulley's whole cross-section can be drawn as one sketch: a half-profile showing the hub, web and rim, with the groove cut into the rim, all dimensioned from a vertical or horizontal centreline. Revolving it 360° produces the solid pulley in one feature. Getting this sketch fully defined, with diameter dimensions and symmetric relations about the groove's centre, gives a clean and easily editable model.

## Keyways
A **keyway** is a rectangular slot along the bore that holds a key, which locks the pulley to the shaft so torque can be transmitted. It is modelled as an Extruded Cut from a sketch on the pulley face, with its width and depth set to a standard size for the shaft diameter. A matching keyseat is cut in the shaft. Using standard key sizes means off-the-shelf keys fit.

## Lightening holes and patterns
Large pulleys often have holes or spokes in the web to reduce weight and inertia. One hole is cut, then a **Circular Pattern** around the central axis creates the rest, evenly spaced. Patterns keep the pulley balanced, which matters at high speeds.

## Why concentricity matters
A pulley whose groove isn't concentric with its bore will make the belt tension rise and fall every revolution, causing vibration and wear. In CAD, building every round feature from the same axis guarantees concentricity in the model. On a drawing, the relationship is shown with geometric tolerances so the manufactured part matches the design intent.

## Reusing designs
Once one pulley is modelled with good parameters, other sizes can be made quickly by changing dimensions, or by using **configurations**, which store several size variants in one file. This is how standard component families are built.

> [!mistake] Common mistakes
> - Profile crossing the axis (revolve fails).
> - Using radius dimensions where drawings use diameters.

> [!pagefoot]
> [[54 Source Notes|← Source notes]] [[54 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
