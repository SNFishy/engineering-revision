---
cssclasses: ["oc-page", "oc-refcards", "oc-site", "oc-book"]
chapter: 44
page: "eqns"
field: "robo"
tags: ["oc/ch44", "oc/eqns"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 44"]]})
```

> [!tabs]
> [[44 Source Notes|Source]] [[44 Simple Notes|Simple]] [[44 Trainers|Trainers]] [[44 Derivations|Derivs]] [[44 Flashcards|Flashcards]] [[44 Practice Questions|Questions]] [[44 Exam Paper|Paper]] [[44 Definitions|Defs]] **Eqns** [[43 Equations|◀ 43]] [[45 Equations|45 ▶]]

# 44 · Dynamics of Open Chains · Equations

> [!lede]
> Chapter 44: Dynamics of Open Chains

> [!about]- How this page works
> All chapters together: [[All Equations]].

## Equations this chapter

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/reference", {"kind": "Equations", "chapter": true})
```

### Euler–Lagrange
$$\tau_i = \frac{d}{dt}\frac{\partial\mathcal L}{\partial\dot\theta_i} - \frac{\partial\mathcal L}{\partial\theta_i}$$
where $\mathcal L = K - P$.
Use to derive equations of motion.

### Robot dynamics
$$\tau = M(\theta)\ddot\theta + c(\theta,\dot\theta) + g(\theta)$$
where $M$ mass matrix.
Use for control and simulation.

### Euler's rotation equation
$$m = \mathcal I\dot\omega + \omega\times\mathcal I\omega$$
where body frame at CoM.
Use for single rigid bodies.

### Gearing
$$\tau_{out} = G\tau_m,\quad \omega_{out} = \omega_m/G,\quad I_{refl} = G^2I_{rotor}$$
where $G$ gear ratio.
Use for actuator sizing.
