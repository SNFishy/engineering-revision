---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 28
page: "eqns"
field: "elec"
tags: ["oc/ch28", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 28"]]})
```

> [!tabs]
> [[28 Source Notes|Source]] [[28 Simple Notes|Simple]] [[28 Trainers|Trainers]] [[28 Derivations|Derivs]] [[28 Flashcards|Flashcards]] [[28 Practice Questions|Questions]] [[28 Exam Paper|Paper]] [[28 Definitions|Defs]] **Eqns** [[27 Equations|◀ 27]] [[29 Equations|29 ▶]]

# 28 · DC Metering Circuits · Equations

> [!lede]
> Chapter 28: DC Metering Circuits

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Voltmeter multiplier
$$R_{mult} = \frac{E_{FS}}{I_{FSD}} - R_{coil}$$
where $E_{FS}$ full-scale voltage, $I_{FSD}$ movement full-scale current, $R_{coil}$ coil resistance.
Use to design a voltmeter range.

### Ammeter shunt
$$R_{shunt} = \frac{I_{FSD}R_{coil}}{I_{FS} - I_{FSD}}$$
where $I_{FS}$ desired full-scale current.
Use to design an ammeter range.

### Wheatstone bridge balance
$$\frac{R_1}{R_2} = \frac{R_3}{R_x} \;\Rightarrow\; R_x = \frac{R_2R_3}{R_1}$$
where the null detector reads zero.
Use to find an unknown resistance precisely.
