---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 154
page: "paper"
paper: "ER154"
marks: 32
type: "paper"
markscheme: "154 Mark Scheme"
chapters: [154]
tags: ["oc/paper", "oc/ch154"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 154"]]})
```

> [!tabs]
> [[154 Source Notes|Source]] [[154 Simple Notes|Simple]] [[154 Trainers|Trainers]] [[154 Derivations|Derivs]] [[154 Flashcards|Flashcards]] [[154 Practice Questions|Questions]] **Paper** [[154 Definitions|Defs]] [[154 Equations|Eqns]] [[153 Exam Paper|◀ 153]] [[155 Exam Paper|155 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/154 Shift Registers/154 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER154 · EngRev practice paper
> **Chapter 154: Shift Registers**
> Time allowed: **45 min** · Total: **32 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[154 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/154 Shift Registers/154 Exam Paper.md", "code": "ER154", "mins": 45, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 6], [10, 6], [11, 6], [12, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/154 Shift Registers/154 Exam Paper.md", "ms": "01 Chapters/154 Shift Registers/154 Mark Scheme.md", "code": "ER154", "marks": 32})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> A 555 timer in astable mode produces…

> [!mcq|c2]
> - **A** a continuous square wave
> - **B** one pulse
> - **C** DC
> - **D** a sine wave

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A ripple counter's main drawback is…

> [!mcq|c2]
> - **A** propagation delay adding up through stages
> - **B** it can't count
> - **C** it needs no clock
> - **D** it uses too few flip-flops

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A flip-flop stores…

> [!mcq|c2]
> - **A** one bit
> - **B** one byte
> - **C** an analogue voltage
> - **D** nothing

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> A shift register moves data…

> [!mcq|c2]
> - **A** one position per clock pulse
> - **B** randomly
> - **C** only at power-up
> - **D** two bits at once always

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> An SR latch's invalid state is…

> [!mcq|c2]
> - **A** S = 1 and R = 1 (for a NOR latch)
> - **B** S = 0, R = 0
> - **C** S = 1, R = 0
> - **D** S = 0, R = 1

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A mod-10 counter counts…

> [!mcq|c2]
> - **A** 0 to 9 then resets
> - **B** 0 to 10
> - **C** 0 to 15
> - **D** in tens

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> A D flip-flop copies D to Q…

> [!mcq|c2]
> - **A** on the clock edge
> - **B** continuously
> - **C** never
> - **D** when Q is 1

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> A JK flip-flop with J = K = 1…

> [!mcq|c2]
> - **A** toggles on each clock
> - **B** resets
> - **C** sets
> - **D** holds

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">9</span> Answer all parts.

<span class="xp">(a)</span> A 4500 Hz clock drives a 2-stage binary ripple counter. Frequency at the last output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 4100 Hz clock drives a 5-stage binary ripple counter. Frequency at the last output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Highest count of a 4-bit binary counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">10</span> Answer all parts.

<span class="xp">(a)</span> A 1500 Hz clock drives a 5-stage binary ripple counter. Frequency at the last output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Minimum number of flip-flops for a mod-46 counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Highest count of a 2-bit binary counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">11</span> Answer all parts.

<span class="xp">(a)</span> A 3700 Hz clock drives a 2-stage binary ripple counter. Frequency at the last output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Minimum number of flip-flops for a mod-14 counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Highest count of a 6-bit binary counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> Minimum number of flip-flops for a mod-96 counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Highest count of a 12-bit binary counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 1800 Hz clock drives a 7-stage binary ripple counter. Frequency at the last output? <span class="xm">[2]</span>
> [!answerlines|3]
>
