---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 84
page: "cards"
field: "statics"
tags: ["oc/ch84", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 84"]]})
```

> [!tabs]
> [[84 Source Notes|Source]] [[84 Simple Notes|Simple]] [[84 Trainers|Trainers]] [[84 Derivations|Derivs]] **Flashcards** [[84 Practice Questions|Questions]] [[84 Exam Paper|Paper]] [[84 Definitions|Defs]] [[84 Equations|Eqns]] [[83 Flashcards|◀ 83]] [[85 Flashcards|85 ▶]]

# 84 · Equilibrium of Structures · Flashcards

> [!lede]
> 16 flashcards for chapter 84. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Trusses
#flashcards/oc/ch84/trusses
What assumptions define an ideal truss?::Straight two-force members, pinned joints, loads applied only at joints.
What equations does the method of joints use?::ΣF_x = 0 and ΣF_y = 0 at each joint.
When is the method of sections best?::When you need a few member forces in the middle of a truss.
How many unknown members can one section cut?::Three, in 2D.
When is a member a zero-force member (two-member joint)?::When the joint has no load and the two members aren't collinear: both are zero.
When is a member zero-force at a three-member joint?::With no load and two members collinear, the third is zero.
A member force comes out negative after you assumed tension. What does it mean?::It's in compression.

## Frames and machines
#flashcards/oc/ch84/frames-and-machines
How do frames differ from trusses?::They contain multi-force members that carry bending.
What is a machine in statics?::A structure with moving parts that transmits and changes forces, e.g. pliers.
How are forces at a shared pin treated?::Equal and opposite on the two members (Newton's third law).

## Definitions
#flashcards/oc/ch84/definitions
Define: Truss::A structure of straight two-force members joined at pinned joints.
Define: Method of joints::Finding member forces from the equilibrium of each joint as a particle.
Define: Method of sections::Finding member forces by cutting the truss and applying rigid-body equilibrium to one part.
Define: Zero-force member::A truss member that carries no load under the given loading.
Define: Frame::A structure with at least one multi-force member, designed to stay still and carry loads.
Define: Machine::A structure with moving parts that changes input forces into output forces.

> [!pagefoot]
> [[84 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
