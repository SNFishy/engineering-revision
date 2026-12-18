---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 49
page: "source"
field: "robo"
title: "49 Wheeled Mobile Robots"
pdf_pages: [535, 586]
tags: ["oc/ch49", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 49"]]})
```

> [!tabs]
> **Source** [[49 Simple Notes|Simple]] [[49 Trainers|Trainers]] [[49 Derivations|Derivs]] [[49 Flashcards|Flashcards]] [[49 Practice Questions|Questions]] [[49 Exam Paper|Paper]] [[49 Definitions|Defs]] [[49 Equations|Eqns]] [[48 Source Notes|◀ 48]] [[50 Source Notes|50 ▶]]

# 49 · Wheeled Mobile Robots

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 49, "strip": true})
```

> [!hero] Chapter 49 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 535–586.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 49, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 49})
```

> [!toc]- Contents · 5 sections
> [[#13.1 Types of wheeled mobile robots|13.1]] [[#13.2 Omnidirectional wheeled mobile robots|13.2]] [[#13.3 Nonholonomic wheeled mobile robots|13.3]] [[#13.4 Odometry|13.4]] [[#13.5 Mobile manipulation|13.5]]

## 13.1 Types of wheeled mobile robots

> [!sec]- Read 13.1
> Lynch and Park classify mobile bases by wheel type. (PDF pp. 535–537)
> - **Omnidirectional** robots (omniwheels or mecanum wheels) can move in any direction instantly: 3 dof of velocity in the plane, no nonholonomic constraint.
> - **Nonholonomic** robots (conventional wheels that cannot slip sideways): diff-drive, car-like; they cannot move sideways instantly but can reach any configuration.

## 13.2 Omnidirectional wheeled mobile robots

> [!sec]- Read 13.2
> - Each omniwheel/mecanum wheel's driving speed is a linear function of the chassis twist: $u = H(\phi)\mathcal V_b$. Three omniwheels or four mecanum wheels give full planar mobility. Mecanum rollers at 45°. (pp. 537–542)

## 13.3 Nonholonomic wheeled mobile robots

> [!sec]- Read 13.3
> - **Unicycle model**: $\dot x = v\cos\phi$, $\dot y = v\sin\phi$, $\dot\phi = \omega$. (pp. 542–568)
> - **Differential drive** with wheel radius r and half-track d (wheel separation 2d): $v = \frac{r}{2}(u_R + u_L)$, $\omega = \frac{r}{2d}(u_R - u_L)$.
> - **Car-like** (kinematic bicycle): steering angle limits turning radius; Reeds–Shepp and Dubins curves give shortest paths.
> - Controllability: although only 2 inputs, Lie brackets of motions generate sideways motion, so the robot is controllable (but cannot be stabilised to a point by smooth time-invariant feedback). Trajectory tracking and motion planning methods follow.

## 13.4 Odometry

> [!sec]- Read 13.4
> - Estimate the pose by integrating wheel encoder increments: $\Delta\phi = \frac{r}{2d}(\Delta\theta_R - \Delta\theta_L)$, $\Delta s = \frac{r}{2}(\Delta\theta_R + \Delta\theta_L)$. Errors (slip, wheel radius error) accumulate, so odometry is combined with other sensors. (pp. 568–570)

## 13.5 Mobile manipulation

> [!sec]- Read 13.5
> - A manipulator on a mobile base: the combined Jacobian includes base and arm velocities, giving redundancy for whole-body motion. (pp. 570–574)

> [!pagefoot]
> [[49 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
