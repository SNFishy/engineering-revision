---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 7
page: "eqns"
field: "mech"
tags: ["oc/ch07", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] [[07 Simple Notes|Simple]] [[07 Trainers|Trainers]] [[07 Derivations|Derivs]] [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] **Eqns** [[06 Equations|◀ 6]] [[08 Equations|8 ▶]]

# 7 · Propellers · Equations

> [!lede]
> Chapter 7: Propellers

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Geometric pitch
$$\text{GP} = 2\pi r\tan\beta$$
where $r$ blade station radius, $\beta$ blade angle.
Use to relate blade angle and pitch at a station.

### Propeller efficiency
$$\eta_p = \frac{\text{thp}}{\text{shp}} = \frac{T\,V}{P_{shaft}}$$
where $T$ thrust, $V$ airspeed.
Use to compare useful power with shaft power.

### Tip speed
$$v_{tip} = \sqrt{(\pi D N/60)^2 + V^2}$$
where $D$ diameter (m), $N$ rpm, $V$ airspeed.
Use to check tip Mach number.
