---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 43
page: "simple"
field: "robo"
tags: ["oc/ch43", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 43"]]})
```

> [!tabs]
> [[43 Source Notes|Source]] **Simple** [[43 Trainers|Trainers]] [[43 Derivations|Derivs]] [[43 Flashcards|Flashcards]] [[43 Practice Questions|Questions]] [[43 Exam Paper|Paper]] [[43 Definitions|Defs]] [[43 Equations|Eqns]] [[42 Simple Notes|◀ 42]] [[44 Simple Notes|44 ▶]]

# 43 · Kinematics of Closed Chains (simple)

> [!lede]
> Notes for chapter 43 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 43, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 43, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 43})
```

> [!oneline] In one sentence
> Closed-chain (parallel) robots satisfy loop-closure constraints; their IK is easy (e.g. leg lengths of a Stewart platform) but FK is hard, and they have extra singularity types.

## Kinematics (7.1)
- [[43 Definitions#Loop-closure equation|Loop closure]] links actuated and [[43 Definitions#Passive joint|passive]] joints.
- [[43 Definitions#Stewart platform|Stewart]] IK: $l_i = \|p + Rb_i - a_i\|$. FK: up to 40 solutions.

## Differential kinematics (7.2)
- Differentiate loop equations; statics $\mathcal F = J^{-T}\tau$.

## Singularities (7.3)
- [[43 Definitions#Actuator singularity|Actuator]], C-space, end-effector singularities.
- Parallel: stiff, accurate, fast; small workspace.

> [!mistake] Common mistakes
> - Assuming FK of a parallel robot is as easy as for a serial arm.
> - Ignoring passive joints when counting dof.

> [!pagefoot]
> [[43 Source Notes|← Source notes]] [[43 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
