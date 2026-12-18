---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 36
page: "simple"
field: "elec"
tags: ["oc/ch36", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 36"]]})
```

> [!tabs]
> [[36 Source Notes|Source]] **Simple** [[36 Trainers|Trainers]] [[36 Derivations|Derivs]] [[36 Flashcards|Flashcards]] [[36 Practice Questions|Questions]] [[36 Exam Paper|Paper]] [[36 Definitions|Defs]] [[36 Equations|Eqns]] [[35 Simple Notes|◀ 35]] [[37 Simple Notes|37 ▶]]

# 36 · RC and L/R Time Constants (simple)

> [!lede]
> Notes for chapter 36 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 36, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 36, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 36})
```

> [!oneline] In one sentence
> When a capacitor or inductor is switched, voltages and currents change exponentially with a time constant τ = RC or τ = L/R: after one τ the change is 63.2% complete and after five τ it is effectively finished.

## Electrical transients (16.1)
- A [[36 Definitions#Transient|transient]] is the short period after a switch operates while a reactive component charges or discharges.

## Capacitor transient (16.2)
- Charging through R: capacitor voltage rises from 0 towards the supply, fast at first then slower; current starts at $E/R$ and falls to zero.
- A discharged capacitor at the instant of switching acts like a **short**; a fully charged one acts like an **open** circuit.

## Inductor transient (16.3)
- Current through an inductor rises towards $E/R$ exponentially; the inductor voltage starts at the full supply and falls to zero.
- At the instant of switching an inductor acts like an **open** (no current yet); after five τ it acts like a **short** (just wire).

## Voltage and current calculations (16.4)
- [[36 Definitions#Time constant|Time constant]] $\tau = RC$ (capacitors) or $\tau = L/R$ (inductors), in seconds.
- Universal formula: $\text{Change} = (\text{Final} - \text{Start})\left(1 - e^{-t/\tau}\right)$, and value = Start + Change.
- After 1τ: 63.2%; 2τ: 86.5%; 3τ: 95%; 4τ: 98.2%; 5τ: 99.3%.

## Why L/R and not LR? (16.5)
- More resistance makes an RC circuit slower (less current to charge C) but an RL circuit **faster** (the final current $E/R$ is smaller, so it is reached sooner). Hence $\tau = L/R$.

## Complex circuits (16.6–16.7)
- For a network, find the [[36 Definitions#Thévenin resistance|Thévenin resistance]] seen by the C or L and use that R in τ. Start and final values come from the circuit before switching and after a long time.

## Solving for unknown time (16.8)
- Rearrange: $t = -\tau\ln\left(1 - \dfrac{\text{Change}}{\text{Final} - \text{Start}}\right)$, or $t = \tau \ln\dfrac{\text{Final}-\text{Start}}{\text{Final}-\text{value}}$.

## Why there is a time constant
Capacitors and inductors cannot change their state instantly. A capacitor's voltage and an inductor's current take time to change, because energy has to flow in or out. In an **RC** or **L/R** circuit, this change follows an exponential curve: fast at first, then slowing as it approaches its final value.

## The time constant
The speed of the change is set by the **time constant**, τ (tau):
- for an RC circuit, τ = R × C,
- for an RL circuit, τ = L / R.
After one time constant the quantity has completed about **63%** of its change; after two, about 86%; after three, 95%; after five, more than 99%. In practice, a circuit is considered fully charged or discharged after **5τ**.

*Worked example.* A 10 kΩ resistor charges a 100 µF capacitor from a 12 V supply. τ = 10,000 × 0.0001 = 1 s. After 1 s the capacitor is at about 0.63 × 12 = 7.6 V; after 5 s it is essentially at 12 V.

## The universal formula
Any of these transient quantities can be found from one formula: change = (final − start) × (1 − e^(−t/τ)). Equivalently, the value at time t is final + (start − final) × e^(−t/τ). You only need three things: the starting value, the final value, and τ.

## Which quantity jumps and which doesn't
A capacitor's **voltage** cannot jump, but its current can: at the instant of switching, a discharged capacitor behaves like a short circuit, so the full current flows, then decays to zero. An inductor's **current** cannot jump, but its voltage can: at the instant of switching on, an inductor behaves like an open circuit, so the current starts at zero and rises, while its voltage starts at the full supply value and decays.

## Uses
RC time constants set delays and timing (the 555 timer uses one), smooth signals, and filter noise. L/R time constants limit how fast current rises in relay coils and motors, which affects how quickly they respond. Choosing R, C or L lets designers set how fast a circuit responds.

> [!mistake] Common mistakes
> - Using $\tau = LR$. It is $L/R$.
> - Using the wrong R: it must be the resistance seen by the capacitor or inductor (Thévenin).
> - Forgetting the start value when the capacitor is not initially empty.

> [!summary]- Key points from the book
> - Capacitors act somewhat like secondary-cell batteries when faced with a sudden change in applied voltage: they initially react by producing a high current which tapers off over time.
> - A fully discharged capacitor initially acts as a short circuit (current with no voltage drop) when faced with the sudden application of voltage. After charging fully to that level of voltage, it acts as an open circuit (voltage drop with no current).
> - In a resistor-capacitor charging circuit, capacitor voltage goes from nothing to full source voltage while current goes from maximum to zero, both variables changing most rapidly at first, approaching their final values slower and slower as time goes on.
> - A fully ”discharged” inductor (no current through it) initially acts as an open circuit (voltage drop with no current) when faced with the sudden application of voltage. After ”charging” fully to the final level of current, it acts as a short circuit (current with no voltage drop).
> - In a resistor-inductor ”charging” circuit, inductor current goes from nothing to full value while voltage goes from maximum to zero, both variables changing most rapidly at first, approaching their final values slower and slower as time goes on.
> - Universal Time Constant Formula:
> - To analyze an RC or L/R circuit more complex than simple series, convert the circuit into a Thevenin equivalent by treating the reactive component (capacitor or inductor) as the ”load” and reducing everything else to an equivalent circuit of one voltage source and one series resistor. Then, analyze what happens over time with the universal time constant formula.
> - To determine the time it takes for an RC or L/R circuit to reach a certain value of voltage or current, you’ll have to modify the universal time constant formula to solve for time instead of change.

> [!pagefoot]
> [[36 Source Notes|← Source notes]] [[36 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
