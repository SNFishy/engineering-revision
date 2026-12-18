---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 189
page: "simple"
field: "stats"
tags: ["oc/ch189", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 189"]]})
```

> [!tabs]
> [[189 Source Notes|Source]] **Simple** [[189 Trainers|Trainers]] [[189 Derivations|Derivs]] [[189 Flashcards|Flashcards]] [[189 Practice Questions|Questions]] [[189 Exam Paper|Paper]] [[189 Definitions|Defs]] [[189 Equations|Eqns]] [[188 Simple Notes|◀ 188]] [[190 Simple Notes|190 ▶]]

# 189 · The Normal Distribution (simple)

> [!lede]
> Notes for chapter 189 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 189, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 189, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 189})
```

> [!oneline] In one sentence
> The normal distribution is the bell-shaped curve defined by its mean and standard deviation, and z-scores convert any normal problem into the standard normal table.

## The big ideas
- **Symmetric**, bell-shaped, mean = median = mode.
- **Empirical rule**: about 68%, 95% and 99.7% within 1, 2 and 3 standard deviations.
- **Standardise**: z = (x − μ)/σ, then use tables or software.
- **Inverse problems**: x = μ + zσ for a given percentile.
- **Engineering use**: tolerances, measurement error, process capability.

## Common mistakes
- Forgetting to standardise before using the z-table.
- Confusing "area to the left" with "area to the right".

## The normal distribution
The **normal** (Gaussian) distribution is the bell-shaped curve that describes many natural and engineering quantities: measurement errors, part dimensions, material properties. It is symmetric about its mean μ, and its spread is set by its standard deviation σ. Its importance comes partly from the central limit theorem: averages of many random effects tend to be normally distributed.

## The empirical rule
For a normal distribution:
- about **68%** of values lie within 1σ of the mean,
- about **95%** within 2σ,
- about **99.7%** within 3σ.
So values more than 3σ from the mean are very rare, a fact used in quality control charts.

## Standardising
Any normal variable can be converted to the **standard normal** Z (mean 0, standard deviation 1) using z = (x − μ)/σ. Tables or calculators then give probabilities for Z. This lets one table serve every normal distribution.

*Worked example.* Shaft diameters are normal with μ = 25.00 mm and σ = 0.02 mm. The specification is 24.96 to 25.04 mm, which is ±2σ, so about 95% are within specification and 5% are rejected. If the tolerance were widened to ±0.06 mm (±3σ), about 99.7% would pass.

## Finding values from probabilities
The reverse question, such as "what diameter is exceeded by only 1% of shafts?", uses the inverse: find z for the required probability (z ≈ 2.33 for the top 1%), then x = μ + zσ = 25.00 + 2.33 × 0.02 ≈ 25.047 mm.

## Process capability
Engineers compare process variation with tolerances using **capability indices**: Cp = (USL − LSL)/(6σ) compares the tolerance width with the process spread, and Cpk also accounts for how well the process is centred. A Cpk of at least 1.33 is a common target, meaning the nearest specification limit is at least 4σ from the mean.

## Checking normality
Not all data are normal. **Normal probability plots** (data plotted against expected normal values) show a straight line for normal data. Skewed data may need other distributions or transformations before normal-based methods are applied.

> [!pagefoot]
> [[189 Source Notes|← Source notes]] [[189 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
