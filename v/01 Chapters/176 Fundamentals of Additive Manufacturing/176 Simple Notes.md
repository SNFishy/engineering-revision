---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 176
page: "simple"
field: "mfg"
tags: ["oc/ch176", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 176"]]})
```

> [!tabs]
> [[176 Source Notes|Source]] **Simple** [[176 Trainers|Trainers]] [[176 Derivations|Derivs]] [[176 Flashcards|Flashcards]] [[176 Practice Questions|Questions]] [[176 Exam Paper|Paper]] [[176 Definitions|Defs]] [[176 Equations|Eqns]] [[175 Simple Notes|◀ 175]] [[177 Simple Notes|177 ▶]]

# 176 · Fundamentals of Additive Manufacturing (simple)

> [!lede]
> Notes for chapter 176 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 176, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 176, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 176})
```

> [!oneline] In one sentence
> Additive manufacturing builds parts layer by layer from a digital model, which allows complex shapes, little waste and no tooling, but brings limits in speed, surface finish and certification.

## The big ideas
- **Workflow**: CAD model → STL/3MF → slicing → build → post-processing → inspection.
- **Additive vs subtractive**: adds material instead of cutting it away.
- **Advantages**: complex geometry, lattices, part consolidation, customisation, low tooling cost.
- **Limits**: build speed, size, anisotropy, surface roughness, cost per part at volume.
- **Seven ISO/ASTM 52900 process categories**.

## Common mistakes
- Assuming AM is always cheaper than machining.
- Ignoring that properties differ by build direction.

## What additive manufacturing is
**Additive manufacturing (AM)**, commonly called 3D printing, builds parts layer by layer from a digital model. This contrasts with **subtractive** manufacturing (machining material away from a block) and **formative** manufacturing (moulding, casting or forging material into shape).

## The process chain
Every AM process follows similar steps:
1. Create a 3D **CAD model**.
2. Convert it to a format like **STL** or **3MF**, describing the surface.
3. **Slice** it into layers and generate the machine instructions, including supports.
4. **Build** the part layer by layer.
5. **Remove** it from the machine and remove supports.
6. **Post-process**: clean, cure, heat-treat, machine or finish as needed.
7. **Inspect** and test.

## Advantages
- **Complexity is (nearly) free**: complex shapes, internal channels and lattices cost little more than simple ones.
- **No tooling**: no moulds or dies are needed, making one-off parts and small batches economical.
- **Customisation**: each part can be different, which suits medical implants and personalised products.
- **Part consolidation**: assemblies of many parts can be printed as one.
- **Lightweighting**: material can be placed only where needed.

## Limitations
AM is often slower and more expensive per part than conventional methods for large volumes. Parts can have **anisotropic** properties (weaker between layers), surface roughness, porosity and residual stresses. Build size is limited. Materials are more limited and often costlier. Quality assurance is challenging because each part's properties depend on the process.

## Where AM is used
AM is used for **prototyping** (its original use), tooling (jigs, fixtures and moulds), and increasingly for **end-use parts** in aerospace (fuel nozzles, brackets), medical (implants, surgical guides, dental aligners), automotive, energy and consumer products.

## The seven process categories
International standards define seven AM categories: material extrusion, vat photopolymerisation, powder bed fusion, material jetting, binder jetting, directed energy deposition and sheet lamination. Each has its own materials, strengths and weaknesses, covered in the next chapter.

> [!summary]- Key points from the book
> - Disruptive – AM doesn’t work like previous methods of manufacturing. It is additive by inception which requires different conceptual thinking and design rules.
> - Diverse – AM is a family of technologies but if you learn the Simplified View of AM: Layer, Energy and Material, you can likely describe any process.
> - Deployed – How an organization deploys AM is important. The TBGA AM Maturity Model provides a conceptual roadmap to build skills and grow the organizational knowledge to successfully adopt AM.
> - Developing – Along with the how you deploy AM, the 4 Building Blocks create a successful construct to reduce risk and friction within an organization as AM is inherently interdisciplinary. Review Questions

> [!pagefoot]
> [[176 Source Notes|← Source notes]] [[176 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
