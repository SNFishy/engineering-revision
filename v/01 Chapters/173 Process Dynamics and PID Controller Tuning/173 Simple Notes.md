---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 173
page: "simple"
field: "inst"
tags: ["oc/ch173", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 173"]]})
```

> [!tabs]
> [[173 Source Notes|Source]] **Simple** [[173 Trainers|Trainers]] [[173 Derivations|Derivs]] [[173 Flashcards|Flashcards]] [[173 Practice Questions|Questions]] [[173 Exam Paper|Paper]] [[173 Definitions|Defs]] [[173 Equations|Eqns]] [[172 Simple Notes|◀ 172]] [[174 Simple Notes|174 ▶]]

# 173 · Process Dynamics and PID Controller Tuning (simple)

> [!lede]
> Notes for chapter 173 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 173, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 173, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 173})
```

> [!oneline] In one sentence
> Process dynamics describe how a process responds to change, as self-regulating, integrating or runaway, with dead time and lag, and PID tuning matches the controller settings to those dynamics.

## The big ideas
- **Self-regulating**: settles at a new value after a step (most flows, temperatures).
- **Integrating**: keeps ramping after a step (tank level with fixed outflow).
- **Runaway**: accelerates (exothermic reactors).
- **Dead time** (pure delay) is hardest to control; **lag** (time constant) slows response.
- **Open-loop (bump) test** reveals gain, dead time and lag.
- **Tuning methods**: Ziegler–Nichols (ultimate gain and period), lambda tuning, trial and error. Quarter-amplitude decay is the classic target.

## Common mistakes
- Using lots of integral on an integrating process.
- Tuning aggressively on a process with big dead time.

## Process dynamics
Different processes respond differently to changes. Understanding the process's **dynamics** is the first step to tuning a controller well.
- **Self-regulating** processes settle at a new steady value after a change (like a heated tank with outflow).
- **Integrating** processes keep changing as long as there is an imbalance (like a tank level with a fixed outflow pump).
- **Runaway** processes accelerate away from their setpoint (like some exothermic reactions).

## Lag and dead time
- **Dead time** is the delay before the process starts responding at all, such as material travelling along a conveyor. Dead time is the hardest dynamic to control.
- **Lag** (a time constant) is the gradual response once it starts, like a tank heating up.
A **step test** (making a step change in the controller output in manual mode and recording the PV) reveals the process gain, dead time and time constant.

## Tuning methods
- **Ziegler–Nichols** methods give starting values from the step response or from the gain at which the loop oscillates steadily. They tend to give aggressive, oscillatory tuning.
- **Lambda tuning** chooses a desired closed-loop response time and calculates gains to achieve it smoothly, popular in process industries.
- **Trial and error** with careful observation is still common: increase proportional gain until there's a slight overshoot, add integral to remove offset, then add derivative carefully if needed.

## Signs of poor tuning
- **Too much gain**: oscillation and overshoot.
- **Too much integral**: slow, wavy oscillation and overshoot.
- **Too little gain or integral**: sluggish response and slow recovery from disturbances.
- **Derivative with noisy signals**: erratic, jumpy output.

## Mechanical problems disguised as tuning problems
Many loops oscillate because of valve problems (stiction, wrong size), measurement noise or interactions with other loops, not bad tuning. Checking the valve and instruments before re-tuning saves a lot of time.

> [!summary]- Key points from the book
> - Negative feedback: when the output of a system is degeneratively fed back to the input of that same system, the result is decreased (overall) gain and greater stability. Relevant to loop controller action: in order for a control system to be stable, the feedback must be negative.
> - Amplification: the control of a relatively large signal by a relatively small signal. Relevant to the role of loop controllers exerting influence over a process variable at the command of a measurement signal. In behaving as amplifiers, loop controllers may oscillate if certain criteria are met.
> - Barkhausen criterion: is overall loop gain is unity (1) or greater, and phase shift is 360o, the loop will sustain oscillations. Relevant to control system stability, explaining why the loop will “cycle” (oscillate) if gain is too high.
> - Time constant: (τ), defined as the amount of time it takes a system to change 63.2% of the way from where it began to where it will eventually stabilize. Also known as the lag time of a system. The system will be within 1% of its final value after 5 time constants’ worth of time has passed (5τ). Relevant to process control loops, where natural lags contribute to time constants, usually of multiple order.
> - Phase shift: the angular diﬀerence between two sinusoidal waves of the same frequency. Relevant to the analysis of controller trend graphs: zero phase shift between PV and Output is the hallmark of proportional action; lagging phase shift is the hallmark of integral action; leading phase shift is the hallmark of derivative action.
> - Diﬀerentiation (calculus): where one variable is proportional to the rate-of-change of two others. Diﬀerentiation always results in a positive phase shift if the input is a wave. Relevant
> - Integration (calculus): where one variable is proportional to the accumulation of the product of two others. Integration always results in a negative phase shift if the input is a wave. Relevant to the output of a controller, for determining by (lagging) phase shift whether integral action is dominant.

> [!pagefoot]
> [[173 Source Notes|← Source notes]] [[173 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
