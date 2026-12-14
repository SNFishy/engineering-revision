---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 22
page: "cards"
field: "elec"
tags: ["oc/ch22", "oc/cards", "oc/cards"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 22"]]})
```

> [!tabs]
> [[22 Source Notes|Source]] [[22 Simple Notes|Simple]] [[22 Trainers|Trainers]] [[22 Derivations|Derivs]] **Flashcards** [[22 Practice Questions|Questions]] [[22 Exam Paper|Paper]] [[22 Definitions|Defs]] [[22 Equations|Eqns]] [[21 Flashcards|◀ 21]] [[23 Flashcards|23 ▶]]

# 22 · Ohm's Law · Flashcards

> [!lede]
> 40 flashcards for chapter 22. Rate each card and it comes back when it is due.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/fcards")
```

> [!cardsrc] Card text for the Spaced Repetition plugin (hidden in reading view)

## Ohm's law
#flashcards/oc/ch22/ohm-s-law
State Ohm's law.::E = IR: voltage equals current times resistance (for a linear, constant-resistance component).
What letter does the book use for voltage?::E (electromotive force); I is current and R resistance.
Rearrange Ohm's law for current.::I = E/R
Rearrange Ohm's law for resistance.::R = E/I
If R is fixed and voltage doubles, what happens to current?::It doubles (I ∝ E).
If voltage is fixed and R doubles, what happens to current?::It halves (I ∝ 1/R).
12 V across 4 Ω gives what current?::3 A
In the water analogy, what is voltage?::Pressure (what pushes the flow).
In the water analogy, what is resistance?::A narrowing or restriction in the pipe.

## Power
#flashcards/oc/ch22/power
Define electrical power.::The rate of converting energy, P = IE, in watts (J/s).
Three formulas for power?::P = IE, P = I²R, P = E²/R
If voltage across a resistor doubles, power becomes?::Four times larger (P = E²/R).
How many watts in one horsepower?::About 746 W.
What is a kilowatt-hour?::Energy used by 1 kW for 1 hour = 3.6 MJ.
Power of a 230 V heater drawing 10 A?::2300 W (2.3 kW).
Why can't voltage alone tell you the power?::Power needs both voltage and current (P = IE).

## Resistors and nonlinear devices
#flashcards/oc/ch22/resistors-and-nonlinear-device
What does a resistor's power rating mean?::The most power it can dissipate safely without overheating.
Does a larger resistor body mean higher resistance?::No, it means a higher power rating.
What is a potentiometer?::A three-terminal variable resistor with a sliding wiper.
What is a linear (ohmic) component?::One whose resistance stays constant, so current is proportional to voltage.
Why is a lamp filament nonlinear?::Its resistance rises a lot as it heats up.
What is negative resistance?::A region where current falls as voltage increases (e.g. some gas tubes, tunnel diodes).

## Polarity and simulation
#flashcards/oc/ch22/polarity-and-simulation
Which end of a resistor is positive?::The end where conventional current enters.
What is a SPICE netlist?::A text list of components and the numbered nodes they connect between.
Which node number is ground in SPICE?::Node 0.
Can schematic wires be redrawn freely?::Yes, as long as the same points stay connected.

## Definitions
#flashcards/oc/ch22/definitions
Define: Ohm's law::The voltage across a linear resistance equals the current through it times its resistance, E = IR.
Define: Ohm::The unit of resistance: one volt per ampere.
Define: Power::The rate at which work is done or energy converted, measured in watts.
Define: Watt::The unit of power, one joule per second.
Define: Kilowatt-hour::A unit of energy: 1 kW used for 1 h, equal to 3.6 MJ.
Define: Resistor::A component designed to provide a specific resistance.
Define: Power rating::The maximum power a component can dissipate continuously without damage.
Define: Potentiometer::A variable resistor with a wiper that taps off part of the resistance.
Define: Linear component::A component with constant resistance, obeying Ohm's law.
Define: Negative resistance::Behaviour where current decreases as voltage increases.
Define: Netlist::A text description of a circuit listing each component and the nodes it joins.

## Equations
#flashcards/oc/ch22/equations
Write the equation: Ohm's law::$$E = IR \qquad I = \frac{E}{R} \qquad R = \frac{E}{I}$$
Write the equation: Electrical power::$$P = IE = I^2R = \frac{E^2}{R}$$
Write the equation: Energy from power::$$W = Pt$$

> [!pagefoot]
> [[22 Practice Questions|Practice questions →]] [[00 Home|⌂ Home]]
