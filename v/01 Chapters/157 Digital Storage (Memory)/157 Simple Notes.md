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

## Why memory
Digital systems need to store data and programs. Memory comes in many types, trading off speed, cost, capacity and whether data survives without power.

## Volatile memory
**Volatile** memory loses its data when power is removed.
- **SRAM** (static RAM) stores each bit in a flip-flop (several transistors). It's very fast and doesn't need refreshing, but it's expensive and takes more space. It's used for processor caches.
- **DRAM** (dynamic RAM) stores each bit as charge on a tiny capacitor. It's dense and cheap, but the charge leaks away, so it must be **refreshed** thousands of times a second. It's used for main memory in computers.

## Non-volatile memory
**Non-volatile** memory keeps data without power.
- **ROM** (read-only memory) is programmed during manufacture.
- **PROM** can be programmed once by the user.
- **EPROM** can be erased with ultraviolet light and reprogrammed.
- **EEPROM** can be erased and rewritten electrically, byte by byte.
- **Flash memory** is a type of EEPROM erased in blocks, which makes it dense and cheap; it's used in USB drives, SSDs and phones. Flash cells wear out after many write cycles, so controllers spread writes evenly (**wear levelling**).

## Organisation
Memory is organised as many locations, each with an **address**. With n address lines, 2ⁿ locations can be selected. A memory with 16 address lines and 8 data lines stores 65,536 bytes (64 KB). Decoders select the right location, and control lines choose between reading and writing.

## The memory hierarchy
Computers use a **hierarchy**: small, very fast registers and cache close to the processor; larger, slower main memory (DRAM); and much larger, slower storage (SSD or hard disk). Programs tend to reuse nearby data, so caches hold recently used data, making the whole system seem nearly as fast as the fastest memory.

## Magnetic and optical storage
**Hard disk drives** store data magnetically on spinning platters, and **optical discs** (CD, DVD) use pits read by a laser. These offer large, cheap capacity but are slower than solid-state memory and have moving parts.

> [!pagefoot]
> [[157 Source Notes|← Source notes]] [[157 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
