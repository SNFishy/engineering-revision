---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 186
page: "simple"
field: "stats"
tags: ["oc/ch186", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 186"]]})
```

> [!tabs]
> [[186 Source Notes|Source]] **Simple** [[186 Trainers|Trainers]] [[186 Derivations|Derivs]] [[186 Flashcards|Flashcards]] [[186 Practice Questions|Questions]] [[186 Exam Paper|Paper]] [[186 Definitions|Defs]] [[186 Equations|Eqns]] [[185 Simple Notes|◀ 185]] [[187 Simple Notes|187 ▶]]

# 186 · Probability Topics (simple)

> [!lede]
> Notes for chapter 186 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 186, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 186, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 186})
```

> [!oneline] In one sentence
> Probability measures how likely events are, from 0 to 1, and rules for complements, unions, conditional probability and independence let you combine events.

## The big ideas
- **P(A)** between 0 and 1; **complement** P(A′) = 1 − P(A).
- **Addition rule**: P(A or B) = P(A) + P(B) − P(A and B).
- **Mutually exclusive**: can't happen together, P(A and B) = 0.
- **Conditional**: P(A|B) = P(A and B)/P(B).
- **Independent**: P(A and B) = P(A)P(B), so P(A|B) = P(A).
- **Tree diagrams** and **contingency tables** organise problems.

## Common mistakes
- Confusing mutually exclusive with independent.
- Forgetting to subtract the overlap in the addition rule.

## What probability is
**Probability** measures how likely an event is, on a scale from 0 (impossible) to 1 (certain). For equally likely outcomes, P(A) = (number of outcomes in A)/(total outcomes). Probability can also be estimated from long-run relative frequencies.

## Basic rules
- **Complement**: P(not A) = 1 − P(A).
- **Addition rule**: P(A or B) = P(A) + P(B) − P(A and B). If A and B are **mutually exclusive** (can't happen together), P(A and B) = 0.
- **Multiplication rule**: P(A and B) = P(A) × P(B|A). If A and B are **independent** (one doesn't affect the other), P(A and B) = P(A) × P(B).

*Worked example.* Two independent machines fail with probabilities 0.05 and 0.02. The chance both fail is 0.05 × 0.02 = 0.001. The chance at least one fails is 0.05 + 0.02 − 0.001 = 0.069.

## Conditional probability
P(A|B) is the probability of A given that B has happened: P(A|B) = P(A and B)/P(B). Conditional probability is how evidence updates beliefs, for example the chance a part is defective given that it failed an inspection test.

## Tools
- **Contingency tables** organise counts by two categorical variables, making conditional probabilities easy to read.
- **Tree diagrams** show sequences of events, multiplying along branches and adding the end results.
- **Venn diagrams** show overlaps between events.

## Bayes' theorem
**Bayes' theorem** reverses conditional probabilities: P(A|B) = P(B|A)P(A)/P(B). It's crucial in diagnostics. Even a very accurate test can give mostly false alarms if the condition being tested for is rare, because the few true cases are outnumbered by false positives from the many good items.

## Engineering uses
Probability underpins reliability engineering (the chance a system works), quality control (the chance a batch passes inspection), risk assessment and safety analysis. Systems in **series** fail if any part fails; in **parallel** (redundant), they fail only if all parts fail, which is why redundancy improves reliability.

> [!pagefoot]
> [[186 Source Notes|← Source notes]] [[186 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
