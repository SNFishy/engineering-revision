---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 179
page: "simple"
field: "mfg"
tags: ["oc/ch179", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 179"]]})
```

> [!tabs]
> [[179 Source Notes|Source]] **Simple** [[179 Trainers|Trainers]] [[179 Derivations|Derivs]] [[179 Flashcards|Flashcards]] [[179 Practice Questions|Questions]] [[179 Exam Paper|Paper]] [[179 Definitions|Defs]] [[179 Equations|Eqns]] [[178 Simple Notes|◀ 178]] [[180 Simple Notes|180 ▶]]

# 179 · Design for Additive Manufacturing (simple)

> [!lede]
> Notes for chapter 179 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 179, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 179, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 179})
```

> [!oneline] In one sentence
> Design for additive manufacturing (DfAM) exploits what AM does well, such as lattices, topology optimisation and part consolidation, while respecting its limits like overhangs, supports, minimum features and orientation.

## The big ideas
- **Overhangs** beyond about 45° usually need supports.
- **Orientation** affects strength, supports, surface finish and build time.
- **Minimum features**: wall thickness, hole size, gaps.
- **Topology optimisation** removes material where it isn't needed.
- **Lattices** give light, stiff or energy-absorbing parts.
- **Part consolidation** merges many parts into one.
- **Allow for post-processing**: machining stock, support access, powder removal holes.

## Common mistakes
- Designing horizontal overhangs with no supports.
- Trapping unfused powder inside closed cavities.

## Designing for AM
**Design for additive manufacturing (DfAM)** means designing parts to take advantage of AM's strengths and avoid its weaknesses. Simply printing a part designed for machining often wastes AM's potential and can even create problems.

## Opportunities
- **Topology optimisation**: software removes material where it isn't needed under the given loads, producing organic, lightweight shapes.
- **Lattice structures**: internal lattices reduce weight while keeping stiffness, and can be tuned to absorb energy or promote bone growth in implants.
- **Part consolidation**: combining many parts into one reduces assembly, weight and failure points.
- **Internal channels**: conformal cooling channels in moulds, or fluid passages in manifolds, that follow complex paths impossible to drill.
- **Customisation**: patient-specific implants or personalised products.

## Constraints
- **Overhangs**: surfaces angled less than about 45° from horizontal may need supports, which add time and finishing work. Designing self-supporting angles avoids this.
- **Minimum feature size**: walls, holes and pins below the process's resolution won't print properly.
- **Trapped powder or resin**: enclosed cavities must have escape holes to remove unfused material.
- **Thermal distortion**: large flat areas and sudden thickness changes cause warping and residual stress in metal parts.
- **Build orientation** affects strength, surface finish, support needs, accuracy and cost.

## Post-processing in design
Designers must plan for post-processing: adding extra material (**machining allowance**) where surfaces need to be machined, providing access for support removal, and designing features for clamping during finishing.

## Tools
Modern CAD tools include generative design, topology optimisation, lattice generation and **build simulation**, which predicts distortion and residual stress so designs can be adjusted before printing.

## Thinking differently
The key mindset change is that complexity is cheap, but every part still has to be printable, removable, finishable and inspectable. Good DfAM balances these factors.

> [!summary]- Key points from the book
> - Direct Part Conversion – Reproducing a conventionally manufactured product using AM.
> - MfAM – Modifying a conventionally manufactured product to be successfully fabricated with AM.
> - DfAM – Re-architecting a product form to take advantage of AM design flexibility.

> [!pagefoot]
> [[179 Source Notes|← Source notes]] [[179 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
