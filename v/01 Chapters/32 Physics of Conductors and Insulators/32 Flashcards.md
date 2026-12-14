---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 32
page: "cards"
field: "elec"
tags: ["oc/ch32", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 32"]]})
```

> [!tabs]
> [[32 Source Notes|Source]] [[32 Simple Notes|Simple]] [[32 Trainers|Trainers]] [[32 Derivations|Derivs]] **Flashcards** [[32 Practice Questions|Questions]] [[32 Exam Paper|Paper]] [[32 Definitions|Defs]] [[32 Equations|Eqns]] [[31 Flashcards|◀ 31]] [[33 Flashcards|33 ▶]]

# 32 · Physics of Conductors and Insulators · Flashcards

> [!lede]
> 32 flashcards for chapter 32. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Size and ampacity
#flashcards/oc/ch32/size-and-ampacity
In AWG, does a bigger number mean thicker or thinner wire?::Thinner.
How many AWG steps halve or double the area?::About 3.
What is ampacity?::The maximum continuous current a conductor can carry without overheating its insulation.
Does ampacity depend on voltage?::No; it depends on size, insulation temperature rating and cooling.
Why do bundled cables have lower ampacity?::They can't shed heat as easily.

## Fuses
#flashcards/oc/ch32/fuses
What is a fuse?::A series weak link that melts when current exceeds its rating.
What does a fuse protect?::The wiring (against overheating and fire).
Which conductor should be fused?::The live (hot) conductor.
Why does a fuse have a voltage rating?::It must be able to break the arc when it blows at that voltage.
What is a slow-blow fuse for?::Loads with high inrush current (motors, transformers).

## Resistivity
#flashcards/oc/ch32/resistivity
Resistance formula from resistivity?::R = ρL/A
Resistivity of copper?::About 1.68 × 10^-8 Ω·m.
Resistivity of aluminium?::About 2.65 × 10^-8 Ω·m.
Effect of doubling wire length?::Resistance doubles.
Effect of doubling cross-sectional area?::Resistance halves.

## Temperature
#flashcards/oc/ch32/temperature
Temperature coefficient formula?::R_T = R_ref[1 + α(T − T_ref)]
α for copper?::About 0.004 per °C.
What does a negative α mean?::Resistance falls as temperature rises (carbon, semiconductors, NTC thermistors).
What is superconductivity?::Zero electrical resistance below a critical temperature.

## Insulation
#flashcards/oc/ch32/insulation
What is dielectric strength?::The electric field (kV/mm) at which an insulator breaks down and conducts.
Dielectric strength of air?::About 3 kV/mm.

## Definitions
#flashcards/oc/ch32/definitions
Define: Ampacity::The maximum current a conductor can carry continuously without exceeding its insulation temperature rating.
Define: American Wire Gauge (AWG)::A wire size system in which larger numbers mean thinner wires.
Define: Fuse::A protective device with a conductor that melts to break a circuit when current exceeds its rating.
Define: Circuit breaker::A resettable switch that opens automatically on overcurrent.
Define: Resistivity::A material's specific resistance, ρ, in ohm-metres, used in R = ρL/A.
Define: Temperature coefficient of resistance::The fractional change in resistance per degree of temperature change, α.
Define: Superconductivity::The property of zero resistance below a critical temperature.
Define: Dielectric strength::The maximum electric field an insulator withstands before breakdown.

## Equations
#flashcards/oc/ch32/equations
Write the equation: Resistance from resistivity::$$R = \frac{\rho L}{A}$$
Write the equation: Temperature coefficient::$$R_T = R_{ref}\left[1 + \alpha\,(T - T_{ref})\right]$$
Write the equation: Breakdown voltage::$$V_{bd} = E_{bd}\times d$$

> [!pagefoot]
> [[32 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
