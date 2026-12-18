---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 88
page: "cards"
field: "statics"
tags: ["oc/ch88", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 88"]]})
```

> [!tabs]
> [[88 Source Notes|Source]] [[88 Simple Notes|Simple]] [[88 Trainers|Trainers]] [[88 Derivations|Derivs]] **Flashcards** [[88 Practice Questions|Questions]] [[88 Exam Paper|Paper]] [[88 Definitions|Defs]] [[88 Equations|Eqns]] [[87 Flashcards|◀ 87]] [[89 Flashcards|89 ▶]]

# 88 · Moments of Inertia · Flashcards

> [!lede]
> 15 flashcards for chapter 88. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Second moment of area
#flashcards/oc/ch88/second-moment-of-area
Definition of the second moment of area about x?::I_x = ∫y² dA.
I of a rectangle about its centroidal axis?::bh³/12, with h perpendicular to the axis.
I of a rectangle about its base?::bh³/3.
I of a solid circle about a diameter?::πd⁴/64.
Polar moment of a solid circle?::J = πd⁴/32.
State the parallel axis theorem.::I = I_c + Ad², from the centroidal axis to a parallel axis d away.
What is the radius of gyration?::k = √(I/A).
How do you find I for a composite section?::Locate the centroid, shift each part's I with Ad², add them, subtract holes.
Why are I-beams efficient in bending?::Most of the material is in the flanges, far from the neutral axis, giving a large I.
How does mass moment of inertia differ from area moment?::It's ∫r² dm (kg·m²), used for rotational dynamics.

## Definitions
#flashcards/oc/ch88/definitions
Define: Second moment of area::I = ∫y² dA, a measure of how an area is distributed about an axis.
Define: Polar moment of inertia::J = ∫r² dA about an axis perpendicular to the area.
Define: Parallel axis theorem::I = I_c + Ad² for an axis parallel to a centroidal one.
Define: Radius of gyration::k = √(I/A), the distance at which the area could be concentrated.
Define: Mass moment of inertia::∫r² dm, a body's resistance to angular acceleration.

> [!pagefoot]
> [[88 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
