---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 181
page: "simple"
field: "mfg"
tags: ["oc/ch181", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 181"]]})
```

> [!tabs]
> [[181 Source Notes|Source]] **Simple** [[181 Trainers|Trainers]] [[181 Derivations|Derivs]] [[181 Flashcards|Flashcards]] [[181 Practice Questions|Questions]] [[181 Exam Paper|Paper]] [[181 Definitions|Defs]] [[181 Equations|Eqns]] [[180 Simple Notes|◀ 180]] [[182 Simple Notes|182 ▶]]

# 181 · Additive Manufacturing Qualification (simple)

> [!lede]
> Notes for chapter 181 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 181, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 181, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 181})
```

> [!oneline] In one sentence
> Qualification shows that an AM machine, material and process reliably produce parts that meet requirements, through installation, operational and performance qualification plus testing and inspection.

## The big ideas
- **IQ / OQ / PQ**: installation, operational and performance qualification.
- **Locked parameters** after qualification.
- **Witness coupons** built alongside parts for testing.
- **Testing**: tensile, fatigue, density, chemistry, metallography.
- **NDT**: CT scanning, ultrasonic, dye penetrant.
- **In-situ monitoring**: melt-pool and layer cameras.

## Common mistakes
- Skipping fatigue testing for dynamic parts.
- Relying only on surface inspection for internal defects.

## Qualification
**Qualification** demonstrates that a material, process, machine or part consistently meets its requirements. It is the evidence base that supports certification. AM qualification is particularly demanding because so many variables affect the final part.

## What is qualified
- **Materials**: feedstock specifications (powder chemistry, particle size) and resulting properties.
- **Machines**: each machine is checked to show it produces consistent results; even machines of the same model can differ.
- **Processes**: the full set of parameters, including build preparation, printing and post-processing.
- **Parts**: the specific part design, orientation, location on the build plate and inspection plan.
- **People**: operators and inspectors are trained and qualified.

## Testing
Qualification uses **test coupons** printed alongside parts, or in dedicated builds, to measure tensile strength, fatigue life, density and microstructure. Statistical methods account for variability, using enough samples to establish reliable **design allowables**. Parts may also be destructively tested (cut up) to check internal quality.

## Inspection methods
**Non-destructive inspection (NDI)** checks parts without damaging them. **CT scanning** (X-ray computed tomography) is especially valuable for AM, revealing internal pores and checking internal channels and lattices. Other methods include dye penetrant, ultrasonic and dimensional inspection with coordinate measuring machines or 3D scanners. AM's complex shapes and rough surfaces make some traditional methods difficult.

## In-situ monitoring
Many AM machines monitor the process as it happens: melt pool cameras, layer imaging and thermal sensors. These data can spot problems during the build and may reduce the amount of post-build inspection needed in future.

## Equivalence and change control
Once qualified, any change (new powder supplier, software update, different machine) may affect quality. **Equivalence testing** demonstrates that the change doesn't degrade results. Good **configuration management** tracks every variable that could matter.

> [!pagefoot]
> [[181 Source Notes|← Source notes]] [[181 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
