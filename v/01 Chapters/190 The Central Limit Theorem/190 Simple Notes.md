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

> [!pagefoot]
> [[190 Source Notes|← Source notes]] [[190 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
