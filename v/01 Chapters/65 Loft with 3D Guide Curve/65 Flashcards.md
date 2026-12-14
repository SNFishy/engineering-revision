---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 65
page: "cards"
field: "cad"
tags: ["oc/ch65", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 65"]]})
```

> [!tabs]
> [[65 Source Notes|Source]] [[65 Simple Notes|Simple]] [[65 Trainers|Trainers]] [[65 Derivations|Derivs]] **Flashcards** [[65 Practice Questions|Questions]] [[65 Exam Paper|Paper]] [[65 Definitions|Defs]] [[65 Equations|Eqns]] [[64 Flashcards|◀ 64]] [[66 Flashcards|66 ▶]]

# 65 · Loft with 3D Guide Curve · Flashcards

> [!lede]
> 12 flashcards for chapter 65. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Key facts
#flashcards/oc/ch65/key-facts
What does a loft do?::Creates a solid that transitions between two or more profiles.
Loft vs sweep?::Loft blends different profiles; sweep moves one profile along a path.
What is a guide curve in a loft?::A curve that controls the shape between profiles.
What is a centerline loft parameter?::A path the loft sections follow through their centres.
Why use the Pierce relation for loft profiles?::To attach each profile to the guide curve so the loft follows it.
What causes a twisted loft?::Profiles selected in the wrong order or mismatched connector points.
Example profiles in this chapter?::Rectangle, circle and ellipse on separate planes.
How do you create many planes along a path?::Offset planes (number of planes setting).

## Definitions
#flashcards/oc/ch65/definitions
Define: Lofted Boss/Base::Feature blending multiple profiles into a solid.
Define: Guide curve::Curve that constrains a loft between profiles.
Define: Pierce relation::Relation tying a sketch point to a curve crossing the sketch plane.
Define: Connector::Loft handle showing which points on profiles correspond.

> [!pagefoot]
> [[65 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
