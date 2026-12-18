---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 79
page: "simple"
field: "statics"
tags: ["oc/ch79", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 79"]]})
```

> [!tabs]
> [[79 Source Notes|Source]] **Simple** [[79 Trainers|Trainers]] [[79 Derivations|Derivs]] [[79 Flashcards|Flashcards]] [[79 Practice Questions|Questions]] [[79 Exam Paper|Paper]] [[79 Definitions|Defs]] [[79 Equations|Eqns]] [[78 Simple Notes|◀ 78]] [[80 Simple Notes|80 ▶]]

# 79 · Introduction to Statics (simple)

> [!lede]
> Notes for chapter 79 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 79, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 79, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 79})
```

> [!oneline] In one sentence
> Statics is the study of bodies that are not accelerating, so every force and every moment on them must balance; a free-body diagram, consistent units and careful significant figures are the tools for every problem.

## The big ideas
- **Equilibrium**: ΣF = 0 and ΣM = 0. Statics problems are about finding the forces that make this true.
- **Newton's laws**: a body stays at rest unless a net force acts (1st); F = ma (2nd); action and reaction are equal and opposite (3rd).
- **Rigid bodies**: we assume bodies don't deform, so only where forces act and in which direction matters.
- **Units**: SI uses newtons, metres and kilograms (1 N = 1 kg·m/s²). US customary uses pounds, feet and slugs (1 kip = 1000 lb).
- **Weight**: W = mg with g = 9.81 m/s² (32.2 ft/s²).
- **Problem solving**: sketch, draw the free-body diagram, choose axes, write the equations, solve, then check the answer makes sense.

## Common mistakes
- Mixing mass (kg) and weight (N).
- Forgetting a force on the free-body diagram, usually a support reaction or the weight.
- Giving far more significant figures than the data justify.

## What statics is
**Statics** studies bodies that are not accelerating, either at rest or moving at constant velocity. In that case all the forces and moments acting on a body balance. This sounds limited, but almost every structure and machine part spends most of its life in static equilibrium, so statics is the foundation of structural, mechanical and civil engineering.

## Newton's laws in statics
Newton's first law says a body stays at rest or in uniform motion unless a resultant force acts on it, so for equilibrium the resultant force must be zero. Newton's third law says every action has an equal and opposite reaction: when a beam presses down on a support, the support presses up on the beam. Drawing these reaction forces correctly is the key skill of statics.

## Rigid bodies and particles
Statics simplifies reality. A **particle** is treated as a point, used when the body's size doesn't matter (for example, a ring where several cables meet). A **rigid body** has size and shape but does not deform; this lets us ignore small deflections when finding forces. Later subjects like mechanics of materials then use those forces to find deformations.

## Units and calculations
Engineers mostly use SI units: newtons for force, metres for length, newton-metres for moments. Some industries use US customary units (pounds, feet). Keeping units consistent and checking them in every calculation catches many errors. Remember that **mass** (kg) and **weight** (N) are different: weight = mass × g, with g ≈ 9.81 m/s².

## A problem-solving method
A reliable method for statics problems is:
1. read the problem and decide what you are asked for,
2. draw a clear **free-body diagram**,
3. choose axes and write the equilibrium equations,
4. solve them,
5. check that the answer is sensible in size, direction and units.
Following the same steps every time makes difficult problems manageable and makes mistakes easier to find.

> [!pagefoot]
> [[79 Source Notes|← Source notes]] [[79 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
