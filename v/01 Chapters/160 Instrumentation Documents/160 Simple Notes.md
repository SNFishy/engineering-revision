---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 160
page: "simple"
field: "inst"
tags: ["oc/ch160", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 160"]]})
```

> [!tabs]
> [[160 Source Notes|Source]] **Simple** [[160 Trainers|Trainers]] [[160 Derivations|Derivs]] [[160 Flashcards|Flashcards]] [[160 Practice Questions|Questions]] [[160 Exam Paper|Paper]] [[160 Definitions|Defs]] [[160 Equations|Eqns]] [[159 Simple Notes|◀ 159]] [[161 Simple Notes|161 ▶]]

# 160 · Instrumentation Documents (simple)

> [!lede]
> Notes for chapter 160 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 160, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 160, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 160})
```

> [!oneline] In one sentence
> Instrumentation documents, especially P&IDs, loop diagrams and ISA tag letters, describe every instrument, signal and connection so a plant can be built, maintained and understood.

## The big ideas
- **Process flow diagram (PFD)**: main equipment and flows.
- **P&ID**: piping and instrumentation diagram showing every instrument and control loop.
- **ISA tags**: first letter is the measured variable (P, T, L, F), following letters are functions (I indicator, T transmitter, C controller, V valve). E.g. FIC = flow indicating controller.
- **Bubbles**: a circle in the field, a line through it means control-room panel, a square around it means DCS/shared display.
- **Loop diagrams** show wiring terminal by terminal.
- **Line types**: solid for process, dashed for electrical, crossed for pneumatic.

## Common mistakes
- Reading the first tag letter as a function.
- Mixing up signal line types.

## Why documentation matters
Instrumentation systems are complex, with hundreds or thousands of instruments. Standard documents let engineers and technicians understand, build, maintain and troubleshoot them. Being able to read these documents is a core skill.

## Process flow diagrams (PFDs)
A **PFD** shows the main process equipment (vessels, pumps, heat exchangers) and the main flows between them, with key operating conditions. It gives the big picture but shows little instrumentation.

## P&IDs
A **piping and instrumentation diagram (P&ID)** shows all the piping, equipment, valves and instruments, and how they connect. Instruments are drawn as circles (**bubbles**) with **tag numbers** inside. The tag letters tell you the function, following the ISA standard:
- the first letter is the measured variable (T temperature, P pressure, F flow, L level, A analysis),
- the following letters are the functions (T transmitter, I indicator, C controller, V valve, A alarm, S switch, E element).
So **TT** is a temperature transmitter, **FIC** a flow indicating controller, **LSH** a level switch high, and **PV** a pressure valve.

The bubble's style shows where the instrument is: a plain circle is in the field, a circle with a line through it is on the main control panel, and a circle in a square is a shared display in a DCS. Line types show signal types: dashed lines for electrical signals, lines with cross-hatches for pneumatic signals.

## Loop diagrams
A **loop diagram** shows every component and wire in a single control loop: terminals, cable numbers, junction boxes, power supplies and signal ranges. Technicians use them to troubleshoot specific loops.

## Other documents
- **Instrument index**: a list of every instrument with its tag, service and specifications.
- **Data sheets**: detailed specifications for each instrument (range, materials, connections).
- **Functional diagrams** and **cause-and-effect matrices** describe control and safety logic.

## Keeping documents current
Documents must be updated when changes are made in the field. Out-of-date documentation can lead to errors during maintenance, which can be dangerous.

> [!pagefoot]
> [[160 Source Notes|← Source notes]] [[160 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
