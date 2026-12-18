---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 187
page: "simple"
field: "stats"
tags: ["oc/ch187", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 187"]]})
```

> [!tabs]
> [[187 Source Notes|Source]] **Simple** [[187 Trainers|Trainers]] [[187 Derivations|Derivs]] [[187 Flashcards|Flashcards]] [[187 Practice Questions|Questions]] [[187 Exam Paper|Paper]] [[187 Definitions|Defs]] [[187 Equations|Eqns]] [[186 Simple Notes|◀ 186]] [[188 Simple Notes|188 ▶]]

# 187 · Discrete Random Variables (simple)

> [!lede]
> Notes for chapter 187 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 187, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 187, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 187})
```

> [!oneline] In one sentence
> A discrete random variable takes countable values with a probability distribution, and the binomial, geometric, hypergeometric and Poisson models cover common engineering counting situations.

## The big ideas
- **Expected value** μ = Σx·P(x); **standard deviation** σ = √(Σ(x − μ)²P(x)).
- **Binomial**: n fixed trials, two outcomes, constant p, independent. Mean np, variance np(1 − p).
- **Geometric**: number of trials to the first success. Mean 1/p.
- **Hypergeometric**: sampling without replacement from a finite batch.
- **Poisson**: count of events in an interval, mean λ = variance. P(x) = λˣe^(−λ)/x!.

## Common mistakes
- Using binomial when sampling without replacement from a small batch.
- Forgetting Poisson's mean equals its variance.

## Random variables
A **random variable** assigns a number to each outcome of a random process. A **discrete** random variable takes countable values (0, 1, 2...), like the number of defects in a batch. Its **probability distribution** lists each value and its probability; the probabilities add to 1.

## Expected value and spread
The **expected value** (mean) is the long-run average: μ = E(X) = Σ x P(x). The **variance** is σ² = Σ (x − μ)² P(x), and the standard deviation σ is its square root. Expected value is used in decision-making, such as comparing the expected cost of different maintenance strategies.

## The binomial distribution
The **binomial** distribution applies when there are a fixed number n of independent trials, each with two outcomes (success or failure) and the same probability p of success. The probability of exactly x successes is P(X = x) = C(n, x) pˣ (1 − p)ⁿ⁻ˣ. Its mean is np and variance np(1 − p).

*Worked example.* If 5% of parts are defective and you inspect 10, the probability of no defectives is 0.95¹⁰ ≈ 0.599, and the probability of exactly one is 10 × 0.05 × 0.95⁹ ≈ 0.315. The expected number of defectives is 0.5.

## The geometric distribution
The **geometric** distribution gives the number of trials until the first success: P(X = x) = (1 − p)ˣ⁻¹ p, with mean 1/p. For example, how many tests until the first failure.

## The hypergeometric distribution
When sampling **without replacement** from a small population (like drawing parts from a small batch), the trials aren't independent, and the **hypergeometric** distribution applies. For large populations, it's close to the binomial.

## The Poisson distribution
The **Poisson** distribution describes the number of events occurring in a fixed interval of time or space when events happen independently at a constant average rate λ: P(X = x) = e^(−λ) λˣ / x!. Its mean and variance are both λ. It models defects per square metre, calls per hour or failures per year. It also approximates the binomial when n is large and p is small.

> [!pagefoot]
> [[187 Source Notes|← Source notes]] [[187 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
