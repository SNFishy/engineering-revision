---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 194
page: "simple"
field: "stats"
tags: ["oc/ch194", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 194"]]})
```

> [!tabs]
> [[194 Source Notes|Source]] **Simple** [[194 Trainers|Trainers]] [[194 Derivations|Derivs]] [[194 Flashcards|Flashcards]] [[194 Practice Questions|Questions]] [[194 Exam Paper|Paper]] [[194 Definitions|Defs]] [[194 Equations|Eqns]] [[193 Simple Notes|◀ 193]] [[195 Simple Notes|195 ▶]]

# 194 · The Chi-Square Distribution (simple)

> [!lede]
> Notes for chapter 194 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 194, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 194, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 194})
```

> [!oneline] In one sentence
> Chi-square tests compare observed counts with expected counts, to test goodness of fit to a distribution, independence of two categorical variables, or a single variance.

## The big ideas
- **Statistic**: χ² = Σ(O − E)²/E.
- **Goodness of fit**: df = categories − 1.
- **Independence** (contingency table): E = row total × column total / grand total; df = (r − 1)(c − 1).
- **Test of a single variance**: χ² = (n − 1)s²/σ₀².
- **Conditions**: expected counts at least 5 in each cell.
- **Always right-tailed** for goodness of fit and independence.

## Common mistakes
- Using percentages instead of counts.
- Wrong degrees of freedom for a contingency table.

> [!pagefoot]
> [[194 Source Notes|← Source notes]] [[194 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
