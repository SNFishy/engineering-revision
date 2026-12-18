---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 144
page: "simple"
field: "digital"
tags: ["oc/ch144", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 144"]]})
```

> [!tabs]
> [[144 Source Notes|Source]] **Simple** [[144 Trainers|Trainers]] [[144 Derivations|Derivs]] [[144 Flashcards|Flashcards]] [[144 Practice Questions|Questions]] [[144 Exam Paper|Paper]] [[144 Definitions|Defs]] [[144 Equations|Eqns]] [[143 Simple Notes|◀ 143]] [[145 Simple Notes|145 ▶]]

# 144 · Binary Arithmetic (simple)

> [!lede]
> Notes for chapter 144 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 144, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 144, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 144})
```

> [!oneline] In one sentence
> Binary arithmetic follows the same rules as decimal with carries at 2, and negative numbers are handled with two's complement so that subtraction becomes addition.

## The big ideas
- **Addition**: 0+0=0, 0+1=1, 1+1=10 (carry), 1+1+1=11.
- **Two's complement**: invert all bits and add 1 to negate.
- **Range** of n-bit two's complement: −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1 (−128 to 127 for 8 bits).
- **MSB** is the sign bit (1 = negative).
- **Overflow**: adding two numbers of the same sign gives the wrong sign.
- **Subtraction**: A − B = A + (two's complement of B).

## Common mistakes
- Forgetting to add 1 after inverting.
- Ignoring overflow when results exceed the range.

> [!pagefoot]
> [[144 Source Notes|← Source notes]] [[144 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
