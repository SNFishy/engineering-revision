---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 172
page: "cards"
field: "inst"
tags: ["oc/ch172", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 172"]]})
```

> [!tabs]
> [[172 Source Notes|Source]] [[172 Simple Notes|Simple]] [[172 Trainers|Trainers]] [[172 Derivations|Derivs]] **Flashcards** [[172 Practice Questions|Questions]] [[172 Exam Paper|Paper]] [[172 Definitions|Defs]] [[172 Equations|Eqns]] [[171 Flashcards|◀ 171]] [[173 Flashcards|173 ▶]]

# 172 · Closed-loop Control · Flashcards

> [!lede]
> 11 flashcards for chapter 172. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Control
#flashcards/oc/ch172/control
What is the error in a control loop?::The difference between setpoint and process variable.
What is offset in proportional control?::A steady error left by P-only control.
What removes offset?::Integral action.
What does derivative action respond to?::The rate of change of error (or PV).
How are gain and proportional band related?::Gain = 100/PB.
What is reset windup?::Integral action building up a huge output while the output is saturated.
What is direct action?::Controller output rises when the PV rises.

## Definitions
#flashcards/oc/ch172/definitions
Define: Closed-loop control::Control using feedback from the process.
Define: Proportional band::The percentage change in PV that drives the output through 100%.
Define: Integral action::Control action proportional to the accumulated error.
Define: Derivative action::Control action proportional to the rate of change of error.

> [!pagefoot]
> [[172 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
