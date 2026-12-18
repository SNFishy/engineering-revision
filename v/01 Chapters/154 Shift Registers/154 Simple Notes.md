---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 154
page: "simple"
field: "digital"
tags: ["oc/ch154", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 154"]]})
```

> [!tabs]
> [[154 Source Notes|Source]] **Simple** [[154 Trainers|Trainers]] [[154 Derivations|Derivs]] [[154 Flashcards|Flashcards]] [[154 Practice Questions|Questions]] [[154 Exam Paper|Paper]] [[154 Definitions|Defs]] [[154 Equations|Eqns]] [[153 Simple Notes|◀ 153]] [[155 Simple Notes|155 ▶]]

# 154 · Shift Registers (simple)

> [!lede]
> Notes for chapter 154 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 154, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 154, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 154})
```

> [!oneline] In one sentence
> A shift register is a chain of flip-flops that moves data one place per clock, converting between serial and parallel and forming delays, ring counters and serial links.

## The big ideas
- **SISO, SIPO, PISO, PIPO**: serial or parallel in, serial or parallel out.
- **Serial-to-parallel** (SIPO) receives serial data; **parallel-to-serial** (PISO) sends it.
- **Shift left** multiplies a binary number by 2; **shift right** divides by 2.
- **Ring counter**: output fed back to input, one bit circulates.
- **Uses**: UARTs, LED drivers (74HC595), delay lines.

## Common mistakes
- Confusing SIPO and PISO.
- Forgetting n clock pulses are needed to load n bits serially.

## What a shift register is
A **shift register** is a chain of flip-flops connected so that, on each clock pulse, the data moves one position along the chain. It stores data and can move it serially (one bit at a time) or in parallel (all bits at once).

## Types
Shift registers are classified by how data goes in and comes out:
- **SISO** (serial in, serial out): delays a bit stream by a set number of clock cycles.
- **SIPO** (serial in, parallel out): converts serial data to parallel, for example receiving data over a single wire and presenting it as a byte.
- **PISO** (parallel in, serial out): converts parallel data to serial for transmission.
- **PIPO** (parallel in, parallel out): stores a word of data.
**Universal shift registers** can shift left or right and load in parallel.

## Uses
Shift registers are used for serial communication (converting between parallel data inside a computer and serial data on a cable), expanding the outputs of a microcontroller (for example driving many LEDs with three wires), delays, and simple arithmetic: shifting left multiplies by two, shifting right divides by two.

*Worked example.* Loading 0011 (3) and shifting left one place gives 0110 (6); shifting left again gives 1100 (12).

## Ring and Johnson counters
Connecting a shift register's output back to its input creates a counter. A **ring counter** circulates a single 1 around the register, giving n states for n flip-flops, each with one output active, which is useful for sequencing. A **Johnson counter** feeds back the inverted output, giving 2n states with simple decoding.

## Linear feedback shift registers
An **LFSR** feeds back XOR combinations of certain bits to the input, producing long pseudo-random sequences. LFSRs are used for test pattern generation, error detection (CRC checks), and scrambling data in communications.

> [!pagefoot]
> [[154 Source Notes|← Source notes]] [[154 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
