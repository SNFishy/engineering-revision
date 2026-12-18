---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 143
page: "simple"
field: "digital"
tags: ["oc/ch143", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 143"]]})
```

> [!tabs]
> [[143 Source Notes|Source]] **Simple** [[143 Trainers|Trainers]] [[143 Derivations|Derivs]] [[143 Flashcards|Flashcards]] [[143 Practice Questions|Questions]] [[143 Exam Paper|Paper]] [[143 Definitions|Defs]] [[143 Equations|Eqns]] [[142 Simple Notes|◀ 142]] [[144 Simple Notes|144 ▶]]

# 143 · Numeration Systems (simple)

> [!lede]
> Notes for chapter 143 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 143, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 143, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 143})
```

> [!oneline] In one sentence
> Digital systems count in binary (base 2), and octal and hexadecimal are shorthand for binary because each octal digit is 3 bits and each hex digit is 4 bits.

## The big ideas
- **Place value**: each position is a power of the base. Binary 1011 = 8 + 0 + 2 + 1 = 11.
- **Decimal to binary**: repeatedly divide by 2 and read the remainders upwards.
- **Hex**: digits 0–9, A–F; 1 hex digit = 4 bits (a nibble). 0xFF = 255.
- **Octal**: digits 0–7; 1 octal digit = 3 bits.
- **Bit, nibble, byte**: 1, 4 and 8 bits.
- **BCD** codes each decimal digit in 4 bits.

## Common mistakes
- Reading division remainders in the wrong order.
- Treating BCD as plain binary.

## Number systems
A **numeration system** represents quantities with symbols and place values. We normally use **decimal** (base 10), with digits 0–9, where each place is worth ten times the one to its right. Digital electronics uses **binary** (base 2), with only 0 and 1, because circuits can easily represent two states: off and on, low and high voltage.

## Binary
Each binary place is worth twice the one to its right: 1, 2, 4, 8, 16, 32, 64, 128... To convert binary to decimal, add the place values of the 1s: 1011₂ = 8 + 0 + 2 + 1 = 11. To convert decimal to binary, repeatedly divide by 2 and read the remainders from bottom to top, or subtract the largest powers of two.

*Worked example.* 45 in binary: 45 = 32 + 8 + 4 + 1, so 45 = 101101₂.

## Octal and hexadecimal
Long binary numbers are hard to read, so engineers use **octal** (base 8) and especially **hexadecimal** (base 16, digits 0–9 and A–F). Each hex digit represents exactly four binary digits (bits), and each octal digit three. So 1010 1111₂ = AF₁₆. Hexadecimal is used for memory addresses, colour codes and machine code.

## Bits, bytes and words
A **bit** is one binary digit. A **nibble** is 4 bits, a **byte** 8 bits, and a **word** depends on the processor (16, 32 or 64 bits). With n bits, you can represent 2ⁿ different values: 8 bits give 256 values (0–255).

## Other codes
- **BCD** (binary-coded decimal) represents each decimal digit separately with 4 bits, convenient for displays.
- **Gray code** changes only one bit between successive values, avoiding errors in position encoders.
- **ASCII** represents text characters with 7-bit codes (Unicode extends this to all languages).

## Why binary works so well
Two-state systems are robust: noise can shift a voltage a little without changing whether it reads as 0 or 1. That reliability is why nearly all modern computing and communication is digital.

> [!pagefoot]
> [[143 Source Notes|← Source notes]] [[143 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
