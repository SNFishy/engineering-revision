---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 190
page: "simple"
field: "stats"
tags: ["oc/ch190", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 190"]]})
```

> [!tabs]
> [[190 Source Notes|Source]] **Simple** [[190 Trainers|Trainers]] [[190 Derivations|Derivs]] [[190 Flashcards|Flashcards]] [[190 Practice Questions|Questions]] [[190 Exam Paper|Paper]] [[190 Definitions|Defs]] [[190 Equations|Eqns]] [[189 Simple Notes|◀ 189]] [[191 Simple Notes|191 ▶]]

# 190 · The Central Limit Theorem (simple)

> [!lede]
> Notes for chapter 190 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 190, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 190, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 190})
```

> [!oneline] In one sentence
> The central limit theorem says the mean of a large enough sample is approximately normally distributed whatever the population's shape, with standard error σ/√n.

## The big ideas
- **Sampling distribution** of x̄ has mean μ and standard deviation σ/√n (the standard error).
- **n ≥ 30** is the usual rule of thumb for "large enough".
- **Sums** are also approximately normal: mean nμ, SD σ√n.
- **Bigger samples** give narrower sampling distributions.
- **Why it matters**: it justifies confidence intervals and hypothesis tests on means.

## Common mistakes
- Thinking the CLT makes the data themselves normal.
- Using σ instead of σ/√n for the spread of sample means.

## The central limit theorem
The **central limit theorem (CLT)** is one of the most important results in statistics. It says that if you take many random samples of size n from any population with mean μ and standard deviation σ, the distribution of the **sample means** will be approximately **normal**, with mean μ and standard deviation **σ/√n**, as long as n is reasonably large (often n ≥ 30 is enough). This is true even if the population itself is not normal.

## Standard error
The standard deviation of the sample mean, σ/√n, is called the **standard error**. It shows that averages are less variable than individual values, and that larger samples give more precise estimates. To halve the standard error, you need four times as many samples.

*Worked example.* Bolt strengths have μ = 800 MPa and σ = 40 MPa. For samples of 25 bolts, the mean strength has standard error 40/√25 = 8 MPa. The probability that a sample mean is below 784 MPa is P(Z < (784 − 800)/8) = P(Z < −2) ≈ 0.023.

## Sums
The CLT also applies to **sums** of many random variables: the sum of n values is approximately normal with mean nμ and standard deviation σ√n. This is useful for things like the total weight of a load of parts or the total length of components stacked together (tolerance stack-ups).

## Why it matters
The CLT is why the normal distribution appears so often in practice and why many statistical methods (confidence intervals, hypothesis tests for means) work even when data aren't perfectly normal. It also explains why **control charts** for process means use normal-based limits.

## Cautions
For very skewed populations or small samples, the approximation may be poor. Outliers and dependent observations (like consecutive measurements that drift together) can also break the assumptions. Checking data and using larger samples helps.

> [!pagefoot]
> [[190 Source Notes|← Source notes]] [[190 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
