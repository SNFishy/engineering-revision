---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 1
page: "eqns"
field: "mech"
tags: ["oc/ch01", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 1"]]})
```

> [!tabs]
> [[01 Source Notes|Source]] [[01 Simple Notes|Simple]] [[01 Trainers|Trainers]] [[01 Derivations|Derivs]] [[01 Flashcards|Flashcards]] [[01 Practice Questions|Questions]] [[01 Exam Paper|Paper]] [[01 Definitions|Defs]] **Eqns** [[02 Equations|2 ▶]]

# 1 · Aircraft Engines · Equations

> [!lede]
> Chapter 1: Aircraft Engines

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### PLANK formula
$$\text{ihp} = \frac{P\,L\,A\,N\,K}{33\,000}$$
where $P$ IMEP (psi), $L$ stroke (ft), $A$ piston area (in²), $N$ power strokes per minute per cylinder (rpm/2), $K$ cylinders.
Use to find indicated horsepower.

### Compression ratio
$$CR = \frac{V_{swept} + V_{clearance}}{V_{clearance}}$$
where volumes in any unit.
Use for engine geometry.

### Mechanical efficiency
$$\eta_m = \frac{\text{bhp}}{\text{ihp}}$$
where both in hp.
Use to find friction losses.

### Gas turbine thrust
$$F = \frac{W_a}{g}\,(V_2 - V_1)$$
where $W_a$ air weight flow, $V_1$ inlet, $V_2$ exhaust velocity.
Use for basic jet thrust.
