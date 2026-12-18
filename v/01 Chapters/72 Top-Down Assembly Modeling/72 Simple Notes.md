---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 72
page: "simple"
field: "cad"
tags: ["oc/ch72", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 72"]]})
```

> [!tabs]
> [[72 Source Notes|Source]] **Simple** [[72 Trainers|Trainers]] [[72 Derivations|Derivs]] [[72 Flashcards|Flashcards]] [[72 Practice Questions|Questions]] [[72 Exam Paper|Paper]] [[72 Definitions|Defs]] [[72 Equations|Eqns]] [[71 Simple Notes|◀ 71]] [[73 Simple Notes|73 ▶]]

# 72 · Top-Down Assembly Modeling (simple)

> [!lede]
> Notes for chapter 72 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 72, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 72, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 72})
```

> [!oneline] In one sentence
> Top-down modelling designs new parts inside the assembly, using neighbouring parts' geometry as references so the new part fits and updates when the assembly changes.

## Bottom-up vs top-down
- [[72 Definitions#Bottom-up design|Bottom-up]]: model each part alone, then assemble. [[72 Definitions#Top-down design|Top-down]]: create parts in context of the assembly.

## Workflow (propeller protector)
- Insert → Component → New Part; pick a face/plane; sketch with [[72 Definitions#Convert Entities|Convert Entities]] from neighbouring parts.
- Features: Extruded Boss, [[72 Definitions#Thin feature|Thin Feature]], Sweep, Circular Pattern.
- Edit Component mode toggles part editing; save the virtual part externally.

## Pros and cons
- Better fit and alignment; parts update automatically. Risk: [[72 Definitions#External reference|external references]] can break or rebuild slowly.

## Bottom-up and top-down
In **bottom-up** modelling, each part is designed separately and then assembled. In **top-down** modelling, parts are designed in the context of the assembly, so their sizes and positions can be taken directly from other parts. Top-down is useful when parts must fit each other exactly, such as a cover that must match a housing or a bracket that must line up with existing holes.

## In-context editing
In an assembly, you can **edit a part in context**: the other components remain visible, and you can sketch on their faces and use their edges with Convert Entities or Offset Entities. Features created this way are linked to the other parts, shown by **external references** (an arrow "->" in the tree). If the referenced part changes, the in-context part updates to match.

## Layout sketches
A powerful top-down approach is to start with a **layout sketch** in the assembly that captures key dimensions, such as shaft centres, overall envelope and mounting points, and build parts that reference it. Changing the layout then drives the whole design. This keeps the important design decisions in one place.

## Risks of external references
External references are powerful but can become tangled. If a part references another part that references it back (circular references), or if files are renamed or moved, rebuild errors appear. Good practice is to reference the layout sketch or a few stable parts rather than everything, and to **lock** or **break** references once a part's design is final, so it doesn't change unexpectedly.

## When to use which
Most real projects mix both approaches: standard and independent parts are modelled bottom-up, while parts that must fit closely to others are made top-down. The key is to plan which parts drive which, so the model remains understandable to other engineers.

> [!mistake] Common mistakes
> - Forgetting to save in-context (virtual) parts to files.
> - Circular references between parts.

> [!pagefoot]
> [[72 Source Notes|← Source notes]] [[72 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
