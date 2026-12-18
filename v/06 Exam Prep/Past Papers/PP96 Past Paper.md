---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
page: "paper"
paper: "PP96"
marks: 28
type: "paper"
markscheme: "PP96 Mark Scheme"
chapters: [145, 147, 148, 152, 153, 154, 155, 157]
tags: ["oc/paper"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [null, "PP96"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/Past Papers/PP96 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] PP96 · EngRev practice paper
> **Digital & Logic · Past Paper 8**
> Time allowed: **0 h 45 min** · Total: **28 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - Show your working in calculations and give units.
> - You may use a calculator and the [[Engineering Data Sheet]].
>
> When you finish, mark it with [[PP96 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "06 Exam Prep/Past Papers/PP96 Past Paper.md", "code": "PP96", "mins": 45, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 6], [12, 6], [13, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "06 Exam Prep/Past Papers/PP96 Past Paper.md", "ms": "06 Exam Prep/Past Papers/PP96 Mark Scheme.md", "code": "PP96", "marks": 28})
```

## Section A

You should spend a maximum of 15 minutes on this section.

<span class="xq">1</span> Switch bounce is…

> [!mcq|c2]
> - **A** rapid on-off chatter as contacts close
> - **B** the switch breaking
> - **C** a slow switch
> - **D** noise in relays only

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A parity bit detects…

> [!mcq|c2]
> - **A** single-bit errors
> - **B** all errors
> - **C** no errors
> - **D** lost packets

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A flash ADC is…

> [!mcq|c2]
> - **A** the fastest, using a comparator per level
> - **B** the slowest
> - **C** single-comparator
> - **D** only 1-bit

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> An open-collector output…

> [!mcq|c2]
> - **A** can only pull low; it needs a pull-up resistor
> - **B** can only pull high
> - **C** is always high
> - **D** is tri-state

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> An SR latch's invalid state is…

> [!mcq|c2]
> - **A** S = 1 and R = 1 (for a NOR latch)
> - **B** S = 0, R = 0
> - **C** S = 1, R = 0
> - **D** S = 0, R = 1

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A shift register moves data…

> [!mcq|c2]
> - **A** one position per clock pulse
> - **B** randomly
> - **C** only at power-up
> - **D** two bits at once always

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> A 555 timer in astable mode produces…

> [!mcq|c2]
> - **A** a continuous square wave
> - **B** one pulse
> - **C** DC
> - **D** a sine wave

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> A D flip-flop copies D to Q…

> [!mcq|c2]
> - **A** on the clock edge
> - **B** continuously
> - **C** never
> - **D** when Q is 1

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> RAM is…

> [!mcq|c2]
> - **A** volatile read/write memory
> - **B** permanent memory
> - **C** read-only
> - **D** magnetic tape

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> A time-delay relay with TON behaviour…

> [!mcq|c2]
> - **A** closes its contact after a delay when energised
> - **B** opens instantly
> - **C** never closes
> - **D** counts pulses

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">11</span> This question is about sequential circuits. <span class="xch">ch 153</span>

<span class="xp">(a)</span> A 4700 Hz clock drives a 6-stage binary ripple counter. Frequency at the last output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 2100 Hz clock drives a 2-stage binary ripple counter. Frequency at the last output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Highest count of a 8-bit binary counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> This question is about shift registers. <span class="xch">ch 154</span>

<span class="xp">(a)</span> A 3700 Hz clock drives a 2-stage binary ripple counter. Frequency at the last output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Highest count of a 2-bit binary counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Minimum number of flip-flops for a mod-46 counter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> This question is about digital-analog conversion. <span class="xch">ch 155</span>

<span class="xp">(a)</span> 8-bit DAC with 5 V reference. Output for code 42? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Step size of a 8-bit ADC with 10 V full scale (mV)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Minimum sampling rate for a 15 kHz signal (kHz)? <span class="xm">[2]</span>
> [!answerlines|3]
>
