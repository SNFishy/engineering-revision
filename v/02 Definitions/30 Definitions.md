---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 30
page: "defs"
field: "elec"
tags: ["oc/ch30", "oc/defs"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 30"]]})
```

> [!tabs]
> [[30 Source Notes|Source]] [[30 Simple Notes|Simple]] [[30 Trainers|Trainers]] [[30 Derivations|Derivs]] [[30 Flashcards|Flashcards]] [[30 Practice Questions|Questions]] [[30 Exam Paper|Paper]] **Defs** [[30 Equations|Eqns]] [[29 Definitions|◀ 29]] [[31 Definitions|31 ▶]]

# 30 · DC Network Analysis · Definitions

> [!lede]
> Chapter 30: DC Network Analysis

> [!about]- How this page works
> All chapters together: [[All Definitions]].

## Definitions this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Definitions", "chapter": true})
```

### Network analysis
Systematic methods for finding voltages and currents in circuits that cannot be simplified by series/parallel rules.

### Branch current method
Writing KCL and KVL equations with one unknown current per branch.

### Mesh current
A hypothetical current circulating around one loop (mesh) of a planar circuit.

### Node voltage method
Solving for node voltages relative to a reference node using KCL.

### Millman's theorem
The common voltage across parallel source-resistor branches equals Σ(E/R)/Σ(1/R).

### Superposition theorem
In a linear network, the total response equals the sum of responses to each source acting alone.

### Thévenin's theorem
A linear two-terminal network is equivalent to a voltage source in series with a resistance.

### Norton's theorem
A linear two-terminal network is equivalent to a current source in parallel with a resistance.

### Maximum power transfer
A load receives maximum power when its resistance equals the source's Thévenin resistance.

### Delta–Y conversion
Transformation between triangle (Δ) and star (Y) resistor networks with identical terminal behaviour.
