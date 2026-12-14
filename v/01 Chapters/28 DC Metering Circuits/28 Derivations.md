---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 28
page: "derivations"
field: "elec"
tags: ["oc/ch28", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 28"]]})
```

> [!tabs]
> [[28 Source Notes|Source]] [[28 Simple Notes|Simple]] [[28 Trainers|Trainers]] **Derivs** [[28 Flashcards|Flashcards]] [[28 Practice Questions|Questions]] [[28 Exam Paper|Paper]] [[28 Definitions|Defs]] [[28 Equations|Eqns]] [[27 Derivations|◀ 27]] [[29 Derivations|29 ▶]]

# 28 · DC Metering Circuits · Derivations

> [!lede]
> Every derivation and method in chapter 28, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Voltmeter multiplier resistor

> [!given] Start
> A movement with full-scale current $I_{FSD}$ and coil resistance $R_{coil}$ must read $E_{FS}$ at full scale.

1. At full scale the current through the whole meter is $I_{FSD}$.
2. Total resistance needed: $R_T = E_{FS}/I_{FSD}$.
3. The multiplier is in series with the coil, so $R_T = R_{mult} + R_{coil}$.

> [!result] Result
> $R_{mult} = \dfrac{E_{FS}}{I_{FSD}} - R_{coil}$

## Ammeter shunt resistor

> [!given] Start
> A movement with $I_{FSD}$ and $R_{coil}$ must read $I_{FS}$ at full scale.

1. Voltage across the coil at full scale: $E_{coil} = I_{FSD}R_{coil}$.
2. The shunt carries the rest of the current: $I_{FS} - I_{FSD}$.
3. The shunt is in parallel, so it has the same voltage $E_{coil}$.

> [!result] Result
> $R_{shunt} = \dfrac{E_{coil}}{I_{FS} - I_{FSD}}$

> [!pagefoot]
> [[28 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
