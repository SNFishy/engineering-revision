---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 191
page: "simple"
field: "stats"
tags: ["oc/ch191", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 191"]]})
```

> [!tabs]
> [[191 Source Notes|Source]] **Simple** [[191 Trainers|Trainers]] [[191 Derivations|Derivs]] [[191 Flashcards|Flashcards]] [[191 Practice Questions|Questions]] [[191 Exam Paper|Paper]] [[191 Definitions|Defs]] [[191 Equations|Eqns]] [[190 Simple Notes|◀ 190]] [[192 Simple Notes|192 ▶]]

# 191 · Confidence Intervals (simple)

> [!lede]
> Notes for chapter 191 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 191, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 191, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 191})
```

> [!oneline] In one sentence
> A confidence interval gives a range of plausible values for a population parameter, point estimate ± margin of error, using z or t critical values and widening as confidence rises.

## The big ideas
- **Mean, σ known**: x̄ ± z*·σ/√n. **σ unknown**: x̄ ± t*·s/√n with n − 1 degrees of freedom.
- **Proportion**: p̂ ± z*√(p̂(1 − p̂)/n).
- **Common z***: 1.645 (90%), 1.96 (95%), 2.576 (99%).
- **Higher confidence** or **smaller n** gives a wider interval.
- **Sample size**: n = (z*σ/E)² for margin E.
- **Interpretation**: 95% of intervals made this way contain the true parameter.

## Common mistakes
- Saying there's a 95% chance the parameter is in this particular interval.
- Using z instead of t for small samples with unknown σ.

## Estimating with confidence
A single sample statistic (a **point estimate**) like x̄ is unlikely to equal the true population value exactly. A **confidence interval** gives a range of plausible values: point estimate ± margin of error. A 95% confidence interval means that if we repeated the sampling many times, about 95% of the intervals constructed this way would contain the true value.

## Interval for a mean (σ known)
When the population standard deviation σ is known: x̄ ± z × σ/√n, with z = 1.96 for 95% confidence.

*Worked example.* A sample of 36 resistors has mean 101.2 Ω, with known σ = 3 Ω. The 95% interval is 101.2 ± 1.96 × 3/6 = 101.2 ± 0.98, so 100.22 to 102.18 Ω.

## Interval for a mean (σ unknown)
Usually σ isn't known and is estimated by the sample standard deviation s. Then the **Student's t distribution** is used: x̄ ± t × s/√n, with n − 1 **degrees of freedom**. The t distribution is wider than the normal for small samples, giving wider intervals to account for the extra uncertainty, and approaches the normal as n grows.

## Interval for a proportion
For a proportion, such as the fraction of defective items: p̂ ± z √(p̂(1 − p̂)/n), where p̂ is the sample proportion. This needs enough successes and failures in the sample (typically at least 5 to 10 of each).

## What affects width
A confidence interval is narrower (more precise) when:
- the sample size n is **larger**,
- the data have **less variability**,
- the confidence level is **lower** (90% is narrower than 99%).
There is a trade-off between confidence and precision.

## Choosing sample size
You can calculate the sample size needed for a desired margin of error E: n = (zσ/E)². For example, to estimate a mean within ±0.5 Ω with σ = 3 Ω at 95% confidence, n = (1.96 × 3/0.5)² ≈ 139.

## Interpreting correctly
A common mistake is to say "there is a 95% probability that the true mean is in this interval." Strictly, the true mean is fixed; the 95% refers to the method's long-run success rate.

> [!pagefoot]
> [[191 Source Notes|← Source notes]] [[191 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
