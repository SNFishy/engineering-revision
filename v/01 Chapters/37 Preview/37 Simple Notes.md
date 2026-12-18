---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 37
page: "simple"
field: "robo"
tags: ["oc/ch37", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 37"]]})
```

> [!tabs]
> [[37 Source Notes|Source]] **Simple** [[37 Trainers|Trainers]] [[37 Derivations|Derivs]] [[37 Flashcards|Flashcards]] [[37 Practice Questions|Questions]] [[37 Exam Paper|Paper]] [[37 Definitions|Defs]] [[37 Equations|Eqns]] [[36 Simple Notes|◀ 36]] [[38 Simple Notes|38 ▶]]

# 37 · Preview (simple)

> [!lede]
> Notes for chapter 37 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 37, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 37, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 37})
```

> [!oneline] In one sentence
> A robot is links joined by joints, moved by actuators under control, and the course builds from geometry (kinematics) to forces (dynamics) to planning and control.

## Robot anatomy
- [[37 Definitions#Link|Links]] + [[37 Definitions#Joint|joints]] + actuators + sensors + controller.
- [[37 Definitions#Open chain|Open chain]]: one path base → tool. [[37 Definitions#Closed chain|Closed chain]]: loops (e.g. Stewart platform).

## Joints
- Revolute R (1 DOF rotation), prismatic P (1 DOF slide), cylindrical C (2), universal U (2), spherical S (3).

## Road map
- C-space → rigid motions → FK → Jacobians → IK → closed chains → dynamics → trajectories → planning → control → grasping → mobile robots.

> [!mistake] Common mistakes
> - Calling a universal joint 1 DOF (it is 2).
> - Thinking all robots are serial arms — parallel and mobile robots matter too.

> [!pagefoot]
> [[37 Source Notes|← Source notes]] [[37 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
