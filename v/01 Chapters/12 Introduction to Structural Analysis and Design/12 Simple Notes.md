---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 12
page: "simple"
field: "civil"
tags: ["oc/ch12", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 12"]]})
```

> [!tabs]
> [[12 Source Notes|Source]] **Simple** [[12 Trainers|Trainers]] [[12 Derivations|Derivs]] [[12 Flashcards|Flashcards]] [[12 Practice Questions|Questions]] [[12 Exam Paper|Paper]] [[12 Definitions|Defs]] [[12 Equations|Eqns]] [[11 Simple Notes|◀ 11]] [[13 Simple Notes|13 ▶]]

# 12 · Introduction to Structural Analysis and Design (simple)

> [!lede]
> Notes for chapter 12 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 12, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 12, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 12})
```

> [!oneline] In one sentence
> Structural engineering means designing structures that are strong, stiff, stable and economical; analysis predicts the forces and deflections in an idealised model, and design uses those results to choose members and materials, repeating until every requirement is met.

## What structural engineers do (1.1)
- A [[12 Definitions#Structure|structure]] carries loads safely to its supports. It must be **strong** (no failure), **stiff** (no excessive deflection), **stable** (no buckling or overturning) and **economical**.

## Types of structural system (1.2)
- [[12 Definitions#Truss|Trusses]]: pinned members, axial forces only. [[12 Definitions#Beam|Beams]]: bending and shear. [[12 Definitions#Frame|Frames]]: rigid joints, axial + shear + bending. Cables: tension. Arches: compression. Plates and shells: surfaces.

## Analysis (1.3)
- Analysis turns the real structure into a [[12 Definitions#Mathematical model|mathematical model]] (lines, pins, idealised supports and loads) and calculates reactions, internal forces, stresses and deflections.
- Usual assumptions: linear elastic, small deflections, static loading.

## Design (1.4)
- Design is iterative: guess sizes, analyse, check against code limits for strength and serviceability, then revise.
- [[12 Definitions#Limit state design|Limit state / LRFD]] multiplies loads up and resistances down by factors to cover uncertainty.

## What structural analysis is for
A structure is anything built to carry loads safely to the ground: a bridge, a building frame, a roof truss or a crane. **Structural analysis** works out how the structure responds to its loads, meaning the reactions at its supports, the internal forces in each member, and how much it deflects. **Structural design** then chooses members and materials so that those forces and deflections stay within safe limits at a sensible cost. The two go round in a loop: you guess sizes, analyse, check, adjust and analyse again.

## Loads a structure must carry
Loads come in a few families.
- **Dead loads** are permanent: the self-weight of the structure and fixed finishes such as floors and cladding. They are known fairly accurately.
- **Live loads** come and go: people, furniture, vehicles, stored goods. Codes give typical values per square metre for offices, homes, car parks and so on.
- **Environmental loads** include wind, snow, earthquakes, temperature changes and water pressure. They vary with location and are usually found from maps and formulas in design codes.
Because loads are uncertain, designers combine them with **load factors** (for example, multiply dead load by 1.2 and live load by 1.6) to make sure the structure is safe even if loads are larger than expected.

## Types of structural members
Members are classified by how they carry load. **Ties** carry tension and **struts** or columns carry compression along their length. **Beams** carry loads across their length by bending. **Trusses** are frameworks of straight members joined at their ends so each member carries mainly tension or compression, which uses material very efficiently. **Frames** have rigid joints, so members carry bending as well as axial force. **Cables** and **arches** carry load by changing shape: cables in pure tension, arches mostly in compression.

## Idealising a real structure
Real structures are complicated, so analysis starts with an **idealised model**: members become lines, connections become pins or rigid joints, and supports become rollers (one reaction), pins (two reactions) or fixed supports (two reactions plus a moment). Choosing the right model is a skill. A welded steel connection is usually modelled as rigid, while a bolted connection through a web cleat is often treated as a pin. The model must be simple enough to analyse but true enough that the answers are reliable.

## The design process
Design usually moves through stages: understanding the client's needs, choosing a structural system (for example steel frame or concrete), estimating loads, preliminary sizing using rules of thumb, detailed analysis, member design to a code, and finally drawings and specifications. Throughout, engineers consider safety, serviceability (deflections, vibration, cracking), durability, cost, buildability and the environment.

> [!mistake] Common mistakes
> - Thinking analysis and design are separate one-off steps; they loop.
> - Forgetting serviceability (deflection, vibration) when only checking strength.

> [!pagefoot]
> [[12 Source Notes|← Source notes]] [[12 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
