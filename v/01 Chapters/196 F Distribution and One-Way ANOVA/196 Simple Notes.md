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

## The F distribution
The **F distribution** is the ratio of two independent variance estimates (each a chi-square divided by its degrees of freedom). It's always positive and skewed right, defined by two degrees of freedom: one for the numerator and one for the denominator. It's used to compare variances and in analysis of variance.

## Comparing two variances
To test whether two populations have equal variances, compute F = s₁²/s₂² (often with the larger variance on top) and compare it with the F distribution. This matters for checking consistency, for example whether a new process is less variable than the old one, and for checking assumptions of other tests.

## Analysis of variance (ANOVA)
**One-way ANOVA** tests whether the means of **three or more** groups are all equal, for example, the mean strength of material from four suppliers. Doing many two-sample t-tests instead would increase the chance of a false alarm, so ANOVA tests them all at once.

## How ANOVA works
ANOVA splits the total variation in the data into two parts:
- **Between-group** variation: how far the group means are from the overall mean.
- **Within-group** variation: how much individual values vary within each group.
The test statistic F = (between-group mean square)/(within-group mean square). If the group means are really equal, both estimate the same variance and F is close to 1. A large F suggests the group means differ.

*Worked example.* Three machines produce parts measured in samples of five. If the between-group mean square is 24 and the within-group mean square is 4, F = 6.0 with (2, 12) degrees of freedom. The critical value at α = 0.05 is about 3.89, so at least one machine's mean differs.

## After ANOVA
A significant ANOVA says that not all means are equal, but not which ones differ. **Post-hoc tests** (such as Tukey's) compare pairs of groups while controlling the overall error rate.

## Assumptions
ANOVA assumes independent random samples, approximately normal data within each group, and roughly equal variances. It's fairly robust to mild violations, especially with equal group sizes.

## Engineering use
ANOVA is the foundation of **design of experiments (DOE)**, where engineers vary several factors systematically to find which matter most, used to optimise processes and products efficiently.

> [!pagefoot]
> [[196 Source Notes|← Source notes]] [[196 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
