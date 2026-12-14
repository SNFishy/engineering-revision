---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 26
page: "eqns"
field: "elec"
tags: ["oc/ch26", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 26"]]})
```

> [!tabs]
> [[26 Source Notes|Source]] [[26 Simple Notes|Simple]] [[26 Trainers|Trainers]] [[26 Derivations|Derivs]] [[26 Flashcards|Flashcards]] [[26 Practice Questions|Questions]] [[26 Exam Paper|Paper]] [[26 Definitions|Defs]] **Eqns** [[25 Equations|◀ 25]] [[27 Equations|27 ▶]]

# 26 · Divider Circuits and Kirchhoff's Laws · Equations

> [!lede]
> Chapter 26: Divider Circuits and Kirchhoff's Laws

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Voltage divider
$$E_n = E_T\,\frac{R_n}{R_T}$$
where $E_n$ voltage across $R_n$, $R_T$ total series resistance.
Use for unloaded series resistor chains.

### Current divider
$$I_n = I_T\,\frac{R_T}{R_n} \qquad I_1 = I_T\,\frac{R_2}{R_1+R_2}$$
where $R_T$ total parallel resistance.
Use to split a known total current between parallel branches.

### Kirchhoff's laws
$$\sum_{\text{loop}} E = 0 \qquad \sum_{\text{node}} I = 0$$
where signs follow a chosen direction.
Use to write equations for any circuit.
