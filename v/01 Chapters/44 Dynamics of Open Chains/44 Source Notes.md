---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 44
page: "source"
field: "robo"
title: "44 Dynamics of Open Chains"
pdf_pages: [289, 346]
tags: ["oc/ch44", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 44"]]})
```

> [!tabs]
> **Source** [[44 Simple Notes|Simple]] [[44 Trainers|Trainers]] [[44 Derivations|Derivs]] [[44 Flashcards|Flashcards]] [[44 Practice Questions|Questions]] [[44 Exam Paper|Paper]] [[44 Definitions|Defs]] [[44 Equations|Eqns]] [[43 Source Notes|◀ 43]] [[45 Source Notes|45 ▶]]

# 44 · Dynamics of Open Chains

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 44, "strip": true})
```

> [!hero] Chapter 44 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 289–346.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 44, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 44})
```

> [!toc]- Contents · 5 sections
> [[#8.1 Lagrangian formulation|8.1]] [[#8.2 Dynamics of a single rigid body|8.2]] [[#8.3 Newton–Euler inverse dynamics|8.3]] [[#8.4–8.6 Closed form, forward dynamics, task space|8.4–8.6 Closed form, forward dynamics,…]] [[#8.7–8.9 Constrained dynamics, URDF, actuation|8.7–8.9 Constrained dynamics, URDF, ac…]]

## 8.1 Lagrangian formulation

> [!sec]- Read 8.1
> Lynch and Park derive equations of motion from energy. (PDF pp. 289–301)
> - **Lagrangian** $\mathcal L = K - P$ (kinetic minus potential energy). Euler–Lagrange equations: $\tau_i = \dfrac{d}{dt}\dfrac{\partial\mathcal L}{\partial\dot\theta_i} - \dfrac{\partial\mathcal L}{\partial\theta_i}$.
> - The result has the standard form $\tau = M(\theta)\ddot\theta + c(\theta,\dot\theta) + g(\theta)$, with symmetric positive-definite **mass matrix** M, Coriolis/centripetal terms c (quadratic in velocities), and gravity g.
> - Single pendulum: $\tau = mL^2\ddot\theta + mgL\cos\theta$ (θ from horizontal) — or $mL^2\ddot\theta + mgL\sin\theta$ with θ from vertical.

## 8.2 Dynamics of a single rigid body

> [!sec]- Read 8.2
> - Newton–Euler for one body in its body frame: $m\dot v_b + [\omega_b]mv_b = f_b$ and $\mathcal I_b\dot\omega_b + [\omega_b]\mathcal I_b\omega_b = m_b$, combined as a spatial inertia matrix $\mathcal G_b$ and twist. (pp. 301–309)
> - Rotational inertia transforms with rotation and with the parallel-axis (Steiner) theorem $I_q = I_c + m(p^Tp\,I - pp^T)$.

## 8.3 Newton–Euler inverse dynamics

> [!sec]- Read 8.3
> - **Recursive Newton–Euler**: forward pass computes each link's twist and acceleration from base to tip; backward pass computes wrenches from tip to base and projects onto joint axes to get torques. O(n) efficient. (pp. 309–313)

## 8.4–8.6 Closed form, forward dynamics, task space

> [!sec]- Read 8.4–8.6 Closed form, forward dynamics,…
> - Closed form $\tau = M\ddot\theta + h$. **Forward dynamics** solves $\ddot\theta = M^{-1}(\tau - h)$ for simulation. In task space, $\Lambda = (JM^{-1}J^T)^{-1}$ is the operational-space mass matrix. (pp. 313–319)

## 8.7–8.9 Constrained dynamics, URDF, actuation

> [!sec]- Read 8.7–8.9 Constrained dynamics, URDF, ac…
> - Constraints add Lagrange-multiplier forces. URDF stores link masses and inertias. Motors: torque $\tau_m = k_t I$; gearing with ratio G multiplies torque by G and divides speed by G; reflected rotor inertia $G^2 I_{rotor}$ dominates at high ratios; friction (viscous, Coulomb) must be modelled. (pp. 319–336)

> [!pagefoot]
> [[44 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
