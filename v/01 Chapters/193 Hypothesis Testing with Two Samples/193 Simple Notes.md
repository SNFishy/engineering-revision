---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 193
page: "simple"
field: "stats"
tags: ["oc/ch193", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 193"]]})
```

> [!tabs]
> [[193 Source Notes|Source]] **Simple** [[193 Trainers|Trainers]] [[193 Derivations|Derivs]] [[193 Flashcards|Flashcards]] [[193 Practice Questions|Questions]] [[193 Exam Paper|Paper]] [[193 Definitions|Defs]] [[193 Equations|Eqns]] [[192 Simple Notes|◀ 192]] [[194 Simple Notes|194 ▶]]

# 193 · Hypothesis Testing with Two Samples (simple)

> [!lede]
> Notes for chapter 193 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 193, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 193, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 193})
```

> [!oneline] In one sentence
> Two-sample tests compare two groups, using independent-samples t-tests, paired t-tests for before/after data, and two-proportion z-tests.

## The big ideas
- **Independent samples**: t = (x̄₁ − x̄₂)/√(s₁²/n₁ + s₂²/n₂).
- **Paired samples**: take differences, then do a one-sample t-test on them.
- **Two proportions**: pooled p̂ for the standard error under H₀.
- **Choosing**: same units measured twice → paired; separate groups → independent.
- **Pairing** removes variation between units, giving more power.

## Common mistakes
- Using an independent test on paired data.
- Forgetting to pool proportions under H₀.

## Comparing two groups
Engineers often need to compare two things: two suppliers, two machine settings, before and after a design change. Two-sample tests determine whether an observed difference is likely to be real or just due to random variation.

## Independent samples
When the two samples are unrelated (such as parts from two different machines), compare their means with a **two-sample t-test**. The test statistic is t = (x̄₁ − x̄₂)/√(s₁²/n₁ + s₂²/n₂). The degrees of freedom are calculated by a formula (Welch's method) or approximated by the smaller of n₁ − 1 and n₂ − 1. If the two populations can be assumed to have equal variances, a **pooled** variance can be used instead.

## Paired samples
When measurements come in natural pairs (the same parts measured by two gauges, or the same machines before and after a change), use a **paired t-test**. Calculate the difference for each pair, then perform a one-sample t-test on the differences. Pairing removes variation between subjects, making the test more sensitive.

*Worked example.* Five engines are tested before and after a modification, giving efficiency differences of 1.2, 0.8, 1.5, 0.9 and 1.1 percentage points. Mean difference d̄ = 1.1, s_d ≈ 0.27, so t = 1.1/(0.27/√5) ≈ 9.1 with 4 degrees of freedom, a very significant improvement.

## Comparing proportions
To compare two proportions (such as defect rates from two processes), use a **two-proportion z-test** with the pooled proportion under H₀.

## Assumptions
These tests assume random, independent sampling and approximately normal data (or large enough samples for the CLT). Paired tests need the differences to be roughly normal. Checking plots of the data before testing is good practice.

## Designing comparisons
Good comparisons control other variables, randomise the order of testing, and use enough samples to detect differences that matter. Pairing or blocking similar units together increases sensitivity, which is central to **design of experiments**.

> [!pagefoot]
> [[193 Source Notes|← Source notes]] [[193 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
