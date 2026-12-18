---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 178
page: "simple"
field: "mfg"
tags: ["oc/ch178", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 178"]]})
```

> [!tabs]
> [[178 Source Notes|Source]] **Simple** [[178 Trainers|Trainers]] [[178 Derivations|Derivs]] [[178 Flashcards|Flashcards]] [[178 Practice Questions|Questions]] [[178 Exam Paper|Paper]] [[178 Definitions|Defs]] [[178 Equations|Eqns]] [[177 Simple Notes|◀ 177]] [[179 Simple Notes|179 ▶]]

# 178 · AM Materials (simple)

> [!lede]
> Notes for chapter 178 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 178, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 178, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 178})
```

> [!oneline] In one sentence
> AM materials include polymers, metals, ceramics and composites, and their final properties depend strongly on the process, build orientation, porosity and post-processing.

## The big ideas
- **Polymers**: PLA, ABS, PETG, nylon (PA12), PEEK, photopolymer resins.
- **Metals**: titanium Ti-6Al-4V, aluminium AlSi10Mg, stainless 316L, Inconel 718, tool steels.
- **Ceramics** and **composites** (chopped or continuous fibre).
- **Powder quality**: particle size, shape, flowability, reuse limits.
- **Defects**: porosity, lack of fusion, residual stress, cracking.
- **Properties** can match or beat cast material after heat treatment and HIP.

## Common mistakes
- Assuming a datasheet value applies regardless of build orientation.
- Reusing powder indefinitely without testing.

## Materials for AM
AM materials include polymers, metals, ceramics and composites. Their form (filament, resin, powder, wire) depends on the process. The material's behaviour during printing (melting, solidifying, curing) strongly affects the final part's properties.

## Polymers
- **Thermoplastics** like PLA, ABS, PETG, nylon and high-performance PEEK and PEI are used in extrusion and powder bed fusion. They can be remelted.
- **Photopolymers** are liquid resins cured by light in vat polymerisation and jetting. Properties range from rigid to flexible to castable.
Polymer parts can be anisotropic and sensitive to moisture and UV light.

## Metals
Common AM metals include **titanium alloys** (Ti-6Al-4V, for aerospace and medical implants), **nickel superalloys** (Inconel 718 and 625, for high-temperature parts), **stainless steels** (316L, 17-4PH), **aluminium alloys** (AlSi10Mg) and **tool steels**. Powder quality matters: particle size distribution, shape (spherical flows better), chemistry and moisture all affect the build.

## Microstructure
Metal AM involves very rapid melting and cooling, producing fine, sometimes unusual microstructures. Grains can grow in the build direction (columnar grains), making properties **anisotropic**. Rapid cooling creates **residual stresses** that can distort parts or cause cracks. Heat treatment and HIP adjust microstructures and relieve stresses.

## Defects
Common defects include **porosity** (gas pores and lack-of-fusion voids), **cracking**, **surface roughness**, unmelted particles and inclusions. These reduce strength, especially **fatigue** strength, which is critical for aerospace parts. Process control and post-processing minimise them.

## Powder reuse
Unused powder in powder bed processes can be reused, but it changes over time (oxidation, particle shape changes), so it is sieved, tested and often blended with fresh powder. Tracking powder history is part of quality control.

## Ceramics and composites
Ceramics can be printed by binder jetting or vat polymerisation with ceramic-loaded resins, then sintered. Composite filaments containing chopped or continuous fibres (carbon, glass) give stronger, stiffer printed parts.

> [!summary]- Key points from the book
> - Relatively simple shapes of many ceramic applications and limitations on complexity due to the brittle nature of ceramics
> - Existing low-cost methods to fabricate shapes
> - Typical challenges of sintering of ceramics are the same for AM, so the lead time savings is minimal

> [!pagefoot]
> [[178 Source Notes|← Source notes]] [[178 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
