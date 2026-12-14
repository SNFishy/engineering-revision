---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 12
page: "cards"
field: "civil"
tags: ["oc/ch12", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> [[12 Source Notes|Source]] [[12 Simple Notes|Simple]] [[12 Trainers|Trainers]] [[12 Derivations|Derivs]] **Flashcards** [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Flashcards|◀ 11]] [[13 Flashcards|13 ▶]]

# 12 · Introduction to Structural Analysis and Design · Flashcards

> [!lede]
> 24 flashcards for chapter 12. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Basics
#flashcards/oc/ch12/basics
What four properties must a structure have?::Strength, stiffness, stability and economy.
What is a structure?::An assembly of connected members that carries loads safely to its supports.
Difference between analysis and design?::Analysis predicts forces and deflections for a given structure; design chooses the structure (layout, members, sizes) to satisfy requirements.
Why is design iterative?::Member sizes affect the analysis results, so you assume, analyse, check and revise.

## Systems
#flashcards/oc/ch12/systems
How do truss members carry load?::Axial force only (tension or compression), because they are pinned and loaded at joints.
How do beams carry load?::By bending and shear.
What makes a frame different from a truss?::Rigid joints that transmit moment, so members carry bending as well as axial force.
What force does a cable carry?::Pure tension.
What force does an arch mainly carry?::Compression.
What is a funicular shape?::The shape a cable takes under a given load, carrying pure tension.
Give an example of a shell structure.::A dome (or a curved roof shell).

## Modelling
#flashcards/oc/ch12/modelling
What is a mathematical model of a structure?::An idealised representation with line members, idealised joints, supports and loads.
Three common analysis assumptions?::Linear elastic material, small displacements, static loads.
What is a serviceability requirement?::A limit on deflection, vibration or cracking under normal use.
What does LRFD stand for?::Load and resistance factor design.
Why are load factors used?::To allow for uncertainty in loads, material strength and analysis.

## Definitions
#flashcards/oc/ch12/definitions
Define: Structure::An assembly of members that transfers loads safely to the supports.
Define: Truss::A structure of straight, pin-connected members loaded at the joints, carrying axial forces.
Define: Beam::A member that carries transverse loads by bending and shear.
Define: Frame::A structure with rigidly connected members that resist axial force, shear and bending.
Define: Mathematical model::An idealised representation of a structure used for analysis.
Define: Limit state design::Design checking that ultimate and serviceability limit states are not exceeded, using partial factors.
Define: Serviceability::The ability of a structure to perform its function without excessive deflection, vibration or cracking.

## Equations
#flashcards/oc/ch12/equations
Write the equation: Factored design condition::$$\phi R_n \ge \sum \gamma_i Q_i$$

> [!pagefoot]
> [[12 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
