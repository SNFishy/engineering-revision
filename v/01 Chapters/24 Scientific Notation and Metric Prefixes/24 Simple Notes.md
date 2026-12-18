---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 24
page: "simple"
field: "elec"
tags: ["oc/ch24", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 24"]]})
```

> [!tabs]
> [[24 Source Notes|Source]] **Simple** [[24 Trainers|Trainers]] [[24 Derivations|Derivs]] [[24 Flashcards|Flashcards]] [[24 Practice Questions|Questions]] [[24 Exam Paper|Paper]] [[24 Definitions|Defs]] [[24 Equations|Eqns]] [[23 Simple Notes|◀ 23]] [[25 Simple Notes|25 ▶]]

# 24 · Scientific Notation and Metric Prefixes (simple)

> [!lede]
> Notes for chapter 24 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 24, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 24, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 24})
```

> [!oneline] In one sentence
> Engineers write very large and very small numbers as a number times a power of ten, and use metric prefixes (k, M, m, µ, n, p…) that each stand for a power of ten in steps of a thousand.

## Scientific notation (4.1)
- [[24 Definitions#Scientific notation|Scientific notation]] writes a number as $a \times 10^n$ with $1 \le a < 10$: e.g. 47 000 = $4.7\times10^4$, 0.000 22 = $2.2\times10^{-4}$.
- Move the decimal point left and the exponent goes up; move it right and it goes down.

## Arithmetic with scientific notation (4.2)
- Multiply: multiply the numbers, **add** the exponents. Divide: divide the numbers, **subtract** the exponents.
- Add or subtract: first make the exponents the same, then add the numbers.
- Powers: raise the number and **multiply** the exponent: $(3\times10^4)^2 = 9\times10^8$.

## Metric notation (4.3)
- [[24 Definitions#Metric prefix|Metric prefixes]] step by powers of 1000: pico p $10^{-12}$, nano n $10^{-9}$, micro µ $10^{-6}$, milli m $10^{-3}$, kilo k $10^{3}$, mega M $10^{6}$, giga G $10^{9}$, tera T $10^{12}$.
- [[24 Definitions#Engineering notation|Engineering notation]] keeps the exponent a multiple of 3 so it matches a prefix: 47 000 Ω = 47 kΩ = $47\times10^3$ Ω.
- Case matters: m (milli) ≠ M (mega).

## Prefix conversions (4.4)
- To go to a smaller unit (k → base → m), the number gets bigger: 2.2 kΩ = 2200 Ω; 0.035 A = 35 mA.
- Each step of one prefix is ×1000 or ÷1000.

## Calculators and SPICE (4.5–4.6)
- Use the EXP/EE key, not "× 10 ^", to enter exponents.
- SPICE uses letters: f, p, n, u, m, k, meg, g, t. Careful: in SPICE **m = milli** and **meg = mega** (M is read as milli too).

## Why scientific notation is used
Electronics deals with very large and very small numbers: currents of 0.000002 A, resistances of 4,700,000 Ω, frequencies of 2,400,000,000 Hz. Writing all those zeros is slow and error-prone. **Scientific notation** writes a number as a value between 1 and 10 multiplied by a power of ten, for example 4,700,000 = 4.7 × 10⁶ and 0.000002 = 2 × 10⁻⁶.

## Multiplying and dividing
Powers of ten make arithmetic easy. When multiplying, multiply the front numbers and **add** the exponents: (3 × 10⁴) × (2 × 10⁻²) = 6 × 10². When dividing, divide the front numbers and **subtract** the exponents: (8 × 10⁶) ÷ (2 × 10³) = 4 × 10³. To add or subtract, first rewrite the numbers with the same exponent.

## Metric prefixes
Engineers usually use **metric prefixes** that stand for powers of ten in steps of a thousand:
- kilo (k) = 10³, mega (M) = 10⁶, giga (G) = 10⁹
- milli (m) = 10⁻³, micro (µ) = 10⁻⁶, nano (n) = 10⁻⁹, pico (p) = 10⁻¹²
So 4,700,000 Ω is 4.7 MΩ, 0.002 A is 2 mA, and 0.000000047 F is 47 nF. Notice that capital M (mega) and small m (milli) differ by a factor of a billion, so the case of the letter matters.

## Engineering notation
**Engineering notation** is scientific notation where the exponent is always a multiple of three, so it matches the prefixes directly. 47,000 is 47 × 10³ = 47 k in engineering notation, rather than 4.7 × 10⁴.

*Worked example.* A 2.2 kΩ resistor carries 5 mA. Using Ohm's law, V = IR = (5 × 10⁻³) × (2.2 × 10³) = 11 V. The milli and kilo cancel out neatly, so mA × kΩ always gives volts. Spotting combinations like this speeds up calculations and helps catch mistakes.

## Converting between prefixes
To convert, think about how many steps of a thousand separate the prefixes. Going from mA to µA is one step smaller, so multiply by 1,000: 2.5 mA = 2,500 µA. Going from kΩ to MΩ is one step bigger, so divide by 1,000: 470 kΩ = 0.47 MΩ. Always check that your answer has a sensible size, for example a resistor in the mega-ohms will only pass microamperes from a battery.

> [!mistake] Common mistakes
> - Writing 4.7 kΩ as 4700 kΩ when converting.
> - Typing 10 × EXP 3 (gives 10 000) when you meant $10^3$.
> - Using "M" for mega in SPICE, which it reads as milli.

> [!summary]- Key points from the book
> - Significant digits are representative of the real-world accuracy of a number.
> - Scientific notation is a ”shorthand” method to represent very large and very small numbers in easily-handled form.
> - When multiplying two numbers in scientific notation, you can multiply the two significant digit figures and arrive at a power-of-ten by adding exponents.
> - When dividing two numbers in scientific notation, you can divide the two significant digit figures and arrive at a power-of-ten by subtracting exponents.
> - The metric system of notation uses alphabetical prefixes to represent certain powers-often instead of the lengthier scientific notation.
> - Follow the metric prefix number line to know which direction you skip the decimal point for conversion purposes.
> - A number with no decimal point shown has an implicit decimal point to the immediate right of the furthest right digit (i.e. for the number 436 the decimal point is to the right of the 6, as such: 436.)
> - Use the [EE] key to enter powers of ten.
> - Use ”scientific” or ”engineering” to display powers of ten, in scientific or metric notation, respectively.

> [!pagefoot]
> [[24 Source Notes|← Source notes]] [[24 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
