---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 36
page: "eqns"
field: "elec"
tags: ["oc/ch36", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 36"]]})
```

> [!tabs]
> [[36 Source Notes|Source]] [[36 Simple Notes|Simple]] [[36 Trainers|Trainers]] [[36 Derivations|Derivs]] [[36 Flashcards|Flashcards]] [[36 Practice Questions|Questions]] [[36 Exam Paper|Paper]] [[36 Definitions|Defs]] **Eqns** [[35 Equations|◀ 35]] [[37 Equations|37 ▶]]

# 36 · RC and L/R Time Constants · Equations

> [!lede]
> Chapter 36: RC and L/R Time Constants

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Time constants
$$\tau_{RC} = RC \qquad \tau_{RL} = \frac{L}{R}$$
where $\tau$ seconds.
Use to find how fast a transient happens.

### Universal time constant formula
$$x(t) = x_{start} + (x_{final} - x_{start})\left(1 - e^{-t/\tau}\right)$$
where $x$ any voltage or current.
Use for any first-order RC or RL transient.

### Solving for time
$$t = \tau\,\ln\frac{x_{final} - x_{start}}{x_{final} - x(t)}$$
where the logarithm is natural.
Use to find when a value is reached.
