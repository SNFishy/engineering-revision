---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 36
page: "cards"
field: "elec"
tags: ["oc/ch36", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 36"]]})
```

> [!tabs]
> [[36 Source Notes|Source]] [[36 Simple Notes|Simple]] [[36 Trainers|Trainers]] [[36 Derivations|Derivs]] **Flashcards** [[36 Practice Questions|Questions]] [[36 Exam Paper|Paper]] [[36 Definitions|Defs]] [[36 Equations|Eqns]] [[35 Flashcards|◀ 35]] [[37 Flashcards|37 ▶]]

# 36 · RC and L/R Time Constants · Flashcards

> [!lede]
> 28 flashcards for chapter 36. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Time constants
#flashcards/oc/ch36/time-constants
Time constant of an RC circuit?::τ = RC
Time constant of an RL circuit?::τ = L/R
Percentage of change complete after 1τ?::63.2%
After 2τ?::86.5%
After 3τ?::95.0%
After 5τ?::99.3% (treated as complete).
τ for 10 kΩ and 100 µF?::1 s
τ for 50 mH and 10 Ω?::5 ms

## Capacitor behaviour
#flashcards/oc/ch36/capacitor-behaviour
Capacitor voltage while charging through R?::Rises exponentially toward the supply voltage.
Capacitor current while charging?::Starts at E/R and decays to zero.
A discharged capacitor at t = 0 acts as?::A short circuit.
A fully charged capacitor acts as?::An open circuit.

## Inductor behaviour
#flashcards/oc/ch36/inductor-behaviour
Inductor current after switching on?::Rises exponentially toward E/R.
Inductor voltage after switching on?::Starts at the supply voltage and decays to zero.
An inductor at t = 0 acts as?::An open circuit.
An inductor after a long time acts as?::A short circuit (a wire).

## Formulae and logic
#flashcards/oc/ch36/formulae-and-logic
Universal time constant formula?::Change = (Final − Start)(1 − e^(−t/τ))
Why does more R make an RL circuit faster?::Final current E/R is smaller, so it is reached sooner (τ = L/R).
Which R do you use in a complex circuit?::The Thévenin resistance seen by the C or L.
Formula for unknown time?::t = τ ln[(Final − Start)/(Final − value)]

## Definitions
#flashcards/oc/ch36/definitions
Define: Transient::The temporary response of a circuit between one steady state and another after switching.
Define: Time constant::The time for an exponential change to complete 63.2%: RC or L/R.
Define: Universal time constant formula::Change = (Final − Start)(1 − e^(−t/τ)).
Define: Steady state::The condition reached after transients have died away (about five time constants).
Define: Thévenin resistance::The equivalent resistance seen by a component looking back into the network with sources killed.

## Equations
#flashcards/oc/ch36/equations
Write the equation: Time constants::$$\tau_{RC} = RC \qquad \tau_{RL} = \frac{L}{R}$$
Write the equation: Universal time constant formula::$$x(t) = x_{start} + (x_{final} - x_{start})\left(1 - e^{-t/\tau}\right)$$
Write the equation: Solving for time::$$t = \tau\,\ln\frac{x_{final} - x_{start}}{x_{final} - x(t)}$$

> [!pagefoot]
> [[36 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
