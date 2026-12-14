---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 32
page: "eqns"
field: "elec"
tags: ["oc/ch32", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 32"]]})
```

> [!tabs]
> [[32 Source Notes|Source]] [[32 Simple Notes|Simple]] [[32 Trainers|Trainers]] [[32 Derivations|Derivs]] [[32 Flashcards|Flashcards]] [[32 Practice Questions|Questions]] [[32 Exam Paper|Paper]] [[32 Definitions|Defs]] **Eqns** [[31 Equations|◀ 31]] [[33 Equations|33 ▶]]

# 32 · Physics of Conductors and Insulators · Equations

> [!lede]
> Chapter 32: Physics of Conductors and Insulators

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Resistance from resistivity
$$R = \frac{\rho L}{A}$$
where $\rho$ resistivity (Ω·m), $L$ length (m), $A$ area (m²).
Use to find wire resistance; 1 mm² = 10⁻⁶ m².

### Temperature coefficient
$$R_T = R_{ref}\left[1 + \alpha\,(T - T_{ref})\right]$$
where $\alpha$ per °C.
Use to correct resistance for temperature.

### Breakdown voltage
$$V_{bd} = E_{bd}\times d$$
where $E_{bd}$ dielectric strength (kV/mm), $d$ thickness (mm).
Use to estimate insulation limits.
