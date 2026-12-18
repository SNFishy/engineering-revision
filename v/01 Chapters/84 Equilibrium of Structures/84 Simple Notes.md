---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 84
page: "simple"
field: "statics"
tags: ["oc/ch84", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 84"]]})
```

> [!tabs]
> [[84 Source Notes|Source]] **Simple** [[84 Trainers|Trainers]] [[84 Derivations|Derivs]] [[84 Flashcards|Flashcards]] [[84 Practice Questions|Questions]] [[84 Exam Paper|Paper]] [[84 Definitions|Defs]] [[84 Equations|Eqns]] [[83 Simple Notes|◀ 83]] [[85 Simple Notes|85 ▶]]

# 84 · Equilibrium of Structures (simple)

> [!lede]
> Notes for chapter 84 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 84, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 84, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 84})
```

> [!oneline] In one sentence
> Trusses are made of two-force members joined by pins, so each member is in pure tension or compression, found with the method of joints or the method of sections; frames and machines contain multi-force members and are taken apart piece by piece.

## Key points
- **Truss assumptions**: straight members, pinned joints, loads only at joints, so every member is a two-force member.
- **Method of joints**: start at a joint with at most two unknowns and use ΣF_x = 0, ΣF_y = 0 at each joint in turn.
- **Method of sections**: cut through up to three members and use the three rigid-body equations on one side. Fastest when you want one or two member forces.
- **Zero-force members**: at an unloaded joint with two non-collinear members, both carry zero. At an unloaded joint with three members where two are collinear, the third carries zero.
- **Sign convention**: assume tension (pulling on the joint). A negative answer means compression.
- **Frames and machines**: contain multi-force members. Draw a free-body diagram for each member, and use Newton's third law at the shared pins.

## Common mistakes
- Treating a multi-force member as a two-force member.
- Losing track of the tension/compression sign.

## Structures made of members
Statics also applies to structures built of several connected members: **trusses**, **frames** and **machines**. The method is to separate the structure into parts and apply equilibrium to each part, using Newton's third law at the connections: the force one member exerts on another is equal and opposite to the force it receives.

## Trusses
A truss is made of straight members joined at their ends by pins, with loads applied only at the joints. That makes every member a **two-force member** carrying pure tension or compression. Trusses are efficient and widely used in bridges, roofs and towers.

- The **method of joints** applies ΣF_x = 0 and ΣF_y = 0 at each joint, starting with a joint that has only two unknowns. Assuming every member is in tension (pulling away from the joint) means a negative answer simply indicates compression.
- The **method of sections** cuts through the truss to expose up to three unknown member forces, and uses the three equilibrium equations for one side. Taking moments about the point where two of the cut members meet gives the third directly.
- **Zero-force members** carry no load under a given loading and can often be spotted by inspection: at an unloaded joint with two non-collinear members, both are zero; at an unloaded joint with three members where two are collinear, the third is zero.

## Frames and machines
**Frames** are structures with at least one **multi-force member** (a member with forces at more than two points, so it carries bending). **Machines** are similar but contain moving parts and transmit forces, like pliers or a car jack. To analyse them, take the structure apart, draw a free-body diagram of each member showing the pin forces as equal and opposite pairs, and solve the equations member by member.

*Worked example.* In a pair of pliers, a hand force of 100 N applied 100 mm from the pivot produces a gripping force at the jaws, 25 mm from the pivot, of 100 × 100/25 = 400 N. Moment equilibrium on one handle about the pin gives this mechanical advantage directly.

## Checking answers
After solving, check equilibrium on the whole structure or a part you didn't use, and see if the results make sense. For example, top chords of a simply supported truss under downward loads should be in compression and bottom chords in tension.

> [!summary]- Key points from the book
> - Two-force members provide one useful equilibrium equation and can determine one unknown.
> - In two dimensions, rigid bodies result in two scalar force equations and one scalar moment equation. Up to three unknowns can be determined.
> - In three dimensions, rigid bodies produce three scalar force equations and scalar three moment equations. Up to six unknowns can be determined.

> [!pagefoot]
> [[84 Source Notes|← Source notes]] [[84 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
