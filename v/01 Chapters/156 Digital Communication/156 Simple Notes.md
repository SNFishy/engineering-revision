---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 156
page: "simple"
field: "digital"
tags: ["oc/ch156", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 156"]]})
```

> [!tabs]
> [[156 Source Notes|Source]] **Simple** [[156 Trainers|Trainers]] [[156 Derivations|Derivs]] [[156 Flashcards|Flashcards]] [[156 Practice Questions|Questions]] [[156 Exam Paper|Paper]] [[156 Definitions|Defs]] [[156 Equations|Eqns]] [[155 Simple Notes|◀ 155]] [[157 Simple Notes|157 ▶]]

# 156 · Digital Communication (simple)

> [!lede]
> Notes for chapter 156 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 156, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 156, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 156})
```

> [!oneline] In one sentence
> Digital communication sends bits between devices, serially or in parallel, using agreed baud rates, framing, error checking and physical standards such as RS-232, RS-485, Ethernet and fibre.

## The big ideas
- **Serial** (one wire pair, cheaper, longer) vs **parallel** (many wires, short distances).
- **Asynchronous serial**: start bit, data bits, optional parity, stop bit(s); both ends agree the baud rate.
- **Synchronous** links share a clock.
- **Error detection**: parity bits, checksums, CRC.
- **Physical layers**: RS-232 (single-ended, short), RS-485 (differential, long, multidrop), Ethernet, fibre optics (immune to EMI).
- **Network topologies**: bus, star, ring.

## Common mistakes
- Mismatched baud rate or framing settings.
- Thinking parity can correct errors (it only detects odd numbers of bit errors).

> [!pagefoot]
> [[156 Source Notes|← Source notes]] [[156 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
