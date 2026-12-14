---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 45
page: "eqns"
field: "robo"
tags: ["oc/ch45", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 45"]]})
```

> [!tabs]
> [[45 Source Notes|Source]] [[45 Simple Notes|Simple]] [[45 Trainers|Trainers]] [[45 Derivations|Derivs]] [[45 Flashcards|Flashcards]] [[45 Practice Questions|Questions]] [[45 Exam Paper|Paper]] [[45 Definitions|Defs]] **Eqns** [[44 Equations|◀ 44]] [[46 Equations|46 ▶]]

# 45 · Trajectory Generation · Equations

> [!lede]
> Chapter 45: Trajectory Generation

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Cubic time scaling
$$s(t) = 3\left(\frac{t}{T}\right)^2 - 2\left(\frac{t}{T}\right)^3,\quad \dot s_{max} = \frac{3}{2T},\quad \ddot s_{max} = \frac{6}{T^2}$$
where rest to rest.
Use for simple point-to-point moves.

### Quintic time scaling
$$s(t) = 10\tau^3 - 15\tau^4 + 6\tau^5,\quad \tau = t/T$$
where zero end velocity and acceleration.
Use for smooth moves.

### Trapezoidal profile
$$T = \frac{a + v^2}{va}$$
where s from 0 to 1, requires $v^2/a \le 1$.
Use for industrial motion.
