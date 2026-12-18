---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 196
page: "simple"
field: "stats"
tags: ["oc/ch196", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 196"]]})
```

> [!tabs]
> [[196 Source Notes|Source]] **Simple** [[196 Trainers|Trainers]] [[196 Derivations|Derivs]] [[196 Flashcards|Flashcards]] [[196 Practice Questions|Questions]] [[196 Exam Paper|Paper]] [[196 Definitions|Defs]] [[196 Equations|Eqns]] [[195 Simple Notes|◀ 195]]

# 196 · F Distribution and One-Way ANOVA (simple)

> [!lede]
> Notes for chapter 196 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 196, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 196, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 196})
```

> [!oneline] In one sentence
> The F distribution compares variances, and one-way ANOVA uses it to test whether three or more group means are equal by comparing variation between groups with variation within groups.

## The big ideas
- **F = MS_between / MS_within**; large F suggests the means differ.
- **H₀**: all group means equal; **Hₐ**: at least one differs.
- **Degrees of freedom**: k − 1 between groups, N − k within.
- **Assumptions**: independent samples, roughly normal groups, equal variances.
- **Why not many t-tests?** They inflate the Type I error rate.
- **F-test for two variances**: F = s₁²/s₂².

## Common mistakes
- Concluding which mean differs from ANOVA alone (needs a post-hoc test).
- Running many pairwise t-tests instead.

> [!pagefoot]
> [[196 Source Notes|← Source notes]] [[196 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
