---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 151
page: "simple"
field: "digital"
tags: ["oc/ch151", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 151"]]})
```

> [!tabs]
> [[151 Source Notes|Source]] **Simple** [[151 Trainers|Trainers]] [[151 Derivations|Derivs]] [[151 Flashcards|Flashcards]] [[151 Practice Questions|Questions]] [[151 Exam Paper|Paper]] [[151 Definitions|Defs]] [[151 Equations|Eqns]] [[150 Simple Notes|◀ 150]] [[152 Simple Notes|152 ▶]]

# 151 · Combinational Logic Functions (simple)

> [!lede]
> Notes for chapter 151 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 151, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 151, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 151})
```

> [!oneline] In one sentence
> Combinational circuits have outputs that depend only on present inputs, and standard blocks include adders, multiplexers, demultiplexers, encoders, decoders and comparators.

## The big ideas
- **Half adder**: sum = A ⊕ B, carry = AB. **Full adder** adds a carry-in too.
- **Ripple-carry adder** chains full adders; **carry look-ahead** is faster.
- **Multiplexer**: selects one of many inputs onto one output using select lines (2ⁿ inputs for n select lines).
- **Demultiplexer/decoder**: routes one input to one of many outputs.
- **Encoder**: turns one active input into a binary code; **priority encoder** chooses the highest.
- **7-segment decoder** drives displays.

## Common mistakes
- Thinking combinational circuits have memory.
- Getting the number of select lines wrong (n lines → 2ⁿ inputs).

> [!pagefoot]
> [[151 Source Notes|← Source notes]] [[151 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
