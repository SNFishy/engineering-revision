---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 2
page: "eqns"
field: "mech"
tags: ["oc/ch02", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 2"]]})
```

> [!tabs]
> [[02 Source Notes|Source]] [[02 Simple Notes|Simple]] [[02 Trainers|Trainers]] [[02 Derivations|Derivs]] [[02 Flashcards|Flashcards]] [[02 Practice Questions|Questions]] [[02 Exam Paper|Paper]] [[02 Definitions|Defs]] **Eqns** [[01 Equations|◀ 1]] [[03 Equations|3 ▶]]

# 2 · Engine Fuel and Fuel Metering Systems · Equations

> [!lede]
> Chapter 2: Engine Fuel and Fuel Metering Systems

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Fuel/air ratio
$$\text{F/A} = \frac{\dot m_{fuel}}{\dot m_{air}}$$
where flows by weight.
Use to describe mixture strength.

### Venturi pressure drop (Bernoulli)
$$p_1 - p_2 = \tfrac12\rho\,(v_2^2 - v_1^2)$$
where $v_2$ throat velocity.
Use for the suction that meters fuel.
