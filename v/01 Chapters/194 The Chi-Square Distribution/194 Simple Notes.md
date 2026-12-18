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

## The chi-square distribution
The **chi-square (χ²)** distribution arises when you add up squared standard normal variables. It's always positive and skewed right, with its shape depending on the **degrees of freedom**. It's used for tests about categorical data and about variances.

## Goodness-of-fit test
The **goodness-of-fit test** checks whether observed counts match an expected distribution. For each category, compare the **observed** count O with the **expected** count E: χ² = Σ (O − E)²/E. Large values mean the data don't fit. The degrees of freedom are the number of categories minus 1 (minus any parameters estimated from the data).

*Worked example.* A die is rolled 60 times, giving counts 8, 12, 9, 11, 6, 14. Each expected count is 10. χ² = (4 + 4 + 1 + 1 + 16 + 16)/10 = 4.2 with 5 degrees of freedom. The critical value at α = 0.05 is 11.07, so there's no evidence the die is unfair.

## Test of independence
A **test of independence** checks whether two categorical variables are related, using a **contingency table**. The expected count for each cell is (row total × column total)/grand total. The χ² statistic is calculated the same way, with (rows − 1) × (columns − 1) degrees of freedom. For example, you can test whether defect type depends on which shift produced the part.

## Test of a single variance
The chi-square distribution also tests whether a population's variance equals a specified value: χ² = (n − 1)s²/σ₀², with n − 1 degrees of freedom. This matters in engineering because consistency (low variance) is often as important as the average.

## Conditions
Chi-square tests need expected counts that are large enough, typically at least 5 in each cell. Small expected counts may require combining categories or using exact tests. The data must be counts (frequencies), not percentages or measurements.

## Interpreting results
A significant result tells you that the data don't fit the expected pattern or that variables are related, but not why. Looking at which cells contribute most to χ² shows where the differences are.

> [!pagefoot]
> [[194 Source Notes|← Source notes]] [[194 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
