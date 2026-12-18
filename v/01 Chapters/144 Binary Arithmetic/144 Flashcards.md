---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 144
page: "cards"
field: "digital"
tags: ["oc/ch144", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 144"]]})
```

> [!tabs]
> [[144 Source Notes|Source]] [[144 Simple Notes|Simple]] [[144 Trainers|Trainers]] [[144 Derivations|Derivs]] **Flashcards** [[144 Practice Questions|Questions]] [[144 Exam Paper|Paper]] [[144 Definitions|Defs]] [[144 Equations|Eqns]] [[143 Flashcards|◀ 143]] [[145 Flashcards|145 ▶]]

# 144 · Binary Arithmetic · Flashcards

> [!lede]
> 10 flashcards for chapter 144. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Arithmetic
#flashcards/oc/ch144/arithmetic
What is 1 + 1 in binary?::10 (0 carry 1).
How do you form the two's complement?::Invert every bit and add 1.
What is −5 in 8-bit two's complement?::1111 1011.
What range does 8-bit two's complement cover?::−128 to +127.
What does the MSB show in two's complement?::The sign (1 = negative).
When does overflow occur?::When adding two same-sign numbers gives a result with the opposite sign.
How is subtraction done in binary hardware?::Add the two's complement of the number being subtracted.

## Definitions
#flashcards/oc/ch144/definitions
Define: Two's complement::A way of representing negative binary numbers by inverting and adding one.
Define: Overflow::A result too large for the available bits.
Define: Sign bit::The most significant bit, showing whether a number is negative.

> [!pagefoot]
> [[144 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
