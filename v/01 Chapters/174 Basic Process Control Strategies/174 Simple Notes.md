---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 174
page: "simple"
field: "inst"
tags: ["oc/ch174", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 174"]]})
```

> [!tabs]
> [[174 Source Notes|Source]] **Simple** [[174 Trainers|Trainers]] [[174 Derivations|Derivs]] [[174 Flashcards|Flashcards]] [[174 Practice Questions|Questions]] [[174 Exam Paper|Paper]] [[174 Definitions|Defs]] [[174 Equations|Eqns]] [[173 Simple Notes|◀ 173]] [[175 Simple Notes|175 ▶]]

# 174 · Basic Process Control Strategies (simple)

> [!lede]
> Notes for chapter 174 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 174, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 174, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 174})
```

> [!oneline] In one sentence
> Beyond simple feedback loops, strategies like cascade, ratio, feedforward, split-range and override control handle disturbances and constraints much better.

## The big ideas
- **Cascade**: an outer (primary) controller sets the setpoint of a faster inner (secondary) loop.
- **Ratio**: keeps one flow in proportion to another (fuel/air).
- **Feedforward**: measures a disturbance and corrects before it affects the PV; usually added to feedback.
- **Split-range**: one controller drives two valves over different parts of its range.
- **Override/selector**: high or low select switches control to a constraint.
- **Tuning order for cascade**: inner loop first.

## Common mistakes
- Tuning the outer loop of a cascade before the inner loop.
- Using feedforward alone without feedback trim.

> [!summary]- Key points from the book
> - Negative feedback: when the output of a system is degeneratively fed back to the input of that same system, the result is decreased (overall) gain and greater stability. Relevant to loop controller action: in order for a control system to be stable, the feedback must be negative.
> - Time constant: (τ), defined as the amount of time it takes a system to change 63.2% of the way from where it began to where it will eventually stabilize. The system will be within 1% of its final value after 5 time constants’ worth of time has passed (5τ). Relevant to process control loops, where natural lags contribute to time constants, usually of multiple order.

> [!pagefoot]
> [[174 Source Notes|← Source notes]] [[174 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
