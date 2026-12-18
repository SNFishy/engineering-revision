---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 158
page: "simple"
field: "digital"
tags: ["oc/ch158", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 158"]]})
```

> [!tabs]
> [[158 Source Notes|Source]] **Simple** [[158 Trainers|Trainers]] [[158 Derivations|Derivs]] [[158 Flashcards|Flashcards]] [[158 Practice Questions|Questions]] [[158 Exam Paper|Paper]] [[158 Definitions|Defs]] [[158 Equations|Eqns]] [[157 Simple Notes|◀ 157]] [[159 Simple Notes|159 ▶]]

# 158 · Principles of Digital Computing (simple)

> [!lede]
> Notes for chapter 158 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 158, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 158, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 158})
```

> [!oneline] In one sentence
> A computer fetches, decodes and executes instructions stored in memory, using a CPU with an ALU, registers and a control unit connected by address, data and control buses.

## The big ideas
- **Stored program** (von Neumann): instructions and data share memory.
- **CPU parts**: ALU (arithmetic and logic), registers, control unit, program counter.
- **Fetch–decode–execute cycle** repeats for each instruction.
- **Buses**: address (where), data (what), control (read/write, clock).
- **Look-up tables** in memory can replace logic.
- **Microcontrollers** put CPU, memory and I/O on one chip.

## Common mistakes
- Confusing the address bus with the data bus.
- Thinking the program counter holds data rather than the next instruction's address.

## What a computer does
A digital computer follows a **program**, a sequence of instructions stored in memory, to process data. At its heart is the **central processing unit (CPU)**, which repeatedly **fetches** an instruction from memory, **decodes** it, and **executes** it. This fetch–decode–execute cycle runs billions of times a second in modern processors.

## Inside the CPU
- The **arithmetic logic unit (ALU)** performs arithmetic (addition, subtraction) and logic operations (AND, OR, comparisons).
- **Registers** are small, very fast storage locations inside the CPU, including the **program counter** (address of the next instruction), the **instruction register**, and general-purpose registers.
- The **control unit** decodes instructions and generates the signals that make the ALU, registers and memory work together.
- **Status flags** record results like zero, negative, carry and overflow, used for decisions.

## Buses
The CPU communicates with memory and input/output devices over **buses**: the **address bus** (which location), the **data bus** (the data itself) and the **control bus** (read, write and timing signals). The width of the data bus affects how much data moves at once.

## Stored-program concept
In the **von Neumann** architecture, programs and data share the same memory, so a computer can be reprogrammed simply by loading different instructions. The **Harvard** architecture uses separate memories for instructions and data, allowing both to be accessed at once; many microcontrollers use it.

## Instructions and programming
Each instruction is a binary code (**machine code**) specifying an operation and its operands. **Assembly language** gives these codes readable names. **High-level languages** like C and Python are translated into machine code by compilers or interpreters, letting programmers work without thinking about individual instructions.

## Microcontrollers and beyond
A **microcontroller** puts a CPU, memory and input/output peripherals (timers, ADCs, communication ports) on a single chip. Microcontrollers are embedded in appliances, cars, toys and industrial equipment, controlling them with simple programs. Modern processors add pipelining, multiple cores and caches to work faster, but all rest on the same basic principles.

> [!pagefoot]
> [[158 Source Notes|← Source notes]] [[158 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
