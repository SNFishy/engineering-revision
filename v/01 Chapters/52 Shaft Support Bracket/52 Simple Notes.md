---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 52
page: "simple"
field: "cad"
tags: ["oc/ch52", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 52"]]})
```

> [!tabs]
> [[52 Source Notes|Source]] **Simple** [[52 Trainers|Trainers]] [[52 Derivations|Derivs]] [[52 Flashcards|Flashcards]] [[52 Practice Questions|Questions]] [[52 Exam Paper|Paper]] [[52 Definitions|Defs]] [[52 Equations|Eqns]] [[51 Simple Notes|◀ 51]] [[53 Simple Notes|53 ▶]]

# 52 · Shaft Support Bracket (simple)

> [!lede]
> Notes for chapter 52 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 52, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 52, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 52})
```

> [!oneline] In one sentence
> Parametric modelling lets dimensions and relations drive geometry, so choosing a good first sketch plane and fully defining sketches keeps the design intent when things change.

## Parametric modelling
- [[52 Definitions#Parametric modeling|Parametric]]: dimensions and constraints define geometry; change a value and the model updates.
- [[52 Definitions#Design intent|Design intent]]: how the part should behave when edited (e.g. hole stays centred).

## First sketch plane
- Orient so the Front view shows the most descriptive shape. Keep it simple: break complex shapes into steps.

## Sketching well
- Centerlines, circles and lines anchored to origin. Relations: tangent, equal, [[52 Definitions#Coradial relation|coradial]], vertical, horizontal. Trim Entities to tidy.
- Avoid under-defined geometry, duplicate entities and disconnected endpoints.

## Finishing
- Fillets to smooth intersections; secondary features referencing existing geometry.

## Thinking in features
A shaft support bracket introduces the habit of breaking a part into simple features: a base plate, an upright, a boss for the shaft, and holes. Before touching the software, look at the part and decide which features to make and in which order. Usually you start with the largest, simplest solid, add the main secondary shapes, then cut holes, and finish with fillets and chamfers.

## Sketching on faces
Features don't have to start on the three standard planes. You can sketch directly on any flat face of the model. This keeps new features attached to existing geometry, so if the base gets thicker, a feature sketched on its top face moves up with it. That is an example of **design intent**: the model behaves the way the real design should.

## End conditions
Extrudes and cuts have **end conditions** that say how far they go: Blind (a fixed distance), Through All, Up To Next, Up To Surface, Up To Vertex, Mid Plane (equally both sides of the sketch plane) and others. Choosing the right one captures intent: a bolt hole should usually be **Through All** so it stays through even if the plate thickens, while a pocket might be Blind to a fixed depth.

## Mirroring and symmetry
Many brackets are symmetrical. Instead of modelling both sides, model one and use the **Mirror** feature about a plane, or sketch with **centrelines** and symmetric relations. Then a change on one side updates the other automatically, and the part cannot accidentally become lopsided.

## Fillets and edge treatment
Real parts rarely have perfectly sharp edges. **Fillets** (rounded edges) reduce stress concentrations and make parts safer to handle; **chamfers** (angled edges) help with assembly and remove burrs. Fillets are usually added near the end of the feature tree, because they depend on edges that other features create, and adding them early makes the model harder to edit.

## Material and mass
Assigning a material (for example plain carbon steel or 6061 aluminium) lets SOLIDWORKS calculate mass, centre of gravity and moments of inertia, and gives the part a realistic appearance. These properties are needed later for assemblies, motion studies and analysis.

> [!mistake] Common mistakes
> - Choosing the Top plane by habit when the profile belongs on Front.
> - Overlapping duplicate lines that break the extrude.

> [!pagefoot]
> [[52 Source Notes|← Source notes]] [[52 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
