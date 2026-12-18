---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 192
page: "simple"
field: "stats"
tags: ["oc/ch192", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 192"]]})
```

> [!tabs]
> [[192 Source Notes|Source]] **Simple** [[192 Trainers|Trainers]] [[192 Derivations|Derivs]] [[192 Flashcards|Flashcards]] [[192 Practice Questions|Questions]] [[192 Exam Paper|Paper]] [[192 Definitions|Defs]] [[192 Equations|Eqns]] [[191 Simple Notes|◀ 191]] [[193 Simple Notes|193 ▶]]

# 192 · Hypothesis Testing with One Sample (simple)

> [!lede]
> Notes for chapter 192 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 192, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 192, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 192})
```

> [!oneline] In one sentence
> A hypothesis test checks a claim about a population by assuming the null hypothesis and asking how unusual the sample is, rejecting H₀ if the p-value is below the significance level α.

## The big ideas
- **H₀** (no effect, equality) vs **Hₐ** (the claim being tested: <, > or ≠).
- **Test statistic**: z or t = (x̄ − μ₀)/(SE).
- **p-value**: probability of results at least this extreme if H₀ is true.
- **Decision**: reject H₀ if p < α (often 0.05).
- **Errors**: Type I (reject a true H₀, probability α), Type II (fail to reject a false H₀, probability β). **Power** = 1 − β.
- **One- vs two-tailed** tests.

## Common mistakes
- Saying "accept H₀" instead of "fail to reject H₀".
- Treating the p-value as the probability H₀ is true.

## What a hypothesis test is
A **hypothesis test** uses sample data to decide between two statements about a population. The **null hypothesis H₀** usually states "no effect" or "no difference" (for example, the mean is 50). The **alternative hypothesis H₁** states what we suspect (the mean is not 50, or greater than 50). We assume H₀ is true and ask how surprising our data would be.

## The p-value
The **p-value** is the probability of getting results at least as extreme as those observed, if H₀ is true. A small p-value means the data would be unlikely under H₀, providing evidence against it. We compare it with a **significance level α** (often 0.05): if p < α, **reject H₀**; otherwise, **fail to reject H₀** (which isn't the same as proving H₀ true).

## Test statistics
For a mean with unknown σ, the test statistic is t = (x̄ − μ₀)/(s/√n), compared with the t distribution with n − 1 degrees of freedom. For a proportion, z = (p̂ − p₀)/√(p₀(1 − p₀)/n).

*Worked example.* A supplier claims mean tensile strength is 500 MPa. A sample of 16 has x̄ = 490 MPa and s = 20 MPa. t = (490 − 500)/(20/4) = −2.0. With 15 degrees of freedom, a two-tailed p-value is about 0.064, so at α = 0.05 we fail to reject the claim, though the result is close.

## One-tailed and two-tailed tests
A **two-tailed** test checks for a difference in either direction (μ ≠ μ₀). A **one-tailed** test checks for a difference in one direction (μ > μ₀ or μ < μ₀). The choice must be made before seeing the data, based on the question.

## Errors
- **Type I error**: rejecting H₀ when it's actually true (a false alarm). Its probability is α.
- **Type II error**: failing to reject H₀ when it's actually false (missing a real effect). Its probability is β.
The **power** of a test (1 − β) is its ability to detect a real effect. Power increases with larger samples, larger effects and less variability.

## Practical versus statistical significance
With a very large sample, even a tiny, unimportant difference can be "statistically significant." Engineers must also judge whether a difference is large enough to matter in practice.

> [!pagefoot]
> [[192 Source Notes|← Source notes]] [[192 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
