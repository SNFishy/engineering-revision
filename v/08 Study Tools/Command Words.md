---
cssclasses: ["oc-wide", "oc-tool", "oc-site"]
tags: ["oc/lookup"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] **[[Look Up|Look Up]]** [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Look Up", "Look Up"], [null, "Command Words"]]})
```

> [!subnav]
> [[Look Up|Overview]] [[Spec Checklist|Spec]] [[Formula and Data Sheet|Data Sheet]] [[Data Book|Data Book]] [[Engineering Data Sheet|Exam Sheet]] [[Compare Tables|Compare]] [[Glossary|Glossary]] **Command Words** [[Units and Conversions|Units]]

# Command Words
> [!lede]
> What each command word in an engineering exam asks for, how the marks are given, and a model answer from this app's own mark schemes.

> [!why] How marks are given
> - **One ✓ = one mark.** Count your points against the marks in brackets.
> - **Method marks** are given for correct working even if the final number is wrong (**ecf**, error carried forward). Always show the formula, the substitution and units.
> - **/** means equally good alternatives. **ALLOW** lists other acceptable answers; numerical answers are usually allowed within 1%.
> - **Units and significant figures** matter: give 3 s.f. unless told otherwise, and always a unit.

> [!sec]- Calculate
> **Asks for:** a numerical answer with working.
> **Marks:** usually formula/substitution ✓, answer with unit ✓.
> **Model answer** (Ch 13): *A 6 m simply supported beam carries 30 kN at 2 m from A. Find R_B.* ΣM_A = 0: R_B × 6 = 30 × 2 ✓ ⇒ R_B = 10 kN ✓.

> [!sec]- Determine / Find
> **Asks for:** an answer that may need several steps or a method you choose (equations, graphs, iteration).
> **Model answer** (Ch 42): *2R arm L₁ = L₂ = 1 m reaches (1, 1).* cos θ₂ = 0 ⇒ θ₂ = 90° ✓; θ₁ = atan2(1,1) − atan2(1,1) = 0° ✓.

> [!sec]- Derive / Show that
> **Asks for:** a logical chain from given principles to the stated result. Every step must be shown; the final answer is given, so the marks are all for the working.
> **Model answer** (Ch 15): EI v'' = −P(L − x) ✓; integrate with v'(0) = 0 ✓; integrate with v(0) = 0 ✓; v(L) = −PL³/3EI ✓.

> [!sec]- Explain
> **Asks for:** reasons or mechanisms — *why* or *how*, not just *what*. Link cause → effect with "because", "so", "therefore".
> **Model answer** (Ch 9): Exhaust gas drives a turbine connected to a compressor ✓; the compressor raises induction air density above ambient ✓; the wastegate closes with altitude to hold manifold pressure ✓.

> [!sec]- Describe
> **Asks for:** an account of features or steps in order. No reasons needed unless asked.
> **Model answer** (Ch 68): Fix the base ✓; mate the shaft concentric to the support bores ✓; locate it axially with a coincident or distance mate ✓.

> [!sec]- State / Name / Give
> **Asks for:** a short answer with no explanation. One fact per mark.
> **Model answer** (Ch 37): A spherical joint has **3** degrees of freedom ✓.

> [!sec]- Define
> **Asks for:** the precise meaning of a term, ideally with a formula or units.
> **Model answer** (Ch 14): Stress is internal force per unit area, σ = F/A, in Pa ✓.

> [!sec]- Sketch / Draw
> **Asks for:** a labelled diagram. Sketch = shape and key features, not to scale; Draw = accurate, with ruler where needed. Label axes, values and units.
> **Example:** sketch the shear force and bending moment diagrams; mark the maximum values and where V = 0.

> [!sec]- Compare
> **Asks for:** similarities **and** differences, point by point, in the same sentence ("whereas", "but"). See [[Compare Tables]].

> [!sec]- Evaluate / Assess / Justify
> **Asks for:** a judgement backed by evidence — pros and cons, then a conclusion. Marks for each argument and for a reasoned conclusion.
> **Example:** Evaluate a genetic algorithm for picking catalogue sections: handles discrete variables ✓, no gradients needed ✓, but many analyses and no optimum guarantee ✓; suitable here because sections are discrete ✓.

> [!sec]- Design / Propose
> **Asks for:** a workable solution meeting the stated requirements, with the key choices justified (sizes, components, feature order, settings).
> **Example:** Propose print settings for a load-bearing hook: 0.2 mm layers ✓, 40% infill ✓, orient so layers run along the hook ✓.

> [!sec]- Estimate
> **Asks for:** an approximate value using sensible assumptions; state the assumptions.

> [!sec]- Suggest
> **Asks for:** a plausible idea applying knowledge to an unfamiliar situation; more than one answer may be accepted.

> [!pagefoot]
> [[Look Up|← Back to Look Up]] [[00 Home|⌂ Home]]
