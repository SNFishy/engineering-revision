---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 184
page: "simple"
field: "stats"
tags: ["oc/ch184", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 184"]]})
```

> [!tabs]
> [[184 Source Notes|Source]] **Simple** [[184 Trainers|Trainers]] [[184 Derivations|Derivs]] [[184 Flashcards|Flashcards]] [[184 Practice Questions|Questions]] [[184 Exam Paper|Paper]] [[184 Definitions|Defs]] [[184 Equations|Eqns]] [[183 Simple Notes|◀ 183]] [[185 Simple Notes|185 ▶]]

# 184 · Sampling and Data (simple)

> [!lede]
> Notes for chapter 184 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 184, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 184, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 184})
```

> [!oneline] In one sentence
> Statistics collects, organises and interprets data, and good conclusions depend on taking a representative sample of the population with a sound sampling method.

## The big ideas
- **Population** (everyone) vs **sample** (the ones measured); **parameter** vs **statistic**.
- **Data types**: qualitative (categorical) and quantitative (discrete or continuous).
- **Sampling methods**: simple random, stratified, cluster, systematic, convenience (biased).
- **Bias** from poor sampling, non-response or leading questions.
- **Experiments** assign treatments; **observational studies** don't, so they can't prove cause.
- **Frequency tables** and relative frequency summarise data.

## Common mistakes
- Treating a convenience sample as representative.
- Concluding causation from an observational study.

## Why statistics matters in engineering
Engineers constantly deal with variation: no two parts are exactly the same size, material strengths vary, and measurements contain error. **Statistics** gives the tools to describe this variation, make decisions from limited data and quantify how confident we can be in conclusions.

## Populations and samples
A **population** is the whole group of interest (every bolt a factory makes). A **sample** is the part of it actually measured. A **parameter** describes the population (such as its true mean μ); a **statistic** describes the sample (such as the sample mean x̄). We use statistics to estimate parameters, so samples must represent the population well.

## Types of data
- **Qualitative** (categorical) data describe qualities: colour, pass/fail, supplier.
- **Quantitative** data are numerical: **discrete** (counts, like the number of defects) or **continuous** (measurements, like length or temperature).
The type of data decides which graphs and methods are appropriate.

## Sampling methods
- **Simple random sampling**: every member has an equal chance of being chosen.
- **Stratified sampling**: divide the population into groups (strata) and sample from each, ensuring all are represented.
- **Cluster sampling**: randomly choose whole groups (such as a few production batches) and measure everything in them.
- **Systematic sampling**: choose every kth item, such as every 50th part from a production line.
- **Convenience sampling**: using whatever is easiest; prone to bias.

## Bias and errors
**Bias** occurs when the sampling method systematically favours certain results, for example only testing parts from the start of a shift. **Sampling error** is the natural difference between a sample statistic and the population parameter, which gets smaller with larger samples. Bias does not get smaller with larger samples, so good design matters more than size.

## Experiments and observational studies
In an **experiment**, the investigator controls a factor (such as temperature) and observes the effect, using randomisation and controls. An **observational study** only observes. Only well-designed experiments can establish **cause and effect**; observational studies show association, which may be due to other factors.

> [!pagefoot]
> [[184 Source Notes|← Source notes]] [[184 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
