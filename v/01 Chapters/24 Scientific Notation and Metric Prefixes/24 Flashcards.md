---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 24
page: "cards"
field: "elec"
tags: ["oc/ch24", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 24"]]})
```

> [!tabs]
> [[24 Source Notes|Source]] [[24 Simple Notes|Simple]] [[24 Trainers|Trainers]] [[24 Derivations|Derivs]] **Flashcards** [[24 Practice Questions|Questions]] [[24 Exam Paper|Paper]] [[24 Definitions|Defs]] [[24 Equations|Eqns]] [[23 Flashcards|◀ 23]] [[25 Flashcards|25 ▶]]

# 24 · Scientific Notation and Metric Prefixes · Flashcards

> [!lede]
> 31 flashcards for chapter 24. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Notation
#flashcards/oc/ch24/notation
What is scientific notation?::A number written as a × 10^n with 1 ≤ a < 10.
Write 47 000 in scientific notation.::4.7 × 10^4
Write 0.00022 in scientific notation.::2.2 × 10^-4
What is engineering notation?::Like scientific notation but with exponents that are multiples of 3, matching metric prefixes.
Write 0.0068 F in engineering notation.::6.8 × 10^-3 F = 6.8 mF

## Arithmetic
#flashcards/oc/ch24/arithmetic
Multiplying numbers in scientific notation: what do you do with exponents?::Add them.
Dividing: what do you do with exponents?::Subtract them.
Adding: what must you do first?::Make the exponents equal.
(2 × 10^3) × (3 × 10^4) = ?::6 × 10^7
(8 × 10^6) ÷ (2 × 10^2) = ?::4 × 10^4
(3 × 10^4)^2 = ?::9 × 10^8

## Prefixes
#flashcards/oc/ch24/prefixes
pico (p) =?::10^-12
nano (n) =?::10^-9
micro (µ) =?::10^-6
milli (m) =?::10^-3
kilo (k) =?::10^3
mega (M) =?::10^6
giga (G) =?::10^9
tera (T) =?::10^12
Convert 2.2 kΩ to ohms.::2200 Ω
Convert 0.035 A to mA.::35 mA
Convert 470 nF to µF.::0.47 µF
Convert 1500 mV to V.::1.5 V

## Tools
#flashcards/oc/ch24/tools
Which calculator key enters an exponent of ten?::EXP (or EE / ×10^x).
In SPICE, what does "m" mean?::milli (10^-3).
How do you write mega in SPICE?::meg (because M is read as milli).

## Definitions
#flashcards/oc/ch24/definitions
Define: Scientific notation::Writing a number as a coefficient between 1 and 10 multiplied by a power of ten.
Define: Engineering notation::Scientific notation with the exponent restricted to multiples of three so it matches a metric prefix.
Define: Metric prefix::A letter placed before a unit to multiply it by a power of ten, e.g. k = 10^3.
Define: Exponent::The power to which ten is raised.

## Equations
#flashcards/oc/ch24/equations
Write the equation: Multiplying and dividing powers of ten::$$(a\times10^m)(b\times10^n) = ab\times10^{m+n} \qquad \frac{a\times10^m}{b\times10^n} = \frac{a}{b}\times10^{m-n}$$

> [!pagefoot]
> [[24 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
