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
