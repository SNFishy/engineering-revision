---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 106
page: "simple"
field: "airframe"
tags: ["oc/ch106", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 106"]]})
```

> [!tabs]
> [[106 Source Notes|Source]] **Simple** [[106 Trainers|Trainers]] [[106 Derivations|Derivs]] [[106 Flashcards|Flashcards]] [[106 Practice Questions|Questions]] [[106 Exam Paper|Paper]] [[106 Definitions|Defs]] [[106 Equations|Eqns]] [[105 Simple Notes|◀ 105]] [[107 Simple Notes|107 ▶]]

# 106 · Aircraft Metal Structural Repair (simple)

> [!lede]
> Notes for chapter 106 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 106, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 106, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 106})
```

> [!oneline] In one sentence
> Sheet-metal repairs restore the original strength, stiffness and shape of a damaged part by cleaning up the damage, then adding a doubler or patch with the right rivet type, size, spacing and edge distance.

## The big ideas
- **Alloys**: 2024-T3 for skins (strong, fatigue-resistant), 7075-T6 for high strength; Alclad has a pure-aluminium coating against corrosion.
- **Rivets**: AN470 universal head and MS20426 countersunk (100°). Head codes: AD (2117, no mark, driven as received), D and DD need heat treating ("icebox").
- **Rivet size**: diameter about 3 × the thickness of the thickest sheet.
- **Edge distance**: 2–2.5D; **pitch**: 3–12D (usually 4–6D); **transverse pitch**: 75% of pitch.
- **Bend allowance**: the length of the neutral axis around a bend; setback = (R + T) for a 90° bend.
- **Damage types**: negligible, repairable by patching, repairable by insertion, or replace.
- **Stop-drilling** a crack tip stops it from growing.

## Common mistakes
- Using a bend radius below the minimum for the alloy, causing cracks.
- Too small an edge distance, which tears out the rivet.

## Aircraft metals
Most aircraft structures are made of **aluminium alloys** because they are light, strong and resistant to corrosion. Common alloys include 2024 (strong, good fatigue resistance, used for skins and fuselage structures) and 7075 (stronger but less tough). They are often **clad** with a thin layer of pure aluminium for corrosion protection. Steel is used where strength is critical (landing gear, engine mounts), and titanium where high temperatures or strength-to-weight matter.

## Heat treatment and tempers
Aluminium alloys are strengthened by **heat treatment**: heating to dissolve alloying elements, **quenching** in water, and then **ageing** to let tiny particles form that block dislocations. The **temper designation** (such as -T3 or -T6) tells you which treatment a part has had. Using the wrong temper in a repair can leave a part much weaker than intended.

## Riveting
Most aircraft structure is joined with **rivets**. Solid rivets are identified by codes for their head shape, material, diameter (in 1/32 in) and length (in 1/16 in). Rules guide rivet layout: **edge distance** (usually at least two rivet diameters from the edge) and **pitch** (spacing along a row, typically three to four diameters). A correctly driven rivet has a shop head about 1.5 diameters wide and 0.5 diameters tall. Rivets are chosen so that the rivet and sheet are of similar strength. Some alloys (2017 and 2024 "icebox" rivets) must be kept cold after heat treatment, or they harden before they can be driven.

## Blind fasteners
Where only one side of a structure can be reached, **blind rivets** and fasteners (like Cherry-Max) are used. They are installed from one side with a special tool that pulls a stem to form the head on the hidden side.

## Repair principles
A structural repair must restore the original **strength, stiffness and shape**, and not add unnecessary weight. Damage is first removed by cutting it out to a smooth shape with rounded corners (sharp corners concentrate stress and start cracks). Then a **doubler** or patch is added, with enough rivets on each side of the damage to carry the load across. Repairs follow the aircraft's **structural repair manual (SRM)** or approved data such as AC 43.13-1B.

## Sheet metal forming
Metal is bent around a **bend radius** that depends on the material and thickness. Bending too tightly cracks the metal. Bend allowance and **setback** calculations work out the flat length needed before bending, so the finished part has the right dimensions. **Relief holes** where two bends meet prevent cracking.

> [!pagefoot]
> [[106 Source Notes|← Source notes]] [[106 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
