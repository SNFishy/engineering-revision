---
cssclasses: ["oc-wide", "oc-tool", "oc-explore", "oc-site"]
tags: ["oc/explore"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] **[[Explore|Explore]]** [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Explore", "Explore"], [null, "Robot Arm Lab"]]})
```

> [!subnav]
> [[Explore|Overview]] [[Engine Lab|Engines]] [[Flight Lab|Flight]] [[Beam Lab|Beams]] [[Circuit Lab|Circuits]] **Robot arm** [[Control Lab|Control]] [[Gear and Spring Lab|Gears]] [[Chapter Mind Maps|Mind Maps]]

# Robot Arm Lab

> [!lede]
> A planar 2R arm: drag the target, see both IK solutions, the Jacobian and singularities. Change the numbers and watch the engineering.

> [!about]- How this page works
> Drag the sliders; every number on the page updates at once. Taught in chapters [[40 Simple Notes|40]], [[41 Simple Notes|41]], [[42 Simple Notes|42]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/englab", {"mode": "arm"})
```

> [!pagefoot]
> [[Explore|← Back to Explore]] [[00 Home|⌂ Home]] [[00 Home|⌂ Home]]
