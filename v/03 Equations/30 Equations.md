---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 30
page: "eqns"
field: "elec"
tags: ["oc/ch30", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 30"]]})
```

> [!tabs]
> [[30 Source Notes|Source]] [[30 Simple Notes|Simple]] [[30 Trainers|Trainers]] [[30 Derivations|Derivs]] [[30 Flashcards|Flashcards]] [[30 Practice Questions|Questions]] [[30 Exam Paper|Paper]] [[30 Definitions|Defs]] **Eqns** [[29 Equations|◀ 29]] [[31 Equations|31 ▶]]

# 30 · DC Network Analysis · Equations

> [!lede]
> Chapter 30: DC Network Analysis

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Millman's theorem
$$V = \frac{\sum E_n/R_n}{\sum 1/R_n}$$
where each branch has source $E_n$ in series with $R_n$.
Use for parallel source branches.

### Thévenin and Norton
$$I_L = \frac{E_{Th}}{R_{Th}+R_L} \qquad E_{Th} = I_N R_N \qquad R_N = R_{Th}$$
where $R_L$ load resistance.
Use to find load current for any load quickly.

### Maximum power transfer
$$P_{max} = \frac{E_{Th}^2}{4R_{Th}} \quad\text{when } R_L = R_{Th}$$
where $P_{max}$ largest load power.
Use to size a load for maximum power.

### Delta to star
$$R_a = \frac{R_{ab}R_{ac}}{R_{ab}+R_{bc}+R_{ca}}$$
where $R_a$ is the star arm at terminal a.
Use to simplify bridge networks.
