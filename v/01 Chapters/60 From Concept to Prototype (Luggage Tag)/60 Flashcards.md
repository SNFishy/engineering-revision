---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 60
page: "cards"
field: "cad"
tags: ["oc/ch60", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 60"]]})
```

> [!tabs]
> [[60 Source Notes|Source]] [[60 Simple Notes|Simple]] [[60 Trainers|Trainers]] [[60 Derivations|Derivs]] **Flashcards** [[60 Practice Questions|Questions]] [[60 Exam Paper|Paper]] [[60 Definitions|Defs]] [[60 Equations|Eqns]] [[59 Flashcards|◀ 59]] [[61 Flashcards|61 ▶]]

# 60 · From Concept to Prototype (Luggage Tag) · Flashcards

> [!lede]
> 18 flashcards for chapter 60. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Process
#flashcards/oc/ch60/process
Four stages of the design workflow in the luggage-tag chapter?::Problem definition, concept development, CAD modelling, prototyping.
What is a functional requirement?::What the product must do (e.g. attach securely, be readable, survive handling).
What is a constraint?::A limit the design must respect (size, material, printer, cost).
Why convert client statements into requirements?::So they are measurable and can guide and check CAD decisions.
Why sketch concepts by hand before CAD?::To explore many ideas quickly and communicate them.

## DFAM
#flashcards/oc/ch60/dfam
What does DFAM stand for?::Design for Additive Manufacturing.
Overhang rule of thumb for FDM?::Overhangs beyond about 45° from vertical need support.
Why does print orientation matter?::Parts are weakest between layers and orientation affects supports and finish.
Why avoid sharp corners in printed parts?::They concentrate stress and can crack.
Common luggage-tag design mistakes?::Thin text, small strap slot, sharp corners, unsupported overhangs.

## Export
#flashcards/oc/ch60/export
File format sent to a slicer?::STL (triangulated surface mesh).
What does STL resolution control?::The number/size of triangles approximating curved surfaces.
STL drawback?::No units, colour or feature history—just triangles.

## Definitions
#flashcards/oc/ch60/definitions
Define: Design requirement::A measurable statement of what a design must achieve.
Define: Design intent::Deliberate modelling choices so the model updates as intended.
Define: DFAM::Design for Additive Manufacturing: designing for 3D-printing constraints.
Define: Overhang::Part geometry projecting outward without material beneath.
Define: STL::Triangle-mesh file format used for 3D printing.

> [!pagefoot]
> [[60 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
