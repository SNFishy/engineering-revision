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

## Combinational logic
**Combinational logic** circuits produce outputs that depend only on the current inputs, with no memory of the past. They are built from gates and perform functions like arithmetic, selecting data, encoding and decoding. They are the counterpart of sequential circuits, which have memory.

## Adders
- A **half adder** adds two bits, giving a **sum** (A XOR B) and a **carry** (A AND B).
- A **full adder** adds two bits plus a carry-in from the previous stage, giving a sum and a carry-out.
- Chaining full adders makes a **ripple-carry adder** for multi-bit numbers. It is simple but slow, since each carry must wait for the previous one. **Carry-lookahead** adders compute carries in parallel to speed this up.

## Multiplexers and demultiplexers
A **multiplexer** (MUX) selects one of several inputs and passes it to a single output, controlled by select lines: with n select lines, it can choose from 2ⁿ inputs. It acts like a digital rotary switch. A **demultiplexer** does the opposite, sending one input to one of several outputs. Multiplexers are used to share data lines and can implement any logic function.

## Encoders and decoders
A **decoder** activates one of 2ⁿ outputs depending on an n-bit input code; it is used to select memory chips or drive displays. A **seven-segment decoder** converts a BCD digit to the segments needed to display it. An **encoder** does the reverse: it outputs the binary code of whichever input is active. A **priority encoder** outputs the code of the highest-priority active input when several are active at once.

## Comparators and parity
A **magnitude comparator** compares two binary numbers and indicates whether A > B, A = B or A < B. **Parity generators** add a bit to make the number of 1s even (or odd), and **parity checkers** detect single-bit errors in transmitted data.

## Design approach
Combinational circuits are designed by writing a truth table, deriving Boolean expressions, simplifying them with algebra or K-maps, and implementing them with gates, or more often today, with programmable logic or standard chips.

> [!pagefoot]
> [[151 Source Notes|← Source notes]] [[151 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
