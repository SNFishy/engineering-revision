---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 48
page: "simple"
field: "robo"
tags: ["oc/ch48", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 48"]]})
```

> [!tabs]
> [[48 Source Notes|Source]] **Simple** [[48 Trainers|Trainers]] [[48 Derivations|Derivs]] [[48 Flashcards|Flashcards]] [[48 Practice Questions|Questions]] [[48 Exam Paper|Paper]] [[48 Definitions|Defs]] [[48 Equations|Eqns]] [[47 Simple Notes|◀ 47]] [[49 Simple Notes|49 ▶]]

# 48 · Grasping and Manipulation (simple)

> [!lede]
> Notes for chapter 48 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 48, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 48, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 48})
```

> [!oneline] In one sentence
> Contacts allow rolling, sliding or separating; Coulomb friction limits forces to a cone, and a grasp is secure if it has form closure (geometry alone) or force closure (with friction).

## Contact kinematics (12.1)
- Normal relative velocity ≥ 0. Modes: rolling R, sliding S, breaking B.
- [[48 Definitions#Form closure|Form closure]]: planar ≥ 4, spatial ≥ 7 frictionless contacts.

## Friction (12.2)
- [[48 Definitions#Coulomb friction|Coulomb]]: $|f_t| \le \mu f_n$. [[48 Definitions#Friction cone|Friction cone]] half-angle $\tan^{-1}\mu$.
- [[48 Definitions#Force closure|Force closure]]: resist any wrench. Planar two-finger: line joining contacts inside both cones.

## Manipulation (12.3)
- Pushing, pivoting, throwing; [[48 Definitions#Quasistatic|quasistatic]] analysis; peg-in-hole jamming.

## Manipulation through contact
Manipulation is about moving objects by touching them: grasping, pushing, sliding, rolling and placing. Unlike moving the arm alone, the robot cannot control the object directly; it can only push on it through **contacts**. Understanding what forces and motions contacts allow is the basis of grasp design.

## Contact kinematics
When two bodies touch, the contact can **roll**, **slide** or **break**. A contact only pushes; it cannot pull (unless there is suction or adhesion), so contacts give **unilateral** constraints. Analysing which motions of an object are allowed by a set of contacts tells us whether the object is held firmly.

## Friction and the friction cone
The **Coulomb friction** model says that a contact can resist a sideways (tangential) force up to μ times the normal force before sliding. All the forces a contact can apply without slipping form a **friction cone** around the contact normal. A higher friction coefficient gives a wider cone. Many robot fingers use rubber pads to increase μ.

## Form closure and force closure
A grasp has **form closure** if the contacts alone, without relying on friction, geometrically prevent the object from moving in any direction. In the plane this needs at least four frictionless contacts, and in 3D at least seven. A grasp has **force closure** if, using friction, the fingers can resist any external force and torque on the object by squeezing appropriately. With friction, two fingers can achieve force closure on a planar object if the line between the contacts lies inside both friction cones.

## Grasp planning
Choosing where to place fingers involves finding contact points that give force closure, are reachable by the hand, avoid collisions and are robust to small errors in the object's position. Real grasp planners often use a mix of geometric analysis, simulation and learning from examples.

## Beyond grasping
Not all manipulation uses firm grasps. **Pushing** an object across a table, **pivoting** it against a wall, or **throwing** and catching are all forms of non-prehensile manipulation. These rely on understanding how friction and gravity act, and can let simple robots do useful tasks without complex hands.

> [!mistake] Common mistakes
> - Treating force closure as needing no friction (that is form closure).
> - Using friction cone half-angle μ instead of tan⁻¹μ.

> [!pagefoot]
> [[48 Source Notes|← Source notes]] [[48 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
