---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 185
page: "simple"
field: "stats"
tags: ["oc/ch185", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 185"]]})
```

> [!tabs]
> [[185 Source Notes|Source]] **Simple** [[185 Trainers|Trainers]] [[185 Derivations|Derivs]] [[185 Flashcards|Flashcards]] [[185 Practice Questions|Questions]] [[185 Exam Paper|Paper]] [[185 Definitions|Defs]] [[185 Equations|Eqns]] [[184 Simple Notes|◀ 184]] [[186 Simple Notes|186 ▶]]

# 185 · Descriptive Statistics (simple)

> [!lede]
> Notes for chapter 185 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 185, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 185, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 185})
```

> [!oneline] In one sentence
> Descriptive statistics summarise data with measures of centre (mean, median, mode), spread (range, IQR, standard deviation) and shape, shown in histograms, box plots and stem plots.

## The big ideas
- **Mean** x̄ = Σx/n; **median** is the middle value; **mode** is the most common.
- **Skew**: in right-skewed data the mean is above the median.
- **Spread**: range, interquartile range (Q3 − Q1), standard deviation s.
- **Outliers**: below Q1 − 1.5·IQR or above Q3 + 1.5·IQR.
- **z-score** = (x − mean)/s: how many standard deviations from the mean.
- **Graphs**: histogram, box plot, dot plot, stem-and-leaf.

## Common mistakes
- Using the mean for strongly skewed data.
- Dividing by n instead of n − 1 for a sample standard deviation.

## Describing data
**Descriptive statistics** summarise data with numbers and graphs. The aim is to understand the **centre**, **spread** and **shape** of the data.

## Measures of centre
- The **mean** (average) is the sum of values divided by the number of values. It uses all the data but is affected by extreme values (outliers).
- The **median** is the middle value when the data are in order. It is resistant to outliers.
- The **mode** is the most frequent value.
For skewed data, the median is often a better summary than the mean; for example, a few very high incomes pull the mean up.

## Measures of spread
- The **range** is maximum minus minimum; simple but sensitive to outliers.
- The **interquartile range (IQR)** is Q3 − Q1, the spread of the middle 50%; resistant to outliers.
- The **variance** is the average squared deviation from the mean; for a sample, s² = Σ(x − x̄)²/(n − 1).
- The **standard deviation** s is the square root of the variance, in the same units as the data.

*Worked example.* For the data 4, 6, 8, 10, 12: mean = 8; deviations −4, −2, 0, 2, 4; squared sum = 40; s² = 40/4 = 10; s ≈ 3.16.

## Graphs
- **Histograms** show the shape of continuous data.
- **Box plots** show the median, quartiles and outliers, good for comparing groups.
- **Stem-and-leaf plots** show the shape while keeping the actual values.
- **Bar charts** and **pie charts** display categorical data.

## Shape and outliers
Distributions can be **symmetric**, **skewed right** (long tail to high values, mean > median) or **skewed left** (mean < median). **Outliers** are values far from the rest, often identified as more than 1.5 × IQR beyond the quartiles. They should be investigated, since they could be errors or important real events.

## Position
**Percentiles** and **z-scores** describe where a value sits. A z-score, z = (x − x̄)/s, gives the number of standard deviations from the mean, letting you compare values from different datasets.

> [!pagefoot]
> [[185 Source Notes|← Source notes]] [[185 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
