---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 49
page: "eqns"
field: "robo"
tags: ["oc/ch49", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 49"]]})
```

> [!tabs]
> [[49 Source Notes|Source]] [[49 Simple Notes|Simple]] [[49 Trainers|Trainers]] [[49 Derivations|Derivs]] [[49 Flashcards|Flashcards]] [[49 Practice Questions|Questions]] [[49 Exam Paper|Paper]] [[49 Definitions|Defs]] **Eqns** [[48 Equations|◀ 48]] [[50 Equations|50 ▶]]

# 49 · Wheeled Mobile Robots · Equations

> [!lede]
> Chapter 49: Wheeled Mobile Robots

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Unicycle
$$\dot x = v\cos\phi,\quad \dot y = v\sin\phi,\quad \dot\phi = \omega$$
where $v$ forward speed.
Use for nonholonomic robots.

### Differential drive
$$v = \frac{r}{2}(u_R + u_L),\quad \omega = \frac{r}{2d}(u_R - u_L)$$
where $u$ wheel angular speeds, $2d$ wheel separation.
Use for diff-drive bases.

### Odometry increment
$$\Delta s = \frac r2(\Delta\theta_R + \Delta\theta_L),\quad \Delta\phi = \frac{r}{2d}(\Delta\theta_R - \Delta\theta_L)$$
where encoder increments.
Use for dead reckoning.
