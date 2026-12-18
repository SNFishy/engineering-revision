---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 188
page: "simple"
field: "stats"
tags: ["oc/ch188", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 188"]]})
```

> [!tabs]
> [[188 Source Notes|Source]] **Simple** [[188 Trainers|Trainers]] [[188 Derivations|Derivs]] [[188 Flashcards|Flashcards]] [[188 Practice Questions|Questions]] [[188 Exam Paper|Paper]] [[188 Definitions|Defs]] [[188 Equations|Eqns]] [[187 Simple Notes|◀ 187]] [[189 Simple Notes|189 ▶]]

# 188 · Continuous Random Variables (simple)

> [!lede]
> Notes for chapter 188 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 188, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 188, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 188})
```

> [!oneline] In one sentence
> A continuous random variable is described by a probability density function, where probabilities are areas under the curve, with the uniform and exponential distributions as key examples.

## The big ideas
- **P(X = exact value) = 0**; probabilities are areas between values.
- **Total area** under a pdf is 1.
- **Uniform** on [a, b]: f(x) = 1/(b − a); mean (a + b)/2.
- **Exponential**: time between Poisson events; f(x) = λe^(−λx), mean 1/λ; P(X > x) = e^(−λx).
- **Memoryless**: the exponential's future doesn't depend on time already waited.
- **Percentiles** from the cumulative distribution function.

## Common mistakes
- Giving a non-zero probability to an exact value.
- Mixing up rate λ and mean 1/λ.

## Continuous random variables
A **continuous** random variable can take any value in a range, like a length or a time. Probabilities are described by a **probability density function** f(x): the probability of a value falling between a and b is the **area under the curve** between them. The total area is 1. For a continuous variable, the probability of any single exact value is zero; only ranges have probabilities.

## The cumulative distribution
The **cumulative distribution function** F(x) = P(X ≤ x) gives the area to the left of x. It rises from 0 to 1. Probabilities between two values are differences of F: P(a < X < b) = F(b) − F(a).

## The uniform distribution
In a **uniform** distribution, every value in an interval [a, b] is equally likely. The density is 1/(b − a), the mean is (a + b)/2, and the standard deviation is (b − a)/√12. It models things like rounding errors or a random arrival time within a window.

*Worked example.* If a bus arrives at a uniformly random time between 0 and 20 minutes, the probability of waiting more than 15 minutes is (20 − 15)/20 = 0.25, and the mean wait is 10 minutes.

## The exponential distribution
The **exponential** distribution models the time between independent random events occurring at a constant rate λ: f(x) = λe^(−λx), with mean 1/λ. It is used in reliability for the time to failure of components with a constant failure rate. Its key property is that it is **memoryless**: the probability of lasting another hour doesn't depend on how long it has already lasted. That suits electronic components during their useful life but not parts that wear out.

*Worked example.* If a component's failure rate is 0.001 per hour, the probability it lasts at least 500 hours is e^(−0.5) ≈ 0.607.

## Reliability connection
The exponential distribution links to the Poisson: if failures occur as a Poisson process, the times between them are exponential. Reliability engineers use these models, along with others like the Weibull distribution, to predict maintenance needs and system reliability.

> [!pagefoot]
> [[188 Source Notes|← Source notes]] [[188 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
