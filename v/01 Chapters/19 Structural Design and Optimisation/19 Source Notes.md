---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 19
page: "source"
field: "civil"
title: "19 Structural Design and Optimisation"
pdf_pages: [547, 620]
tags: ["oc/ch19", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> **Source** [[19 Simple Notes|Simple]] [[19 Trainers|Trainers]] [[19 Derivations|Derivs]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Source Notes|◀ 18]] [[20 Source Notes|20 ▶]]

# 19 · Structural Design and Optimisation

> [!lede]
> Detailed notes on this chapter of the book, in my own words, with page references.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 19, "strip": true})
```

> [!hero] Chapter 19 · Source Notes
> Notes on S. D. Rajan, *Intermediate Structural Analysis and Design*. © S. D. Rajan. Notes here are written in my own words with page references; the book's text is not copied. PDF pages 547–620.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 19, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 19})
```

> [!toc]- Contents · 6 sections
> [[#8.1–8.2 Background and types of mathematical programming problems|8.1–8.2 Background and types of mathem…]] [[#8.3 Nonlinear programming|8.3]] [[#8.4 Genetic algorithm|8.4]] [[#8.5–8.6 Design examples and linking analysis with design|8.5–8.6 Design examples and linking an…]] [[#8.7 Structural optimisation|8.7]] [[#8.8 Design examples|8.8]]

## 8.1–8.2 Background and types of mathematical programming problems

> [!sec]- Read 8.1–8.2 Background and types of mathem…
> Rajan frames design as optimisation. (PDF pp. 547–565)
> - An optimisation problem has **design variables** x (e.g. member sizes), an **objective function** f(x) (e.g. weight or cost) to minimise, and **constraints** g(x) ≤ 0 (stress, displacement, buckling, size limits).
> - Types: linear programming (linear objective and constraints), nonlinear programming (NLP), integer/discrete programming (sections chosen from a catalogue), unconstrained vs constrained, single vs multi-objective.
> - A **feasible** design satisfies all constraints; an **active** constraint is satisfied as an equality at the optimum.

## 8.3 Nonlinear programming

> [!sec]- Read 8.3
> - **Kuhn–Tucker conditions** at a constrained minimum: $\nabla f + \sum \lambda_j \nabla g_j = 0$, $\lambda_j \ge 0$, $\lambda_j g_j = 0$ (Lagrange multipliers are zero for inactive constraints). (pp. 565–585)
> - **Numerical techniques**: steepest descent (move along −∇f), conjugate gradient, Newton's method, penalty functions (add a cost for violating constraints), sequential linear/quadratic programming.

## 8.4 Genetic algorithm

> [!sec]- Read 8.4
> - A **genetic algorithm (GA)** represents designs as strings (chromosomes), evaluates fitness, and evolves a population through **selection**, **crossover** and **mutation**. It handles discrete variables and does not need gradients, but needs many analyses. (pp. 585–600)
> - Constraints are usually included through penalty terms in the fitness.

## 8.5–8.6 Design examples and linking analysis with design

> [!sec]- Read 8.5–8.6 Design examples and linking an…
> - Each optimisation iteration calls a structural analysis (often FEM) to evaluate constraints; sensitivity (gradients of responses) guides gradient methods. (pp. 600–605)

## 8.7 Structural optimisation

> [!sec]- Read 8.7
> - **Sizing**: change cross-section properties with fixed geometry. **Shape**: change node positions or boundary shape. **Topology**: decide where material exists (which members/holes). **Combination**: several at once. (pp. 605–612)
> - Fully stressed design: resize each member so it reaches its allowable stress under some load case — a simple heuristic for statically determinate trusses.

## 8.8 Design examples

> [!sec]- Read 8.8
> - Broad classes of structural forms (trusses, frames, shells) and case studies using optimisation software show weight savings and practical constraints. (pp. 612–620)

> [!pagefoot]
> [[19 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
