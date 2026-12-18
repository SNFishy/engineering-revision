---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 173
page: "cards"
field: "inst"
tags: ["oc/ch173", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 173"]]})
```

> [!tabs]
> [[173 Source Notes|Source]] [[173 Simple Notes|Simple]] [[173 Trainers|Trainers]] [[173 Derivations|Derivs]] **Flashcards** [[173 Practice Questions|Questions]] [[173 Exam Paper|Paper]] [[173 Definitions|Defs]] [[173 Equations|Eqns]] [[172 Flashcards|◀ 172]] [[174 Flashcards|174 ▶]]

# 173 · Process Dynamics and PID Controller Tuning · Flashcards

> [!lede]
> 10 flashcards for chapter 173. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Dynamics
#flashcards/oc/ch173/dynamics
What is a self-regulating process?::One that settles at a new steady value after a disturbance.
Give an example of an integrating process.::A tank level with fixed outflow.
What is dead time?::A pure delay before the process starts responding.
What is a bump test?::An open-loop step change of output to see how the process responds.
What does Ziegler–Nichols closed-loop tuning use?::The ultimate gain and ultimate period at sustained oscillation.
What is quarter-amplitude decay?::Each oscillation peak is a quarter of the previous one.

## Definitions
#flashcards/oc/ch173/definitions
Define: Dead time::The delay between a change and the first response of the process.
Define: Lag::A first-order delay characterised by a time constant.
Define: Integrating process::A process whose PV ramps after a step change.
Define: Ziegler–Nichols::A classic set of PID tuning rules.

> [!pagefoot]
> [[173 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
