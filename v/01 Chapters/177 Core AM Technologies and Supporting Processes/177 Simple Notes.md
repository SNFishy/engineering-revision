---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 177
page: "simple"
field: "mfg"
tags: ["oc/ch177", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 177"]]})
```

> [!tabs]
> [[177 Source Notes|Source]] **Simple** [[177 Trainers|Trainers]] [[177 Derivations|Derivs]] [[177 Flashcards|Flashcards]] [[177 Practice Questions|Questions]] [[177 Exam Paper|Paper]] [[177 Definitions|Defs]] [[177 Equations|Eqns]] [[176 Simple Notes|◀ 176]] [[178 Simple Notes|178 ▶]]

# 177 · Core AM Technologies and Supporting Processes (simple)

> [!lede]
> Notes for chapter 177 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 177, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 177, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 177})
```

> [!oneline] In one sentence
> The seven AM process families are material extrusion, vat photopolymerisation, powder bed fusion, material jetting, binder jetting, directed energy deposition and sheet lamination, each suited to different materials and parts.

## The big ideas
- **Material extrusion (FDM/FFF)**: melted filament through a nozzle; cheap, common.
- **Vat photopolymerisation (SLA, DLP)**: UV cures liquid resin; fine detail.
- **Powder bed fusion (SLS, SLM/DMLS, EBM)**: laser or electron beam fuses powder; strong metal and nylon parts.
- **Material jetting**: droplets cured by UV; multi-colour.
- **Binder jetting**: glue binds powder, then sinter.
- **Directed energy deposition**: feed wire or powder into a melt pool; repairs and large parts.
- **Sheet lamination**: bonded sheets cut to shape.
- **Supports**, **post-processing** (heat treatment, HIP, machining) are part of the process.

## Common mistakes
- Mixing up SLA (resin) with SLS (powder).
- Forgetting metal parts usually need stress relief and support removal.

## The seven categories
- **Material extrusion** (fused deposition modelling or FFF): melted thermoplastic filament is extruded through a nozzle. Cheap and widely available, but has visible layers and is weaker between layers.
- **Vat photopolymerisation** (SLA, DLP): a liquid resin is selectively cured by light, layer by layer. Very fine detail and smooth surfaces; resins can be brittle and need post-curing.
- **Powder bed fusion** (SLS for polymers, SLM/DMLS and electron beam melting for metals): a laser or electron beam fuses powder layer by layer. Strong, complex parts without supports (for polymers); metal parts need supports and stress relief.
- **Material jetting**: droplets of material are jetted and cured, like an inkjet printer. Can print multiple materials and colours with high accuracy.
- **Binder jetting**: a liquid binder glues powder particles together; the part is then sintered (for metals) or infiltrated. Fast and scalable, but parts shrink during sintering.
- **Directed energy deposition** (DED): material (powder or wire) is melted as it is deposited by a laser, electron beam or arc. Used for large metal parts and repairs.
- **Sheet lamination**: sheets of material are bonded and cut. Less common.

## Supporting processes
AM parts rarely come off the machine finished. **Post-processing** includes:
- removing **supports** and excess powder,
- **heat treatment** to relieve residual stresses and improve properties,
- **hot isostatic pressing (HIP)**, which uses heat and pressure to close internal pores in metal parts, greatly improving fatigue strength,
- **machining** critical surfaces for accuracy,
- **surface finishing** such as polishing, blasting or coating.

## Process parameters
Each process has many parameters (laser power, scan speed, layer thickness, hatch spacing, temperatures) that affect quality. In metal powder bed fusion, the **energy density** must be right: too low gives lack-of-fusion pores, and too high causes keyhole porosity and spatter.

## Choosing a process
The choice depends on the material, required strength, accuracy, surface finish, part size, quantity and cost. A plastic prototype might use FFF, a detailed dental model SLA, functional nylon parts SLS, and an aerospace bracket metal powder bed fusion followed by HIP and machining.

> [!pagefoot]
> [[177 Source Notes|← Source notes]] [[177 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
