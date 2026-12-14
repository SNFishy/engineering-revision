---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 33
page: "eqns"
field: "elec"
tags: ["oc/ch33", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 33"]]})
```

> [!tabs]
> [[33 Source Notes|Source]] [[33 Simple Notes|Simple]] [[33 Trainers|Trainers]] [[33 Derivations|Derivs]] [[33 Flashcards|Flashcards]] [[33 Practice Questions|Questions]] [[33 Exam Paper|Paper]] [[33 Definitions|Defs]] **Eqns** [[32 Equations|◀ 32]] [[34 Equations|34 ▶]]

# 33 · Capacitors · Equations

> [!lede]
> Chapter 33: Capacitors

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Capacitance
$$C = \frac{Q}{V}$$
where $Q$ charge (C), $V$ voltage (V).
Use to relate charge and voltage.

### Capacitor current
$$i = C\,\frac{dv}{dt}$$
where $dv/dt$ rate of change of voltage (V/s).
Use for current with a changing voltage.

### Parallel-plate capacitance
$$C = \frac{\varepsilon_0\varepsilon_r A}{d}$$
where $A$ plate area (m²), $d$ gap (m).
Use to see what sets capacitance.

### Stored energy
$$W = \tfrac12 CV^2$$
where $W$ energy (J).
Use for energy in a charged capacitor.

### Series and parallel
$$C_{par} = C_1 + C_2 \qquad \frac{1}{C_{ser}} = \frac{1}{C_1} + \frac{1}{C_2}$$
where combinations reverse the resistor rules.
Use to combine capacitors.
