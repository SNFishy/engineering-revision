---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 182
page: "simple"
field: "mfg"
tags: ["oc/ch182", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 182"]]})
```

> [!tabs]
> [[182 Source Notes|Source]] **Simple** [[182 Trainers|Trainers]] [[182 Derivations|Derivs]] [[182 Flashcards|Flashcards]] [[182 Practice Questions|Questions]] [[182 Exam Paper|Paper]] [[182 Definitions|Defs]] [[182 Equations|Eqns]] [[181 Simple Notes|◀ 181]] [[183 Simple Notes|183 ▶]]

# 182 · The Additive Manufacturing Digital Thread (simple)

> [!lede]
> Notes for chapter 182 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 182, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 182, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 182})
```

> [!oneline] In one sentence
> The digital thread links every piece of data about a part, from CAD and simulation through slicing, build logs and inspection, so the part is traceable and the process can improve.

## The big ideas
- **Data chain**: design → simulation → build file → machine logs → inspection → service.
- **File formats**: STL (mesh only) vs 3MF/STEP (richer data).
- **Digital twin**: a virtual model updated with real data.
- **Simulation** predicts distortion and stresses before printing.
- **Cybersecurity and IP**: build files must be protected from tampering and theft.

## Common mistakes
- Losing design intent by passing only an STL.
- Ignoring the risk of altered build files.

## What the digital thread is
The **digital thread** is the connected flow of data through a part's whole life: from design requirements and CAD, through simulation, build preparation, machine data, inspection results, to use in service and maintenance. In AM, where the part is created directly from digital data, this thread is especially important.

## Data at each stage
- **Design**: CAD models, requirements and simulations.
- **Build preparation**: orientation, supports, slicing and machine parameters.
- **Build**: machine logs, sensor data, powder lot information and environmental conditions.
- **Post-processing**: heat treatment records, machining data.
- **Inspection**: CT scans, dimensional reports, test results.
- **Service**: usage data, repairs and failures.

## Traceability
Linking all this data to each individual part provides **traceability**: if a problem appears later, engineers can trace back through the thread to the powder lot, machine and parameters used, and find other parts that might be affected. This is essential in regulated industries.

## Data formats and integrity
Converting between formats can lose information. For example, STL files describe only surface triangles, losing CAD's exact geometry and metadata. Newer formats like **3MF** carry more information, such as colours, materials and build data. Ensuring data isn't corrupted or tampered with is also important, since a changed file could produce a defective part.

## Digital twins
A **digital twin** is a virtual model of a physical part or system, updated with real data. In AM, a twin of each part can combine its design, build data and inspection results to predict its performance and remaining life.

## Cybersecurity and intellectual property
Because AM parts are defined entirely by digital files, protecting those files is critical: stolen designs can be copied, and altered files can introduce hidden defects. Encryption, access control and secure transfer are part of the AM digital thread.

> [!pagefoot]
> [[182 Source Notes|← Source notes]] [[182 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
