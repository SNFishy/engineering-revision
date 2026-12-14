---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 47
page: "eqns"
field: "robo"
tags: ["oc/ch47", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 47"]]})
```

> [!tabs]
> [[47 Source Notes|Source]] [[47 Simple Notes|Simple]] [[47 Trainers|Trainers]] [[47 Derivations|Derivs]] [[47 Flashcards|Flashcards]] [[47 Practice Questions|Questions]] [[47 Exam Paper|Paper]] [[47 Definitions|Defs]] **Eqns** [[46 Equations|◀ 46]] [[48 Equations|48 ▶]]

# 47 · Robot Control · Equations

> [!lede]
> Chapter 47: Robot Control

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Second-order error dynamics
$$\ddot\theta_e + K_d\dot\theta_e + K_p\theta_e = 0,\quad \omega_n = \sqrt{K_p},\quad \zeta = \frac{K_d}{2\sqrt{K_p}}$$
where unit inertia.
Use to choose gains.

### Overshoot and settling
$$M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}},\quad t_s \approx \frac{4}{\zeta\omega_n}$$
where underdamped.
Use to meet specs.

### PID
$$\tau = K_p\theta_e + K_i\int\theta_e\,dt + K_d\dot\theta_e$$
where joint error.
Use for joint control.

### Computed torque
$$\tau = \hat M(\theta)\left(\ddot\theta_d + K_p\theta_e + K_d\dot\theta_e\right) + \hat h(\theta,\dot\theta)$$
where model estimates.
Use for high-performance tracking.

### Impedance
$$M\ddot x + B\dot x + Kx = f_{ext}$$
where virtual parameters.
Use for safe contact.
