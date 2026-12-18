---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 180
page: "simple"
field: "mfg"
tags: ["oc/ch180", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 180"]]})
```

> [!tabs]
> [[180 Source Notes|Source]] **Simple** [[180 Trainers|Trainers]] [[180 Derivations|Derivs]] [[180 Flashcards|Flashcards]] [[180 Practice Questions|Questions]] [[180 Exam Paper|Paper]] [[180 Definitions|Defs]] [[180 Equations|Eqns]] [[179 Simple Notes|◀ 179]] [[181 Simple Notes|181 ▶]]

# 180 · Certification (simple)

> [!lede]
> Notes for chapter 180 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 180, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 180, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 180})
```

> [!oneline] In one sentence
> Certification is the formal approval that AM parts and processes meet regulatory standards, especially in aerospace and medical, which requires controlled, documented and repeatable processes.

## The big ideas
- **Regulators**: FAA and EASA for aircraft, FDA for medical devices.
- **Standards bodies**: ASTM, ISO, SAE (AMS), ASME, AWS.
- **Certification vs qualification**: certification is regulatory approval; qualification proves the process and part meet requirements.
- **Part classification** by criticality determines the effort.
- **Documentation and traceability** of material, machine, parameters and operators.

## Common mistakes
- Treating a single good build as proof of a certified process.
- Changing parameters after qualification without re-approval.

## Why certification matters
In regulated industries like aerospace and medical devices, parts must be **certified**: proven to meet safety requirements before they can be used. AM poses new challenges for certification because part properties depend so much on the process, and there is less historical data than for traditional methods.

## Who certifies
Aviation authorities (such as the FAA and EASA) certify aircraft and their parts. Medical regulators (like the FDA) approve medical devices. These bodies set the rules; manufacturers must show compliance through testing, analysis and documentation.

## What must be shown
For an AM part, manufacturers must typically demonstrate:
- that the **material** has consistent, well-characterised properties (strength, fatigue, fracture toughness) with statistically based design allowables,
- that the **process** is controlled and repeatable, with fixed parameters and qualified machines,
- that **each part** meets its requirements, through inspection and testing,
- that the **design** has adequate margins for the material's variability and defects.

## Process control
Because AM can produce different properties if anything changes (machine, powder lot, parameters, even the position on the build plate), certification often requires a "locked" process: parameters, materials and post-processing are fixed and documented. Changes require re-qualification.

## Standards
Standards from organisations like ASTM, ISO, SAE and AWS provide test methods, material specifications and process requirements for AM. They help establish common practices but are still evolving as the technology matures.

## A gradual approach
The first certified AM parts were less critical components, with more critical parts following as experience grew. A famous example is the jet engine fuel nozzle tip, which combined many parts into one printed part and has flown in large numbers. Each success builds the knowledge and data needed for further applications.

> [!pagefoot]
> [[180 Source Notes|← Source notes]] [[180 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
