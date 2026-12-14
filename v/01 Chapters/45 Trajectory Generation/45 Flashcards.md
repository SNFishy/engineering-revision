---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 45
page: "cards"
field: "robo"
tags: ["oc/ch45", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 45"]]})
```

> [!tabs]
> [[45 Source Notes|Source]] [[45 Simple Notes|Simple]] [[45 Trainers|Trainers]] [[45 Derivations|Derivs]] **Flashcards** [[45 Practice Questions|Questions]] [[45 Exam Paper|Paper]] [[45 Definitions|Defs]] [[45 Equations|Eqns]] [[44 Flashcards|◀ 44]] [[46 Flashcards|46 ▶]]

# 45 · Trajectory Generation · Flashcards

> [!lede]
> 29 flashcards for chapter 45. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Definitions
#flashcards/oc/ch45/definitions
Path vs trajectory?::Path θ(s) is geometric only; trajectory θ(s(t)) adds timing.
What is a time scaling?::A function s(t) mapping time to path parameter.
Joint velocity from path and time scaling?::θ̇ = (dθ/ds) ṡ.

## Point-to-point
#flashcards/oc/ch45/point-to-point
Straight-line joint path?::θ(s) = θ_start + s(θ_end − θ_start).
Is a straight line in joint space straight in task space?::Generally no.
Cubic time scaling s(t)?::3(t/T)² − 2(t/T)³.
Peak velocity of cubic time scaling?::ṡ = 3/(2T) at t = T/2.
Peak acceleration of cubic time scaling?::6/T² at the start and end.
Drawback of cubic time scaling?::Acceleration jumps at the ends (infinite jerk).
Quintic time scaling s(t)?::10(t/T)³ − 15(t/T)⁴ + 6(t/T)⁵.
Benefit of quintic time scaling?::Zero velocity and acceleration at both ends.
Three phases of a trapezoidal profile?::Constant acceleration, constant velocity (coast), constant deceleration.
Trapezoidal motion time (s: 0→1)?::T = (a + v²)/(va).
Condition for a trapezoidal profile to exist?::v²/a ≤ 1 (otherwise triangular, no coast).
What does an S-curve profile add?::Constant-jerk phases for smoother acceleration changes.

## Via points and time-optimal
#flashcards/oc/ch45/via-points-and-time-optimal
How are via points handled?::Piecewise cubic polynomials matching position and velocity at each point.
What is the phase plane in time-optimal scaling?::The (s, ṡ) plane.
Form of the time-optimal solution?::Bang-bang: maximum acceleration or maximum deceleration with switching points.
Dynamics along a path?::m(s)s̈ + c(s)ṡ² + g(s) = τ.

## Definitions
#flashcards/oc/ch45/definitions
Define: Path::A geometric curve in configuration space parameterised by s.
Define: Time scaling::The function s(t) setting how fast the path is traversed.
Define: Trajectory::A path combined with a time scaling.
Define: Trapezoidal profile::Velocity profile with accelerate, coast and decelerate phases.
Define: Via point::An intermediate point the trajectory must pass through.
Define: Bang-bang::Control that always uses the maximum or minimum allowed acceleration.
Define: Jerk::Rate of change of acceleration.

## Equations
#flashcards/oc/ch45/equations
Write the equation: Cubic time scaling::$$s(t) = 3\left(\frac{t}{T}\right)^2 - 2\left(\frac{t}{T}\right)^3,\quad \dot s_{max} = \frac{3}{2T},\quad \ddot s_{max} = \frac{6}{T^2}$$
Write the equation: Quintic time scaling::$$s(t) = 10\tau^3 - 15\tau^4 + 6\tau^5,\quad \tau = t/T$$
Write the equation: Trapezoidal profile::$$T = \frac{a + v^2}{va}$$

> [!pagefoot]
> [[45 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
