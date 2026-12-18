---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 155
page: "cards"
field: "digital"
tags: ["oc/ch155", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 155"]]})
```

> [!tabs]
> [[155 Source Notes|Source]] [[155 Simple Notes|Simple]] [[155 Trainers|Trainers]] [[155 Derivations|Derivs]] **Flashcards** [[155 Practice Questions|Questions]] [[155 Exam Paper|Paper]] [[155 Definitions|Defs]] [[155 Equations|Eqns]] [[154 Flashcards|◀ 154]] [[156 Flashcards|156 ▶]]

# 155 · Digital-analog Conversion · Flashcards

> [!lede]
> 11 flashcards for chapter 155. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Conversion
#flashcards/oc/ch155/conversion
Resolution of a 10-bit ADC on a 5 V range?::About 4.9 mV (5/1024).
How many levels does an 8-bit converter have?::256.
What is the fastest ADC type?::Flash.
How many steps does a successive-approximation ADC take?::One per bit (n steps).
What is the Nyquist rule?::Sample at more than twice the highest signal frequency.
What happens if you sample too slowly?::Aliasing: high frequencies appear as false low ones.
What is an R-2R ladder?::A DAC built from only two resistor values.

## Definitions
#flashcards/oc/ch155/definitions
Define: ADC::Analogue-to-digital converter.
Define: DAC::Digital-to-analogue converter.
Define: Resolution::The smallest change a converter can represent, V_ref/2ⁿ.
Define: Aliasing::False low frequencies from sampling too slowly.

> [!pagefoot]
> [[155 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
