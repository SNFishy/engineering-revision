---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 155
page: "paper"
paper: "ER155"
marks: 30
type: "paper"
markscheme: "155 Mark Scheme"
chapters: [155]
tags: ["oc/paper", "oc/ch155"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 155"]]})
```

> [!tabs]
> [[155 Source Notes|Source]] [[155 Simple Notes|Simple]] [[155 Trainers|Trainers]] [[155 Derivations|Derivs]] [[155 Flashcards|Flashcards]] [[155 Practice Questions|Questions]] **Paper** [[155 Definitions|Defs]] [[155 Equations|Eqns]] [[154 Exam Paper|◀ 154]] [[156 Exam Paper|156 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/155 Digital-analog Conversion/155 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER155 · EngRev practice paper
> **Chapter 155: Digital-analog Conversion**
> Time allowed: **40 min** · Total: **30 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[155 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/155 Digital-analog Conversion/155 Exam Paper.md", "code": "ER155", "mins": 40, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 6], [8, 6], [9, 6], [10, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/155 Digital-analog Conversion/155 Exam Paper.md", "ms": "01 Chapters/155 Digital-analog Conversion/155 Mark Scheme.md", "code": "ER155", "marks": 30})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> Aliasing is prevented by…

> [!mcq|c2]
> - **A** an anti-aliasing low-pass filter before the ADC
> - **B** a high-pass filter after
> - **C** more bits
> - **D** a faster CPU

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> The resolution of an n-bit ADC is…

> [!mcq|c2]
> - **A** full scale / 2ⁿ
> - **B** full scale × n
> - **C** 2n
> - **D** n/full scale

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A flash ADC is…

> [!mcq|c2]
> - **A** the fastest, using a comparator per level
> - **B** the slowest
> - **C** single-comparator
> - **D** only 1-bit

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> The Nyquist rate requires sampling at…

> [!mcq|c2]
> - **A** more than twice the highest frequency
> - **B** the same frequency
> - **C** half the frequency
> - **D** 10 Hz

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> A successive-approximation ADC…

> [!mcq|c2]
> - **A** tests each bit from MSB down
> - **B** counts up from zero every time
> - **C** uses no DAC
> - **D** is the slowest type

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> An R-2R ladder is a type of…

> [!mcq|c2]
> - **A** DAC
> - **B** ADC
> - **C** counter
> - **D** memory

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">7</span> Answer all parts.

<span class="xp">(a)</span> Step size of a 8-bit ADC with 10 V full scale (mV)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Minimum sampling rate for a 15 kHz signal (kHz)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 12-bit DAC with 5 V reference. Output for code 824? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">8</span> Answer all parts.

<span class="xp">(a)</span> 10-bit ADC, 3.3 V full scale. Output code (decimal) for 1.75 V? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 10-bit ADC, 5 V full scale. Output code (decimal) for 0.95 V? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 8-bit DAC with 5 V reference. Output for code 42? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">9</span> Answer all parts.

<span class="xp">(a)</span> 10-bit DAC with 3.3 V reference. Output for code 304? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Minimum sampling rate for a 20 kHz signal (kHz)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Minimum sampling rate for a 8 kHz signal (kHz)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">10</span> Answer all parts.

<span class="xp">(a)</span> 8-bit DAC with 10 V reference. Output for code 251? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 8-bit DAC with 3.3 V reference. Output for code 87? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Step size of a 12-bit ADC with 5 V full scale (mV)? <span class="xm">[2]</span>
> [!answerlines|3]
>
