---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 153
page: "simple"
field: "digital"
tags: ["oc/ch153", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 153"]]})
```

> [!tabs]
> [[153 Source Notes|Source]] **Simple** [[153 Trainers|Trainers]] [[153 Derivations|Derivs]] [[153 Flashcards|Flashcards]] [[153 Practice Questions|Questions]] [[153 Exam Paper|Paper]] [[153 Definitions|Defs]] [[153 Equations|Eqns]] [[152 Simple Notes|◀ 152]] [[154 Simple Notes|154 ▶]]

# 153 · Sequential Circuits (simple)

> [!lede]
> Notes for chapter 153 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 153, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 153, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 153})
```

> [!oneline] In one sentence
> Sequential circuits have memory, so outputs depend on past inputs, and counters built from flip-flops count clock pulses either asynchronously (ripple) or synchronously.

## The big ideas
- **Ripple counter**: each flip-flop clocks the next; simple but has delays and glitches.
- **Synchronous counter**: all flip-flops share the clock; faster and cleaner.
- **Modulus**: a mod-N counter has N states; n flip-flops count up to 2ⁿ.
- **Up/down counters**, **decade (BCD) counters**, **ring** and **Johnson** counters.
- **Frequency division**: each toggle flip-flop halves the frequency.
- **State machines** (Moore, Mealy) generalise counters.

## Common mistakes
- Forgetting that a ripple counter's outputs don't change together.
- Thinking n flip-flops give n states (they give 2ⁿ).

## Sequential circuits
**Sequential circuits** have memory: their outputs depend on both the current inputs and their past history (their **state**). They are built from flip-flops plus combinational logic. Counters, shift registers, and the control units in processors are all sequential circuits.

## Synchronous and asynchronous
In **asynchronous** circuits, flip-flops change state at different times as signals ripple through. In **synchronous** circuits, all flip-flops share a common clock and change state together on its edge. Synchronous design is more predictable and is used for almost all complex systems.

## Counters
- An **asynchronous (ripple) counter** chains toggle flip-flops so each one's output clocks the next. Each stage divides the frequency by two. It's simple, but the delays add up, causing brief incorrect outputs (glitches) while the count ripples through.
- A **synchronous counter** clocks all flip-flops together, with logic deciding which should toggle. It's faster and glitch-free.
- **Up/down counters** count in either direction; **modulus-N counters** reset after N counts (for example, a decade counter counts 0–9).

*Worked example.* A 4-bit binary counter counts from 0 to 15 (2⁴ − 1) and then rolls over. With a 1 kHz clock, the last flip-flop's output is 1 kHz ÷ 16 = 62.5 Hz.

## State machines
A **finite state machine (FSM)** is a general sequential circuit that moves between a fixed set of states according to its inputs. It is designed using a **state diagram** (circles for states, arrows for transitions) and a **state table**. In a **Moore machine**, the outputs depend only on the state; in a **Mealy machine**, they depend on the state and the inputs. Traffic lights, vending machines and communication protocols are all FSMs.

## Timing issues
Sequential circuits must respect setup and hold times, and the clock must be slow enough for signals to propagate through the logic between flip-flops. Inputs from the outside world, which are not synchronised to the clock, can cause **metastability**, so they are passed through synchroniser flip-flops first.

> [!summary]- Key points from the book
> - Binary count sequences follow a pattern of octave frequency division: the frequency of oscillation for each bit, from LSB to MSB, follows a divide-by-two pattern. In other words, the LSB will oscillate at the highest frequency, followed by the next bit at one-half the LSB’s frequency, and the next bit at one-half the frequency of the bit before it, etc.
> - Circuits may be built that ”count” in a binary sequence, using J-K flip-flops set up in the ”toggle” mode.
> - An ”up” counter may be made by connecting the clock inputs of positive-edge triggered J-K flip-flops to the Q’ outputs of the preceding flip-flops. Another way is to use negativeedge triggered flip-flops, connecting the clock inputs to the Q outputs of the preceding flip-flops. In either case, the J and K inputs of all flip-flops are connected to Vcc or Vdd so as to always be ”high.”
> - Counter circuits made from cascaded J-K flip-flops where each clock input receives its pulses from the output of the previous flip-flop invariably exhibit a ripple effect, where false output counts are generated between some steps of the count sequence. These types of counter circuits are called asynchronous counters, or ripple counters.
> - A Sequential Logic function has a ”memory” feature and takes into account past inputs in order to decide on the output.
> - The Finite State Machine is an abstract mathematical model of a sequential logic function. It has finite inputs, outputs and number of states.
> - FSMs are implemented in real-life circuits through the use of Flip Flops
> - The implementation procedure needs a specific order of steps (algorithm), in order to be carried out.

> [!pagefoot]
> [[153 Source Notes|← Source notes]] [[153 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
