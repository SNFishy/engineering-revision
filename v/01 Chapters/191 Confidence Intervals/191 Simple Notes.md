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

> [!pagefoot]
> [[191 Source Notes|← Source notes]] [[191 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
