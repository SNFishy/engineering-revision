---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 157
page: "simple"
field: "digital"
tags: ["oc/ch157", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 157"]]})
```

> [!tabs]
> [[157 Source Notes|Source]] **Simple** [[157 Trainers|Trainers]] [[157 Derivations|Derivs]] [[157 Flashcards|Flashcards]] [[157 Practice Questions|Questions]] [[157 Exam Paper|Paper]] [[157 Definitions|Defs]] [[157 Equations|Eqns]] [[156 Simple Notes|◀ 156]] [[158 Simple Notes|158 ▶]]

# 157 · Digital Storage (Memory) (simple)

> [!lede]
> Notes for chapter 157 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 157, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 157, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 157})
```

> [!oneline] In one sentence
> Digital memory stores bits either volatilely (RAM, lost when power goes) or non-volatilely (ROM, EEPROM, flash), and is organised by address lines and data lines.

## The big ideas
- **Capacity**: 2ⁿ addresses for n address lines × word size.
- **SRAM**: flip-flop cells, fast, no refresh, used for cache. **DRAM**: capacitor cells, dense, needs refresh.
- **ROM family**: mask ROM, PROM, EPROM (UV erase), EEPROM (electrical, byte-wise), flash (block erase).
- **Volatile** memory loses data without power; **non-volatile** keeps it.
- **Access time** and endurance (write cycles) matter.

## Common mistakes
- Thinking DRAM keeps data without refresh.
- Forgetting flash has limited write cycles.

> [!pagefoot]
> [[157 Source Notes|← Source notes]] [[157 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
