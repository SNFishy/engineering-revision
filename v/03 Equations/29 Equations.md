---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 29
page: "eqns"
field: "elec"
tags: ["oc/ch29", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 29"]]})
```

> [!tabs]
> [[29 Source Notes|Source]] [[29 Simple Notes|Simple]] [[29 Trainers|Trainers]] [[29 Derivations|Derivs]] [[29 Flashcards|Flashcards]] [[29 Practice Questions|Questions]] [[29 Exam Paper|Paper]] [[29 Definitions|Defs]] **Eqns** [[28 Equations|◀ 28]] [[30 Equations|30 ▶]]

# 29 · Electrical Instrumentation Signals · Equations

> [!lede]
> Chapter 29: Electrical Instrumentation Signals

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### 4–20 mA scaling
$$\% = \frac{I - 4}{16}\times100 \qquad I = 4 + 16\,\frac{\%}{100}$$
where $I$ loop current (mA).
Use to convert between loop current and percentage of range.

### Strain gauge
$$\frac{\Delta R}{R} = GF\cdot\varepsilon$$
where $GF$ gauge factor (≈ 2), $\varepsilon$ strain.
Use to find resistance change from strain.

### pH electrode
$$E \approx 59\text{ mV}\times(7 - \text{pH}) \text{ at } 25^\circ\text{C}$$
where $E$ electrode voltage.
Use to estimate probe output.
