---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 149
page: "paper"
paper: "ER149"
marks: 32
type: "paper"
markscheme: "149 Mark Scheme"
chapters: [149]
tags: ["oc/paper", "oc/ch149"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 149"]]})
```

> [!tabs]
> [[149 Source Notes|Source]] [[149 Simple Notes|Simple]] [[149 Trainers|Trainers]] [[149 Derivations|Derivs]] [[149 Flashcards|Flashcards]] [[149 Practice Questions|Questions]] **Paper** [[149 Definitions|Defs]] [[149 Equations|Eqns]] [[148 Exam Paper|◀ 148]] [[150 Exam Paper|150 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/149 Boolean Algebra/149 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER149 · EngRev practice paper
> **Chapter 149: Boolean Algebra**
> Time allowed: **45 min** · Total: **32 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[149 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/149 Boolean Algebra/149 Exam Paper.md", "code": "ER149", "mins": 45, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 6], [10, 6], [11, 6], [12, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/149 Boolean Algebra/149 Exam Paper.md", "ms": "01 Chapters/149 Boolean Algebra/149 Mark Scheme.md", "code": "ER149", "marks": 32})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> K-map groups must contain…

> [!mcq|c2]
> - **A** a power of 2 cells (1, 2, 4, 8…)
> - **B** any number of cells
> - **C** exactly 3 cells
> - **D** odd numbers

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A + 1 in Boolean algebra equals…

> [!mcq|c2]
> - **A** 1
> - **B** A
> - **C** 0
> - **D** A + A

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A · A̅ equals…

> [!mcq|c2]
> - **A** 0
> - **B** 1
> - **C** A
> - **D** A̅

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Sum-of-products form is a…

> [!mcq|c2]
> - **A** set of AND terms ORed together
> - **B** set of OR terms ANDed together
> - **C** single gate
> - **D** truth table

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> De Morgan: NOT(A AND B) equals…

> [!mcq|c2]
> - **A** (NOT A) OR (NOT B)
> - **B** (NOT A) AND (NOT B)
> - **C** A OR B
> - **D** A AND B

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A 'don't care' cell can be treated as…

> [!mcq|c2]
> - **A** 0 or 1, whichever helps
> - **B** always 1
> - **C** always 0
> - **D** an error

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> A + AB simplifies to…

> [!mcq|c2]
> - **A** A
> - **B** B
> - **C** AB
> - **D** A + B

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> In a Karnaugh map, adjacent cells differ by…

> [!mcq|c2]
> - **A** one variable
> - **B** two variables
> - **C** nothing
> - **D** all variables

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">9</span> Answer all parts.

<span class="xp">(a)</span> Evaluate (A + B)·C̅ for A = 0, B = 0, C = 0. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Evaluate A̅·B + A·C for A = 0, B = 0, C = 1. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Evaluate (A·B)̅ + B·C for A = 1, B = 1, C = 0. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">10</span> Answer all parts.

<span class="xp">(a)</span> Evaluate A ⊕ B ⊕ C for A = 1, B = 1, C = 1. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Evaluate (A·B)̅ + B·C for A = 1, B = 0, C = 1. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Evaluate (A + B)·C̅ for A = 0, B = 0, C = 1. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">11</span> Answer all parts.

<span class="xp">(a)</span> Evaluate A̅·B + A·C for A = 1, B = 0, C = 0. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Evaluate A·(B + C̅) for A = 0, B = 0, C = 1. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Evaluate (A·B)̅ + B·C for A = 1, B = 0, C = 0. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> Evaluate (A + B)·C̅ for A = 1, B = 1, C = 0. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Evaluate (A + B)·C̅ for A = 1, B = 0, C = 1. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Evaluate A·(B + C̅) for A = 0, B = 1, C = 1. <span class="xm">[2]</span>
> [!answerlines|3]
>
