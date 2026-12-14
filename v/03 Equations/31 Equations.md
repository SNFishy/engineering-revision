---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 31
page: "eqns"
field: "elec"
tags: ["oc/ch31", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 31"]]})
```

> [!tabs]
> [[31 Source Notes|Source]] [[31 Simple Notes|Simple]] [[31 Trainers|Trainers]] [[31 Derivations|Derivs]] [[31 Flashcards|Flashcards]] [[31 Practice Questions|Questions]] [[31 Exam Paper|Paper]] [[31 Definitions|Defs]] **Eqns** [[30 Equations|◀ 30]] [[32 Equations|32 ▶]]

# 31 · Batteries and Power Systems · Equations

> [!lede]
> Chapter 31: Batteries and Power Systems

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Terminal voltage
$$V = E - Ir$$
where $E$ open-circuit EMF, $I$ load current, $r$ internal resistance.
Use to find voltage under load.

### Capacity and run time
$$t \approx \frac{C_{Ah}}{I}$$
where $C_{Ah}$ capacity (A·h), $I$ current (A).
Use for a rough run-time estimate (less at high currents).

### Stored energy
$$W = V\times C_{Ah}$$
where $W$ in W·h.
Use to compare batteries.
