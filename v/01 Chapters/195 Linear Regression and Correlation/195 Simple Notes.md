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

> [!pagefoot]
> [[195 Source Notes|← Source notes]] [[195 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
