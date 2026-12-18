---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 164
page: "simple"
field: "inst"
tags: ["oc/ch164", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 164"]]})
```

> [!tabs]
> [[164 Source Notes|Source]] **Simple** [[164 Trainers|Trainers]] [[164 Derivations|Derivs]] [[164 Flashcards|Flashcards]] [[164 Practice Questions|Questions]] [[164 Exam Paper|Paper]] [[164 Definitions|Defs]] [[164 Equations|Eqns]] [[163 Simple Notes|◀ 163]] [[165 Simple Notes|165 ▶]]

# 164 · Analog Electronic Instrumentation (simple)

> [!lede]
> Notes for chapter 164 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 164, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 164, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 164})
```

> [!oneline] In one sentence
> Analogue electronic instruments carry measurements as 4–20 mA current loops, which ignore wire resistance, power two-wire transmitters, and can be scaled linearly to engineering units.

## The big ideas
- **Current loops** are immune to voltage drop along the wires.
- **Two-wire (loop-powered) transmitters** take power from the loop; **four-wire** have a separate supply.
- **Scaling**: PV = LRV + (I − 4)/16 × span.
- **Converting to voltage**: a 250 Ω resistor gives 1–5 V.
- **HART** superimposes digital data on the 4–20 mA signal.
- **Below 4 mA or above 20 mA** indicates faults.

## Common mistakes
- Forgetting to subtract the 4 mA offset when scaling.
- Thinking two-wire transmitters need a separate power supply.

> [!summary]- Key points from the book
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to instrument input/output scaling.
> - Self-balancing opamp circuits: all self-balancing operational amplifier circuits work on the principle of negative feedback maintaining a nearly zero diﬀerential input voltage to the opamp. Making the “simplifying assumption” that the opamp’s diﬀerential input voltage is exactly zero assists in circuit analysis, as does the assumption that the input terminals draw negligible current.

> [!pagefoot]
> [[164 Source Notes|← Source notes]] [[164 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
