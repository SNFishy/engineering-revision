---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 35
page: "eqns"
field: "elec"
tags: ["oc/ch35", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 35"]]})
```

> [!tabs]
> [[35 Source Notes|Source]] [[35 Simple Notes|Simple]] [[35 Trainers|Trainers]] [[35 Derivations|Derivs]] [[35 Flashcards|Flashcards]] [[35 Practice Questions|Questions]] [[35 Exam Paper|Paper]] [[35 Definitions|Defs]] **Eqns** [[34 Equations|◀ 34]] [[36 Equations|36 ▶]]

# 35 · Inductors · Equations

> [!lede]
> Chapter 35: Inductors

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Inductor voltage
$$v = L\,\frac{di}{dt}$$
where $L$ inductance (H), $di/dt$ rate of change of current (A/s).
Use for the voltage across a coil.

### Inductance of a coil
$$L = \frac{N^2\mu A}{l}$$
where $N$ turns, $\mu$ permeability, $A$ area, $l$ length.
Use to see what sets inductance.

### Stored energy
$$W = \tfrac12 L I^2$$
where $W$ energy (J).
Use for energy in an inductor.

### Series and parallel inductors
$$L_{ser} = L_1 + L_2 \qquad \frac{1}{L_{par}} = \frac{1}{L_1} + \frac{1}{L_2}$$
where there is no mutual coupling.
Use to combine inductors.
