---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 49
page: "simple"
field: "robo"
tags: ["oc/ch49", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 49"]]})
```

> [!tabs]
> [[49 Source Notes|Source]] **Simple** [[49 Trainers|Trainers]] [[49 Derivations|Derivs]] [[49 Flashcards|Flashcards]] [[49 Practice Questions|Questions]] [[49 Exam Paper|Paper]] [[49 Definitions|Defs]] [[49 Equations|Eqns]] [[48 Simple Notes|◀ 48]] [[50 Simple Notes|50 ▶]]

# 49 · Wheeled Mobile Robots (simple)

> [!lede]
> Notes for chapter 49 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 49, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 49, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 49})
```

> [!oneline] In one sentence
> Omnidirectional bases can move any way at once, nonholonomic bases (diff-drive, car) cannot slide sideways but can still reach any pose, and odometry integrates wheel motion to estimate position.

## Types (13.1–13.2)
- [[49 Definitions#Omniwheel|Omni]]/[[49 Definitions#Mecanum wheel|mecanum]]: 3 velocity dof. $u = H(\phi)\mathcal V_b$.

## Nonholonomic (13.3)
- [[49 Definitions#Unicycle model|Unicycle]]: $\dot x = v\cos\phi$, $\dot y = v\sin\phi$, $\dot\phi = \omega$.
- [[49 Definitions#Differential drive|Diff-drive]]: $v = \frac r2(u_R+u_L)$, $\omega = \frac{r}{2d}(u_R-u_L)$.
- Car-like: min turning radius; Dubins/Reeds–Shepp paths.

## Odometry (13.4)
- [[49 Definitions#Odometry|Odometry]] integrates encoder increments; drift accumulates.

## Mobile manipulation (13.5)
- Base + arm Jacobian → redundancy.

> [!mistake] Common mistakes
> - Using wheel separation 2d where the formula needs d (or vice versa).
> - Believing nonholonomic robots cannot reach sideways positions.

> [!pagefoot]
> [[49 Source Notes|← Source notes]] [[49 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
