---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 150
page: "cards"
field: "digital"
tags: ["oc/ch150", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 150"]]})
```

> [!tabs]
> [[150 Source Notes|Source]] [[150 Simple Notes|Simple]] [[150 Trainers|Trainers]] [[150 Derivations|Derivs]] **Flashcards** [[150 Practice Questions|Questions]] [[150 Exam Paper|Paper]] [[150 Definitions|Defs]] [[150 Equations|Eqns]] [[149 Flashcards|◀ 149]] [[151 Flashcards|151 ▶]]

# 150 · Karnaugh Mapping · Flashcards

> [!lede]
> 9 flashcards for chapter 150. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## K-maps
#flashcards/oc/ch150/k-maps
Why are K-map axes in Gray code?::So neighbouring cells differ by one variable.
What sizes can K-map groups be?::1, 2, 4, 8 (powers of two).
Can K-map groups wrap around the edges?::Yes.
How many variables does a group of 4 eliminate?::Two.
What is a don't-care condition?::An input combination whose output doesn't matter; it may be grouped as 1 or 0.
Why make groups as large as possible?::Larger groups give simpler terms.

## Definitions
#flashcards/oc/ch150/definitions
Define: Karnaugh map::A grid representation of a truth table used for logic simplification.
Define: Gray code::A binary sequence in which successive values differ by one bit.
Define: Don't-care::An output that can be treated as 0 or 1.

> [!pagefoot]
> [[150 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
