---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 48
page: "source"
field: "robo"
title: "48 Grasping and Manipulation"
pdf_pages: [483, 534]
tags: ["oc/ch48", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 48"]]})
```

> [!tabs]
> **Source** [[48 Simple Notes|Simple]] [[48 Trainers|Trainers]] [[48 Derivations|Derivs]] [[48 Flashcards|Flashcards]] [[48 Practice Questions|Questions]] [[48 Exam Paper|Paper]] [[48 Definitions|Defs]] [[48 Equations|Eqns]] [[47 Source Notes|◀ 47]] [[49 Source Notes|49 ▶]]

# 48 · Grasping and Manipulation

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 48, "strip": true})
```

> [!hero] Chapter 48 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 483–534.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 48, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 48})
```

> [!toc]- Contents · 3 sections
> [[#12.1 Contact kinematics|12.1]] [[#12.2 Contact forces and friction|12.2]] [[#12.3 Manipulation|12.3]]

## 12.1 Contact kinematics

> [!sec]- Read 12.1
> Lynch and Park model how bodies touch and move relative to each other. (PDF pp. 483–506)
> - A contact is described by its point and **contact normal**. For two bodies, the normal component of relative velocity must be ≥ 0 (no penetration): **rolling**, **sliding** or **breaking** contact.
> - **Form closure**: the object is immobilised purely by the geometry of the contacts (no friction). In the plane, at least 4 frictionless point contacts are needed; in 3D, at least 7.
> - Graphical methods for planar bodies: each contact constrains possible centres of rotation; contact modes can be labelled S (sliding), R (rolling), B (breaking).

## 12.2 Contact forces and friction

> [!sec]- Read 12.2
> - **Coulomb friction**: tangential force $|f_t| \le \mu f_n$; sliding when equality holds. The **friction cone** has half-angle $\tan^{-1}\mu$. (pp. 506–516)
> - A frictionless contact can only push along the normal; a frictional point contact can apply any force in its friction cone.
> - **Force closure**: contact forces (within friction cones) can resist any external wrench. In the plane, 2 frictional contacts can achieve force closure if the line between them lies inside both friction cones. Form closure implies force closure.
> - Duality between contact wrenches and possible twists links forces and motions.

## 12.3 Manipulation

> [!sec]- Read 12.3
> - Beyond grasping: **pushing**, **carrying**, **pivoting**, **throwing**, **rolling**. Analysis uses contact modes and friction to predict object motion; quasistatic assumption (inertial forces negligible). Examples: transporting a part by pushing, assembly insertions (peg-in-hole jamming and wedging). (pp. 516–523)

> [!pagefoot]
> [[48 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
