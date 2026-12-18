---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 172
page: "simple"
field: "inst"
tags: ["oc/ch172", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 172"]]})
```

> [!tabs]
> [[172 Source Notes|Source]] **Simple** [[172 Trainers|Trainers]] [[172 Derivations|Derivs]] [[172 Flashcards|Flashcards]] [[172 Practice Questions|Questions]] [[172 Exam Paper|Paper]] [[172 Definitions|Defs]] [[172 Equations|Eqns]] [[171 Simple Notes|◀ 171]] [[173 Simple Notes|173 ▶]]

# 172 · Closed-loop Control (simple)

> [!lede]
> Notes for chapter 172 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 172, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 172, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 172})
```

> [!oneline] In one sentence
> Closed-loop control measures the process, compares it with the setpoint and adjusts the output to cut the error, using on/off control or proportional, integral and derivative (PID) action.

## The big ideas
- **Error** = SP − PV (or the reverse for reverse-acting).
- **Direct vs reverse action**: does the output rise or fall when PV rises?
- **On/off control** cycles with a deadband; simple but oscillates.
- **P**: output ∝ error; leaves offset. Gain = 100/proportional band.
- **I**: removes offset by acting on accumulated error; too much causes oscillation; watch reset windup.
- **D**: acts on rate of change; anticipates; amplifies noise.
- **Open loop** has no feedback.

## Common mistakes
- Choosing the wrong controller action so the loop runs away.
- Using derivative on a noisy flow signal.

> [!summary]- Key points from the book
> - Linear equations: any function represented by a straight line on a graph may be represented symbolically by the slope-intercept formula y = mx + b. Relevant to proportional control algorithms.
> - Zero shift: any shift in the oﬀset of an instrument is fundamentally additive, being represented by the “intercept” (b) variable of the slope-intercept linear formula y = mx + b. Relevant to controller tuning: adjusting the “bias” of a loop controller always adds to or subtracts from its output signal.
> - Span shift: any shift in the gain of an instrument is fundamentally multiplicative, being represented by the “slope” (m) variable of the slope-intercept linear formula y = mx + b. Relevant to controller tuning: adjusting the “gain” of a loop controller always multiplies or divides the response of its output for a given input change.
> - Negative feedback: when the output of a system is degeneratively fed back to the input of that same system, the result is decreased (overall) gain and greater stability. Relevant to loop controller action: in order for a control system to be stable, the feedback must be negative.
> - Self-balancing opamp circuits: all self-balancing operational amplifier circuits work on the principle of negative feedback maintaining a nearly zero diﬀerential input voltage to the opamp. Making the “simplifying assumption” that the opamp’s diﬀerential input voltage is exactly zero assists in circuit analysis, as does the assumption that the input terminals draw negligible current.
> - Amplification: the control of a relatively large signal by a relatively small signal. Relevant to the role of loop controllers exerting influence over a process variable at the command of a measurement signal. In behaving as amplifiers, loop controllers may oscillate if certain criteria are met.
> - Barkhausen criterion: is overall loop gain is unity (1) or greater, and phase shift is 360o, the loop will sustain oscillations. Relevant to control system stability, explaining why the loop will “cycle” (oscillate) if gain is too high.
> - Time constant: (τ), defined as the amount of time it takes a system to change 63.2% of the way from where it began to where it will eventually stabilize. The system will be within 1%

> [!pagefoot]
> [[172 Source Notes|← Source notes]] [[172 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
