---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 54
page: "cards"
field: "cad"
tags: ["oc/ch54", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 54"]]})
```

> [!tabs]
> [[54 Source Notes|Source]] [[54 Simple Notes|Simple]] [[54 Trainers|Trainers]] [[54 Derivations|Derivs]] **Flashcards** [[54 Practice Questions|Questions]] [[54 Exam Paper|Paper]] [[54 Definitions|Defs]] [[54 Equations|Eqns]] [[53 Flashcards|◀ 53]] [[55 Flashcards|55 ▶]]

# 54 · Pulley · Flashcards

> [!lede]
> 15 flashcards for chapter 54. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Revolve
#flashcards/oc/ch54/revolve
What does Revolve Boss/Base do?::Creates a solid by rotating a sketch profile about an axis.
What defines the axis of revolution?::A centerline (or line/edge) in the sketch.
What is a half-profile?::Half of the cross-section on one side of the axis.
Why must the profile not cross the axis?::It would create self-intersecting geometry and the revolve fails.
How do you create a diametric dimension?::Smart Dimension from the entity to the centerline, then move the cursor past the centerline.
Typical revolve angle for a full pulley?::360°.

## Symmetry
#flashcards/oc/ch54/symmetry
What is body-level mirroring?::Mirroring the whole solid body about a plane.
When is mirroring the body preferred?::When the entire part is symmetric about a plane.
Why anchor sketches to the origin?::It keeps symmetry and makes the model easy to mirror and position.
What is a pulley?::A wheel with a grooved rim that carries a belt or rope.

## Definitions
#flashcards/oc/ch54/definitions
Define: Revolve Boss/Base::Feature rotating a sketch about an axis to form a solid.
Define: Axis of revolution::The line about which a profile is revolved.
Define: Half-profile::One side of an axisymmetric cross-section.
Define: Diametric dimension::A dimension showing a diameter measured across a centerline.
Define: Mirror body::Feature copying a solid body symmetrically across a plane.

> [!pagefoot]
> [[54 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
