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

> [!pagefoot]
> [[187 Source Notes|← Source notes]] [[187 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
