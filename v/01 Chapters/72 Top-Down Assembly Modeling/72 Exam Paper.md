---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 72
page: "paper"
paper: "ER72"
marks: 37
type: "paper"
markscheme: "72 Mark Scheme"
chapters: [72]
tags: ["oc/paper", "oc/ch72"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 72"]]})
```

> [!tabs]
> [[72 Source Notes|Source]] [[72 Simple Notes|Simple]] [[72 Trainers|Trainers]] [[72 Derivations|Derivs]] [[72 Flashcards|Flashcards]] [[72 Practice Questions|Questions]] **Paper** [[72 Definitions|Defs]] [[72 Equations|Eqns]] [[71 Exam Paper|◀ 71]] [[73 Exam Paper|73 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/72 Top-Down Assembly Modeling/72 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER72 · EngRev practice paper
> **Chapter 72: Top-Down Assembly Modeling**
> Time allowed: **50 min** · Total: **37 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[72 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/72 Top-Down Assembly Modeling/72 Exam Paper.md", "code": "ER72", "mins": 50, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 2], [13, 6], [14, 6], [15, 6], [16, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/72 Top-Down Assembly Modeling/72 Exam Paper.md", "ms": "01 Chapters/72 Top-Down Assembly Modeling/72 Mark Scheme.md", "code": "ER72", "marks": 37})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> Designing a guard directly inside an assembly is:

> [!mcq|c2]
> - **A** bottom-up
> - **B** top-down
> - **C** reverse engineering
> - **D** simulation

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> Geometry is copied from a neighbouring part using:

> [!mcq|c2]
> - **A** Mirror Entities
> - **B** Convert Entities
> - **C** Trim
> - **D** Offset

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A risk of top-down modelling is:

> [!mcq|c2]
> - **A** parts never update
> - **B** broken or circular external references
> - **C** no mates allowed
> - **D** larger screws

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> NJIT principle 2 is…

> [!mcq|c2]
> - **A** Constraint discipline over sketching speed
> - **B** Fewer features over more
> - **C** Imperial over metric
> - **D** Assemblies over parts

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> To keep a hole centred on a plate whatever its size, you should…

> [!mcq|c2]
> - **A** Dimension or relate it to the plate's centre / midpoints
> - **B** Place it by eye
> - **C** Dimension it from one edge only
> - **D** Use a fixed relation

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A 'flexing' test of a model means…

> [!mcq|c2]
> - **A** Changing key dimensions to see it rebuild correctly
> - **B** Bending the 3D print
> - **C** Running FEA
> - **D** Exporting to STL

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> NJIT principle 1 is…

> [!mcq|c2]
> - **A** Design intent over geometry creation
> - **B** Speed over accuracy
> - **C** Surfaces over solids
> - **D** Rendering over drawings

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> NJIT principle 3 is…

> [!mcq|c2]
> - **A** System-level thinking over isolated parts
> - **B** Parts over assemblies
> - **C** Drafting over modelling
> - **D** Mesh over B-rep

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Mirror or pattern features instead of copying sketches because…

> [!mcq|c2]
> - **A** Changes to the seed update every copy
> - **B** It is the only way
> - **C** It reduces mass
> - **D** It avoids drawings

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> Why sketch on the standard Front/Top/Right planes or reference planes rather than on model faces?

> [!mcq|c2]
> - **A** Fewer broken references when faces change
> - **B** Faces are not allowed
> - **C** It renders faster
> - **D** It sets the material

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> Which order is usually most robust?

> [!mcq|c2]
> - **A** Main body, then cuts, then fillets and chamfers last
> - **B** Fillets first
> - **C** Cosmetic features first
> - **D** Holes before the body

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> Compare bottom-up and top-down approaches. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> Equations: "Width" = "Length"/2 + 10. Length = 110 mm. Width? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Equation: "Holes" = int(("Length" − 20)/20) + 1. Length = 190 mm. Number of holes? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Global variable T = 3. Equations: outer = 70, inner = outer − 2*T. Inner size? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> Global variable T = 2. Equations: outer = 220, inner = outer − 2*T. Inner size? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Global variable T = 3. Equations: outer = 140, inner = outer − 2*T. Inner size? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Equations: "Width" = "Length"/2 + 10. Length = 120 mm. Width? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> Answer all parts.

<span class="xp">(a)</span> Equations: "Width" = "Length"/2 + 10. Length = 80 mm. Width? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Equations: "Width" = "Length"/2 + 10. Length = 220 mm. Width? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Equation: "Holes" = int(("Length" − 20)/40) + 1. Length = 170 mm. Number of holes? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> Equation: "Holes" = int(("Length" − 20)/30) + 1. Length = 170 mm. Number of holes? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Equation: "Holes" = int(("Length" − 20)/40) + 1. Length = 230 mm. Number of holes? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Equation: "Holes" = int(("Length" − 20)/25) + 1. Length = 140 mm. Number of holes? <span class="xm">[2]</span>
> [!answerlines|3]
>
