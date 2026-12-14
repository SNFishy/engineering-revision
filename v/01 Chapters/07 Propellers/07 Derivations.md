---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 7
page: "derivations"
field: "mech"
tags: ["oc/ch07", "oc/derivations"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 7"]]})
```

> [!tabs]
> [[07 Source Notes|Source]] [[07 Simple Notes|Simple]] [[07 Trainers|Trainers]] **Derivs** [[07 Flashcards|Flashcards]] [[07 Practice Questions|Questions]] [[07 Exam Paper|Paper]] [[07 Definitions|Defs]] [[07 Equations|Eqns]] [[06 Derivations|◀ 6]] [[08 Derivations|8 ▶]]

# 7 · Propellers · Derivations

> [!lede]
> Every derivation and method in chapter 7, step by step. Practise putting the steps in order in [[Build the Derivation]].

## Propeller efficiency

> [!given] Start
> The propeller produces thrust $T$ at flight speed $V$ while the engine gives shaft power $P$.

1. Useful power is thrust times speed: $P_{thrust} = TV$.
2. Input power is the shaft power $P$.
3. Efficiency is output over input.
4. Typical values are 50–87 % because of slip, tip losses and blade drag.

> [!result] Result
> $\eta = \dfrac{TV}{P}$

## Geometric pitch from blade angle

> [!given] Start
> A blade section at radius $r$ has blade angle $\beta$.

1. In one turn the section travels round a circle of length $2\pi r$.
2. Moving like a screw along its chord line, it advances $\tan\beta$ for every unit round the circle.
3. Distance advanced per turn: $2\pi r\tan\beta$.

> [!result] Result
> Geometric pitch $= 2\pi r\tan\beta$

> [!pagefoot]
> [[07 Simple Notes|← Simple notes]] [[Derivation Index|All derivations]] [[00 Home|⌂ Home]]
