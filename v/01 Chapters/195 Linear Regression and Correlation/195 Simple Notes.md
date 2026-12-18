---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 195
page: "simple"
field: "stats"
tags: ["oc/ch195", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 195"]]})
```

> [!tabs]
> [[195 Source Notes|Source]] **Simple** [[195 Trainers|Trainers]] [[195 Derivations|Derivs]] [[195 Flashcards|Flashcards]] [[195 Practice Questions|Questions]] [[195 Exam Paper|Paper]] [[195 Definitions|Defs]] [[195 Equations|Eqns]] [[194 Simple Notes|◀ 194]] [[196 Simple Notes|196 ▶]]

# 195 · Linear Regression and Correlation (simple)

> [!lede]
> Notes for chapter 195 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 195, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 195, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 195})
```

> [!oneline] In one sentence
> Linear regression fits the least-squares line ŷ = a + bx through paired data, and the correlation coefficient r measures how strong and in which direction the linear relationship is.

## The big ideas
- **Correlation** r from −1 to +1; r² is the fraction of variation explained.
- **Least squares** minimises the sum of squared residuals.
- **Slope** b = r·(s_y/s_x); the line passes through (x̄, ȳ).
- **Residual** = observed − predicted; residual plots check the fit.
- **Extrapolation** beyond the data range is risky.
- **Correlation is not causation**.

## Common mistakes
- Extrapolating far outside the data.
- Inferring cause from a strong correlation.

## Relationships between variables
**Regression** and **correlation** describe how two quantitative variables relate, for example, how a material's strength changes with temperature or how fuel consumption changes with speed. A **scatter plot** is always the first step: it shows the form (linear or curved), direction (positive or negative) and strength of the relationship, and reveals outliers.

## Correlation
The **correlation coefficient r** measures the strength and direction of a **linear** relationship, ranging from −1 (perfect negative) through 0 (no linear relationship) to +1 (perfect positive). It has no units and is unaffected by changing the scale of either variable. A strong non-linear relationship can still give r near 0, so always look at the plot.

## The least-squares line
The **regression line** ŷ = a + bx is chosen to minimise the sum of squared **residuals** (the vertical distances between data points and the line). The slope b = r × (s_y/s_x) gives the average change in y per unit change in x, and the line passes through (x̄, ȳ).

*Worked example.* If a regression of deflection (mm) on load (kN) gives ŷ = 0.2 + 1.5x, each extra kilonewton increases the deflection by about 1.5 mm on average, and at 4 kN the predicted deflection is 6.2 mm.

## Coefficient of determination
**r²** gives the fraction of the variation in y that is explained by the linear relationship with x. An r² of 0.85 means 85% of the variation is explained by the line, and 15% by other factors or randomness.

## Residuals and checks
Plotting **residuals** against x checks the model: they should be randomly scattered with no pattern. A curved pattern suggests a non-linear relationship; a funnel shape suggests changing variability. Testing whether the slope is significantly different from zero confirms a real relationship.

## Cautions
- **Correlation is not causation**: a relationship may be due to a third variable or coincidence.
- **Extrapolation** (predicting outside the range of the data) is risky, because the relationship may not continue.
- **Outliers** and **influential points** can greatly change the line, so they should be investigated.

> [!pagefoot]
> [[195 Source Notes|← Source notes]] [[195 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
