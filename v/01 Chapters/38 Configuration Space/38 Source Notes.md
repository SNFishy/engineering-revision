---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 38
page: "source"
field: "robo"
title: "38 Configuration Space"
pdf_pages: [31, 76]
tags: ["oc/ch38", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 38"]]})
```

> [!tabs]
> **Source** [[38 Simple Notes|Simple]] [[38 Trainers|Trainers]] [[38 Derivations|Derivs]] [[38 Flashcards|Flashcards]] [[38 Practice Questions|Questions]] [[38 Exam Paper|Paper]] [[38 Definitions|Defs]] [[38 Equations|Eqns]] [[37 Source Notes|◀ 37]] [[39 Source Notes|39 ▶]]

# 38 · Configuration Space

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 38, "strip": true})
```

> [!hero] Chapter 38 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 31–76.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 38, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 38})
```

> [!toc]- Contents · 5 sections
> [[#2.1 Degrees of freedom of a rigid body|2.1]] [[#2.2 Degrees of freedom of a robot|2.2]] [[#2.3 Configuration space: topology and representation|2.3]] [[#2.4 Configuration and velocity constraints|2.4]] [[#2.5 Task space and workspace|2.5]]

## 2.1 Degrees of freedom of a rigid body

> [!sec]- Read 2.1
> Lynch and Park define a robot's configuration and how many numbers describe it. (PDF pp. 31–35)
> - The **configuration** of a robot is a complete specification of the position of every point; the **configuration space (C-space)** is the set of all configurations. The number of real numbers needed is the **degrees of freedom (dof)**.
> - A rigid body in the plane has 3 dof (x, y, θ); in space it has 6 dof (3 position + 3 orientation). In general dof = (sum of freedoms of points) − (number of independent constraints).

## 2.2 Degrees of freedom of a robot

> [!sec]- Read 2.2
> - **Grübler's formula**: $\text{dof} = m(N - 1 - J) + \sum_{i=1}^{J} f_i$, with m = 3 (planar) or 6 (spatial), N links including ground, J joints, $f_i$ freedoms of joint i. (pp. 35–43)
> - It assumes constraints are independent; special geometry can make the true dof larger.
> - Examples: planar four-bar (N = 4, J = 4 revolutes) has 1 dof; a 6R open-chain arm has 6 dof; a Stewart platform (6 UPS legs) has 6 dof.

## 2.3 Configuration space: topology and representation

> [!sec]- Read 2.3
> - C-spaces of the same dimension can have different **topology**: a line ℝ, a circle S¹, a torus T² = S¹ × S¹, a sphere S². A 2R planar arm's C-space is a torus. (pp. 43–48)
> - **Explicit** representations use the minimum number of coordinates (e.g. angles) but can have singularities; **implicit** representations embed the space in a higher-dimensional one with constraints (e.g. a 3×3 rotation matrix with 6 constraints).

## 2.4 Configuration and velocity constraints

> [!sec]- Read 2.4
> - Loop-closure equations for closed chains are **holonomic constraints**: they restrict configuration and reduce the dimension of C-space. (pp. 48–52)
> - **Pfaffian** velocity constraints $A(\theta)\dot\theta = 0$ that cannot be integrated into configuration constraints are **nonholonomic**: they reduce the possible velocities but not the reachable configurations (e.g. a rolling coin or car cannot slide sideways but can reach any position and heading).

## 2.5 Task space and workspace

> [!sec]- Read 2.5
> - **Task space**: the space where the task is naturally expressed (e.g. end-effector position and orientation). **Workspace**: the set of end-effector configurations the robot can reach. (pp. 52–56)

> [!pagefoot]
> [[38 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
