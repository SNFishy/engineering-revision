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

> [!pagefoot]
> [[193 Source Notes|← Source notes]] [[193 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
