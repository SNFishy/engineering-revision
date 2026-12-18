---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 19
page: "simple"
field: "civil"
tags: ["oc/ch19", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] **Simple** [[19 Trainers|Trainers]] [[19 Derivations|Derivs]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Simple Notes|◀ 18]] [[20 Simple Notes|20 ▶]]

# 19 · Structural Design and Optimisation (simple)

> [!lede]
> Notes for chapter 19 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 19, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 19, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 19})
```

> [!oneline] In one sentence
> Optimum design minimises an objective (usually weight) by changing design variables while satisfying stress, deflection and buckling constraints, using gradient methods or genetic algorithms.

## Problem set-up (8.1–8.2)
- [[19 Definitions#Design variable|Design variables]] x, [[19 Definitions#Objective function|objective]] f(x), [[19 Definitions#Constraint|constraints]] g(x) ≤ 0.
- [[19 Definitions#Feasible design|Feasible]] = all constraints met; [[19 Definitions#Active constraint|active]] = g = 0 at optimum.

## NLP (8.3)
- [[19 Definitions#Kuhn–Tucker conditions|Kuhn–Tucker]]: ∇f + Σλ∇g = 0, λ ≥ 0, λg = 0.
- Steepest descent, Newton, penalty functions, SQP.

## Genetic algorithms (8.4)
- Population → fitness → selection → crossover → mutation. Good for discrete catalogues, no gradients.

## Types of structural optimisation (8.7)
- [[19 Definitions#Sizing optimisation|Sizing]] (sections), [[19 Definitions#Shape optimisation|shape]] (geometry), [[19 Definitions#Topology optimisation|topology]] (where material goes).
- Fully stressed design: resize $A_{new} = A_{old}\,\sigma/\sigma_{allow}$.

## What design means
Analysis tells you the forces for a given structure; design decides what the structure should be. A good design is safe, serviceable (does not deflect, vibrate or crack too much), durable, economical, buildable and fit for its purpose. These goals compete: a deeper beam deflects less but costs more headroom; a lighter section saves steel but may need more labour for stiffeners.

## Choosing a structural system
Early decisions have the biggest effect. Engineers choose the **load path** (how loads travel from where they are applied down to the foundations), the materials, the grid of columns and the way the structure resists sideways loads (braced frames, moment frames, shear walls or cores). A clear, direct load path is usually the most efficient. Long spans favour trusses, arches, cables or deep beams; heavy loads over short spans favour solid sections.

## Sizing members
Members are first sized with rules of thumb, for example a steel floor beam depth of about span/20, then checked properly against strength and serviceability. Design is iterative: changing a member's size changes its stiffness, which changes how load is shared in an indeterminate structure, so the analysis is run again until the sizes settle.

## Optimisation
**Structural optimisation** treats design as a mathematical problem: minimise an objective (usually weight or cost) subject to **constraints** (stresses, deflections and buckling within limits). The variables can be member sizes (**sizing optimisation**), the positions of joints (**shape optimisation**), or the arrangement of material itself (**topology optimisation**), which removes material from where it is not needed and often produces organic, tree-like shapes. Optimisation is powerful, but the result still has to be checked for practicality: a design with fifty different section sizes may be lighter but more expensive to build than one with five.

## Safety and redundancy
Good designs avoid **progressive collapse**, where the failure of one member brings down a large part of the structure. Ties, alternative load paths and robust connections give a structure the ability to bridge over local damage. Designers also think about how a structure will be built, because temporary stages during construction are often more critical than the finished state.

> [!mistake] Common mistakes
> - Confusing objective and constraint (weight is the objective; stress is a constraint).
> - Assuming GA results are the global optimum — they are good, not guaranteed.

> [!pagefoot]
> [[19 Source Notes|← Source notes]] [[19 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
