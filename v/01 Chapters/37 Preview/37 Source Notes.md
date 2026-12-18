---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 37
page: "source"
field: "robo"
title: "37 Preview"
pdf_pages: [21, 30]
tags: ["oc/ch37", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 37"]]})
```

> [!tabs]
> **Source** [[37 Simple Notes|Simple]] [[37 Trainers|Trainers]] [[37 Derivations|Derivs]] [[37 Flashcards|Flashcards]] [[37 Practice Questions|Questions]] [[37 Exam Paper|Paper]] [[37 Definitions|Defs]] [[37 Equations|Eqns]] [[36 Source Notes|◀ 36]] [[38 Source Notes|38 ▶]]

# 37 · Preview

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 37, "strip": true})
```

> [!hero] Chapter 37 · Source Notes
> Notes on K. M. Lynch and F. C. Park, *Modern Robotics: Mechanics, Planning, and Control* (preprint). © Cambridge University Press; preprint for personal use. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 21–30.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 37, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 37})
```

> [!toc]- Contents · 1 sections
> [[#Preview of the book|Preview of the book]]

## Preview of the book

> [!sec]- Read Preview of the book
> Lynch and Park introduce what robotics studies and how the book is organised. (PDF pp. 21–30)
> - A robot is a mechanism of **links** connected by **joints**, driven by **actuators**, sensed by **sensors**, and commanded by a **controller**. Open chains (serial arms) have one path from base to end-effector; closed chains (parallel robots) have loops.
> - Common joints: **revolute (R)** — rotation about an axis, 1 DOF; **prismatic (P)** — sliding along an axis, 1 DOF; also helical, cylindrical (2 DOF), universal (2 DOF) and spherical (3 DOF).
> - Topics that follow: configuration space and degrees of freedom; rigid-body motions using matrix exponentials and screw theory; forward, velocity and inverse kinematics; closed chains; dynamics; trajectory generation; motion planning; control; grasping and manipulation; wheeled mobile robots.
> - The book's modern approach uses **screws, twists and wrenches** and the product-of-exponentials formula rather than Denavit–Hartenberg parameters as the main tool.

> [!pagefoot]
> [[37 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
