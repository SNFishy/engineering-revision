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

> [!pagefoot]
> [[188 Source Notes|← Source notes]] [[188 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
