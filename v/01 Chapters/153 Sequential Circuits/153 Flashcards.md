---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 153
page: "cards"
field: "digital"
tags: ["oc/ch153", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 153"]]})
```

> [!tabs]
> [[153 Source Notes|Source]] [[153 Simple Notes|Simple]] [[153 Trainers|Trainers]] [[153 Derivations|Derivs]] **Flashcards** [[153 Practice Questions|Questions]] [[153 Exam Paper|Paper]] [[153 Definitions|Defs]] [[153 Equations|Eqns]] [[152 Flashcards|◀ 152]] [[154 Flashcards|154 ▶]]

# 153 · Sequential Circuits · Flashcards

> [!lede]
> 10 flashcards for chapter 153. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Counters
#flashcards/oc/ch153/counters
What makes a circuit sequential?::Its output depends on stored past states as well as present inputs.
How many states can 4 flip-flops count?::16.
What is a ripple counter?::A counter where each flip-flop is clocked by the previous one.
Why are synchronous counters preferred at high speed?::All outputs change together on one clock, with no ripple delay.
What does a decade counter count to?::0 to 9, then resets.
What does each toggle flip-flop do to frequency?::Halves it.
What is a Johnson counter?::A shift register counter with inverted feedback, giving 2n states.

## Definitions
#flashcards/oc/ch153/definitions
Define: Sequential logic::Logic whose output depends on present inputs and past states.
Define: Synchronous counter::A counter whose flip-flops share a common clock.
Define: Modulus::The number of distinct states a counter goes through.

> [!pagefoot]
> [[153 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
