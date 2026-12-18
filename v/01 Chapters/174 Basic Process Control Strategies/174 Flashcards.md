---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 174
page: "cards"
field: "inst"
tags: ["oc/ch174", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 174"]]})
```

> [!tabs]
> [[174 Source Notes|Source]] [[174 Simple Notes|Simple]] [[174 Trainers|Trainers]] [[174 Derivations|Derivs]] **Flashcards** [[174 Practice Questions|Questions]] [[174 Exam Paper|Paper]] [[174 Definitions|Defs]] [[174 Equations|Eqns]] [[173 Flashcards|◀ 173]] [[175 Flashcards|175 ▶]]

# 174 · Basic Process Control Strategies · Flashcards

> [!lede]
> 10 flashcards for chapter 174. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Strategies
#flashcards/oc/ch174/strategies
What is cascade control?::An outer controller sets the setpoint of an inner, faster loop.
Which loop do you tune first in cascade?::The inner (secondary) loop.
What is ratio control used for?::Keeping one flow in fixed proportion to another, like fuel and air.
What does feedforward do?::Corrects for a measured disturbance before it upsets the PV.
What is split-range control?::One controller output driving two valves over different signal ranges.
What is override control?::A selector lets a constraint controller take over when needed.

## Definitions
#flashcards/oc/ch174/definitions
Define: Cascade control::Two nested loops where the outer sets the inner's setpoint.
Define: Feedforward control::Control based on a measured disturbance.
Define: Ratio control::Control that keeps two flows in a set ratio.
Define: Split-range control::One output shared between two final elements.

> [!pagefoot]
> [[174 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
