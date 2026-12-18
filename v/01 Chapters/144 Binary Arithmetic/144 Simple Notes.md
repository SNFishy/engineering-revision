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

## Binary addition
Binary addition works like decimal, but you carry when the sum reaches 2: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (0, carry 1), and 1 + 1 + 1 = 11 (1, carry 1).

*Worked example.* 0110 (6) + 0111 (7) = 1101 (13). Working from the right: 0+1 = 1; 1+1 = 0 carry 1; 1+1+1 = 1 carry 1; 0+0+1 = 1.

## Negative numbers
Computers need to represent negative numbers. The most common method is **two's complement**: to make a number negative, invert all the bits and add 1. In an 8-bit system, +5 is 00000101 and −5 is 11111011. The leftmost bit acts as a sign bit (1 for negative). With n bits, the range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1, so 8 bits cover −128 to +127.

## Subtraction
Two's complement turns subtraction into addition: A − B = A + (two's complement of B). This means a computer only needs an adder circuit to do both, which simplifies hardware. Any carry out of the leftmost bit is discarded.

*Worked example.* 7 − 5 in 4 bits: 5 = 0101, so −5 = 1011. 0111 + 1011 = 1 0010; discard the carry to get 0010 = 2.

## Overflow
If a result is too large for the number of bits available, **overflow** occurs and the answer is wrong. In two's complement, overflow happens when adding two positive numbers gives a negative result, or two negatives give a positive. For example, in 4 bits, 0111 (7) + 0001 (1) = 1000, which reads as −8. Processors set an overflow flag so software can detect this.

## Multiplication and division
Binary multiplication is simple shifting and adding: multiplying by 2 is a one-place shift left, and dividing by 2 is a shift right. More complex multiplications combine shifts and additions, which is how hardware multipliers work.

## Fractions and floating point
Binary can also represent fractions with places worth 1/2, 1/4, 1/8 and so on. Computers use **floating-point** formats, like scientific notation in binary, to cover huge ranges of values. Some decimal fractions (like 0.1) can't be represented exactly in binary, which causes small rounding errors in calculations.

> [!pagefoot]
> [[144 Source Notes|← Source notes]] [[144 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
