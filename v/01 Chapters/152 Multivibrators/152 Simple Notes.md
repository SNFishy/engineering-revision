---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 152
page: "simple"
field: "digital"
tags: ["oc/ch152", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 152"]]})
```

> [!tabs]
> [[152 Source Notes|Source]] **Simple** [[152 Trainers|Trainers]] [[152 Derivations|Derivs]] [[152 Flashcards|Flashcards]] [[152 Practice Questions|Questions]] [[152 Exam Paper|Paper]] [[152 Definitions|Defs]] [[152 Equations|Eqns]] [[151 Simple Notes|◀ 151]] [[153 Simple Notes|153 ▶]]

# 152 · Multivibrators (simple)

> [!lede]
> Notes for chapter 152 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 152, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 152, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 152})
```

> [!oneline] In one sentence
> Multivibrators are circuits with two states: bistables (latches and flip-flops) store a bit, monostables give one timed pulse, and astables oscillate continuously as clocks.

## The big ideas
- **Bistable**: two stable states; SR latch, D latch, JK and D flip-flops.
- **SR latch**: S sets, R resets; S = R = 1 is not allowed (for NOR type).
- **D flip-flop**: copies D to Q on the clock edge; edge-triggered.
- **JK flip-flop**: J = K = 1 toggles; no invalid state. **T flip-flop** toggles.
- **Monostable**: one stable state; a trigger gives a pulse of fixed width (e.g. 555, t = 1.1RC).
- **Astable**: no stable state; free-running clock (555, f ≈ 1.44/((R₁ + 2R₂)C)).

## Common mistakes
- Using S = R = 1 on an SR latch.
- Mixing level-triggered latches and edge-triggered flip-flops.

## What multivibrators are
**Multivibrators** are circuits with two states that switch between them. They come in three types, depending on how many states are stable:
- **Bistable**: two stable states; stays in one until triggered to switch. This is a **latch** or **flip-flop**, the basic memory element.
- **Monostable**: one stable state; when triggered, it switches to the other state for a fixed time and then returns. Used for timing pulses (a "one-shot").
- **Astable**: no stable states; it switches back and forth continuously, producing a square wave. Used as clocks and oscillators.

## Latches
The simplest bistable is the **SR latch** (set-reset), made from two cross-coupled NOR or NAND gates. Setting it makes the output 1; resetting makes it 0; and with neither input active, it remembers its state. The invalid condition (both set and reset at once) must be avoided. A **gated** or **D latch** adds an enable input and a single data input, avoiding the invalid state.

## Flip-flops
**Flip-flops** are edge-triggered: they change state only at the moment the **clock** signal changes (on the rising or falling edge), not while it is high. This makes synchronous systems reliable.
- **D flip-flop**: captures the data input at the clock edge. The basic storage element in registers.
- **JK flip-flop**: like SR but with J = K = 1 causing the output to **toggle**.
- **T flip-flop**: toggles on each clock edge when T = 1, used in counters.
Flip-flops have **setup** and **hold times**: the data must be stable briefly before and after the clock edge.

## The 555 timer
The **555 timer** IC is a popular way to make monostable and astable circuits. In astable mode, the frequency is about f = 1.44/((R₁ + 2R₂)C).

*Worked example.* With R₁ = 1 kΩ, R₂ = 10 kΩ and C = 10 µF, f = 1.44/(21,000 × 0.00001) ≈ 6.9 Hz.

## Uses
Multivibrators provide clock signals, debounce switches, generate timing pulses, divide frequencies and store data, making them central to all sequential logic.

> [!summary]- Key points from the book
> - A bistable multivibrator is one with two stable output states.
> - In a bistable multivibrator, the condition of Q=1 and not-Q=0 is defined as set. A condition of Q=0 and not-Q=1 is conversely defined as reset. If Q and not-Q happen to be forced to the same state (both 0 or both 1), that state is referred to as invalid.
> - In an S-R latch, activation of the S input sets the circuit, while activation of the R input resets the circuit. If both S and R inputs are activated simultaneously, the circuit will be in an invalid condition.
> - A race condition is a state in a sequential system where two mutually-exclusive events are simultaneously initiated by a single cause.
> - The enable input on a multivibrator must be activated for either S or R inputs to have any effect on the output state.
> - This enable input is sometimes labeled ”E”, and other times as ”EN”.
> - A D latch is like an S-R latch with only one input: the ”D” input. Activating the D input sets the circuit, and de-activating the D input resets the circuit. Of course, this is only if the enable input (E) is activated as well. Otherwise, the output(s) will be latched, unresponsive to the state of the D input.
> - D latches can be used as 1-bit memory circuits, storing either a ”high” or a ”low” state when disabled, and ”reading” new data from the D input when enabled.
> - A flip-flop is a latch circuit with a ”pulse detector” circuit connected to the enable (E) input, so that it is enabled only for a brief moment on either the rising or falling edge of a clock pulse.
> - Pulse detector circuits may be made from time-delay relays for ladder logic applications, or from semiconductor gates (exploiting the phenomenon of propagation delay).
> - A J-K flip-flop is nothing more than an S-R flip-flop with an added layer of feedback. This feedback selectively enables one of the two set/reset inputs so that they cannot both carry an active signal to the multivibrator circuit, thus eliminating the invalid condition.
> - When both J and K inputs are activated, and the clock input is pulsed, the outputs (Q and not-Q) will swap states. That is, the circuit will toggle from a set state to a reset state, or vice versa.
> - Asynchronous inputs on a flip-flop have control over the outputs (Q and not-Q) regardless of clock input status.
> - These inputs are called the preset (PRE) and clear (CLR). The preset input drives the flip-flop to a set state while the clear input drives it to a reset state.
> - It is possible to drive the outputs of a J-K flip-flop to an invalid condition using the asynchronous inputs, because all feedback within the multivibrator circuit is overridden.
> - A monostable multivibrator has only one stable output state. The other output state can only be maintained temporarily.
> - Monostable multivibrators, sometimes called one-shots, come in two basic varieties: retriggerable and nonretriggerable.
> - One-shot circuits with very short time settings may be used to debounce the ”dirty” signals created by mechanical switch contacts.

> [!pagefoot]
> [[152 Source Notes|← Source notes]] [[152 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
