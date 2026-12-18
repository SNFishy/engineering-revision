---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 70
page: "simple"
field: "cad"
tags: ["oc/ch70", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 70"]]})
```

> [!tabs]
> [[70 Source Notes|Source]] **Simple** [[70 Trainers|Trainers]] [[70 Derivations|Derivs]] [[70 Flashcards|Flashcards]] [[70 Practice Questions|Questions]] [[70 Exam Paper|Paper]] [[70 Definitions|Defs]] [[70 Equations|Eqns]] [[69 Simple Notes|◀ 69]] [[71 Simple Notes|71 ▶]]

# 70 · Drone Main Assembly (simple)

> [!lede]
> Notes for chapter 70 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 70, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 70, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 70})
```

> [!oneline] In one sentence
> The drone main assembly inserts sub-assemblies around a fixed frame, uses concentric, coincident, cylindrical and distance mates, and is checked by motion and interference detection.

## Hierarchy
- Insert sub-assemblies (arms) into the main assembly; keep part/assembly references in one folder; parent–child structure.

## Mates
- Concentric, Coincident, [[70 Definitions#Cylindrical mate|Cylindrical]] (allows rotation and slide), [[70 Definitions#Distance mate|Distance]] (spacing), Mate Alignment flip.
- Copy with Mates for fasteners and spacers; Move with Triad to reposition.

## Checks
- [[70 Definitions#Interference Detection|Interference Detection]] (Evaluate tab) lists overlapping volumes — fix before manufacture.

## Bringing the drone together
The main drone assembly combines the frame plate with the four arm sub-assemblies, the battery, flight controller and other parts. Inserting the arm sub-assembly once and repeating it with patterns or mirror shows how reuse saves time and keeps the design consistent.

## Patterns in assemblies
A **circular component pattern** around the drone's central axis can place four arms at 90° spacing. If the frame plate already has a hole pattern, a **pattern-driven component pattern** places components at each instance of that feature, so the hardware follows the holes automatically if their positions change.

## Mirror components
Some parts are left- and right-handed versions of each other. **Mirror Components** can either reuse the same part (when it is symmetrical) or create an opposite-hand version, saving modelling time.

## Mass properties and balance
For a drone, the **centre of mass** must be close to the geometric centre so it hovers level. Assigning materials (or overriding masses for bought-in parts like batteries and motors) lets **Mass Properties** report the total mass and the centre of mass. Designers adjust battery position to bring the centre of mass where it should be.

## Clearance checks
Spinning propellers need clearance from the frame and from each other. **Interference Detection** and **Clearance Verification** check this. A simple trick is to model the propeller sweep as a thin disc to make clearance problems easy to see.

## Large assemblies
As assemblies grow, they slow down. Using **lightweight** mode, simplified configurations of complex bought-in parts, and suppressing details not needed for the current task keeps the model responsive.

> [!mistake] Common mistakes
> - Ignoring interference results.
> - Moving files after assembly (broken references).

> [!pagefoot]
> [[70 Source Notes|← Source notes]] [[70 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
