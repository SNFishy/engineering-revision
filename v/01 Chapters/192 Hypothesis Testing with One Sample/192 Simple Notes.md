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

> [!pagefoot]
> [[192 Source Notes|← Source notes]] [[192 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
