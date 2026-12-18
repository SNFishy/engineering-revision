---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 19
page: "cards"
field: "civil"
tags: ["oc/ch19", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] [[19 Simple Notes|Simple]] [[19 Trainers|Trainers]] [[19 Derivations|Derivs]] **Flashcards** [[19 Practice Questions|Questions]] [[19 Exam Paper|Paper]] [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Flashcards|◀ 18]] [[20 Flashcards|20 ▶]]

# 19 · Structural Design and Optimisation · Flashcards

> [!lede]
> 36 flashcards for chapter 19. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Set-up
#flashcards/oc/ch19/set-up
Three parts of an optimisation problem?::Design variables, objective function, constraints.
Typical objective in structural optimisation?::Minimum weight (or cost).
Typical constraints?::Stress, displacement, buckling, frequency, and size limits.
Feasible design?::One that satisfies all constraints.
Active constraint?::A constraint satisfied as an equality (g = 0) at the optimum.
Linear vs nonlinear programming?::LP has linear objective and constraints; NLP has at least one nonlinear function.
Why is section selection a discrete problem?::Sections come from a catalogue of fixed sizes.

## NLP
#flashcards/oc/ch19/nlp
Kuhn–Tucker stationarity condition?::∇f + Σλⱼ∇gⱼ = 0.
Kuhn–Tucker sign condition?::λⱼ ≥ 0.
Complementary slackness?::λⱼgⱼ = 0 (multiplier zero if constraint inactive).
Steepest descent direction?::−∇f.
Penalty function method?::Add a large cost for constraint violation, then minimise without constraints.
What is sensitivity analysis?::Computing gradients of responses (stress, displacement) with respect to design variables.

## Genetic algorithm
#flashcards/oc/ch19/genetic-algorithm
Main GA operators?::Selection, crossover, mutation.
What is a chromosome in a GA?::A coded string representing one design.
Advantage of GAs?::Handle discrete variables and need no gradients.
Disadvantage of GAs?::Many analyses; no guarantee of global optimum.
How are constraints handled in GAs?::Penalty terms reduce fitness of infeasible designs.

## Structural optimisation types
#flashcards/oc/ch19/structural-optimisation-types
Sizing optimisation?::Change cross-section sizes with fixed geometry and topology.
Shape optimisation?::Change node positions or boundary shape.
Topology optimisation?::Decide where material should exist in the design space.
Fully stressed design update?::A_new = A_old × (σ/σ_allow).

## Definitions
#flashcards/oc/ch19/definitions
Define: Design variable::A quantity the designer may change, such as a member area.
Define: Objective function::The quantity to minimise or maximise, such as weight.
Define: Constraint::A condition the design must satisfy, written g(x) ≤ 0.
Define: Feasible design::A design meeting all constraints.
Define: Active constraint::A constraint at its limit at the optimum.
Define: Kuhn–Tucker conditions::Necessary conditions for a constrained optimum using Lagrange multipliers.
Define: Genetic algorithm::A search method imitating natural selection with crossover and mutation.
Define: Sizing optimisation::Optimisation of cross-sectional dimensions.
Define: Shape optimisation::Optimisation of geometry or boundary shape.
Define: Topology optimisation::Optimisation of material layout and connectivity.

## Equations
#flashcards/oc/ch19/equations
Write the equation: Standard optimisation problem::$$\min f(\mathbf{x}) \text{ s.t. } g_j(\mathbf{x}) \le 0,\; \mathbf{x}_L \le \mathbf{x} \le \mathbf{x}_U$$
Write the equation: Kuhn–Tucker conditions::$$\nabla f + \sum_j \lambda_j\nabla g_j = 0,\quad \lambda_j \ge 0,\quad \lambda_j g_j = 0$$
Write the equation: Fully stressed design::$$A^{(k+1)} = A^{(k)}\frac{\sigma^{(k)}}{\sigma_{allow}}$$
Write the equation: Truss weight::$$W = \rho\sum A_i L_i$$

> [!pagefoot]
> [[19 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
