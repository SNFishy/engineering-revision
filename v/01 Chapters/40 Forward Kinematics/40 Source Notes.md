---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 40
page: "source"
field: "robo"
title: "40 Forward Kinematics"
pdf_pages: [155, 188]
tags: ["oc/ch40", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 40"]]})
```

> [!tabs]
> **Source** [[40 Simple Notes|Simple]] [[40 Trainers|Trainers]] [[40 Derivations|Derivs]] [[40 Flashcards|Flashcards]] [[40 Practice Questions|Questions]] [[40 Exam Paper|Paper]] [[40 Definitions|Defs]] [[40 Equations|Eqns]] [[39 Source Notes|◀ 39]] [[41 Source Notes|41 ▶]]

# 40 · Forward Kinematics

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 40, "strip": true})
```

> [!hero] Chapter 40 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 155–188.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 40, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 40})
```

> [!toc]- Contents · 2 sections
> [[#4.1 Product of exponentials formula|4.1]] [[#4.2 The Universal Robot Description Format|4.2]]

## 4.1 Product of exponentials formula

> [!sec]- Read 4.1
> Lynch and Park build forward kinematics from screw axes. (PDF pp. 155–170)
> - **Forward kinematics (FK)** gives the end-effector pose $T(\theta)$ from joint values θ.
> - Steps (space form): choose the **home configuration** (all θ = 0) and find **M**, the end-effector pose at home. For each joint find its screw axis $\mathcal S_i = (\omega_i, v_i)$ in the space frame at home: for a revolute joint $\omega_i$ is the unit axis and $v_i = -\omega_i \times q_i$ (q any point on the axis); for a prismatic joint $\omega_i = 0$ and $v_i$ is the unit direction.
> - **Space-frame PoE**: $T(\theta) = e^{[\mathcal S_1]\theta_1}e^{[\mathcal S_2]\theta_2}\cdots e^{[\mathcal S_n]\theta_n}M$.
> - **Body-frame PoE**: $T(\theta) = M e^{[\mathcal B_1]\theta_1}\cdots e^{[\mathcal B_n]\theta_n}$, with $\mathcal B_i = [\mathrm{Ad}_{M^{-1}}]\mathcal S_i$ (axes expressed in the end-effector frame at home).
> - Compared with Denavit–Hartenberg: PoE needs no link frames and handles prismatic joints uniformly; D–H uses 4 parameters per link (a, α, d, θ).

## 4.2 The Universal Robot Description Format

> [!sec]- Read 4.2
> - **URDF** is an XML file format describing a robot's links (mass, inertia, visual and collision geometry) and joints (type, parent, child, origin, axis, limits). It is used by ROS and simulators. It describes tree structures only (no closed loops). (pp. 170–176)

> [!pagefoot]
> [[40 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
