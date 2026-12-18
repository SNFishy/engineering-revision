---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 21
page: "simple"
field: "elec"
tags: ["oc/ch21", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 21"]]})
```

> [!tabs]
> [[21 Source Notes|Source]] **Simple** [[21 Trainers|Trainers]] [[21 Derivations|Derivs]] [[21 Flashcards|Flashcards]] [[21 Practice Questions|Questions]] [[21 Exam Paper|Paper]] [[21 Definitions|Defs]] [[21 Equations|Eqns]] [[20 Simple Notes|◀ 20]] [[22 Simple Notes|22 ▶]]

# 21 · Basic Concepts of Electricity (simple)

> [!lede]
> Notes for chapter 21 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 21, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 21, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 21})
```

> [!oneline] In one sentence
> Electricity is the organised drift of free electrons through a conductor: a voltage pushes them, resistance opposes them, and current only flows when there is an unbroken loop (a circuit).

## Static electricity (1.1)
- Rubbing two different materials together moves electrons from one to the other. One object ends up with too many electrons (negative) and the other with too few (positive).
- Like charges repel and unlike charges attract. This is **static** electricity because the charge stays put.
- Charge is measured in [[21 Definitions#Coulomb|coulombs]]: one coulomb is about $6.25\times10^{18}$ electrons.

> [!why] Why it matters
> Static charge is the same "stuff" as current electricity; current is just charge that keeps moving.

## Conductors, insulators and electron flow (1.2)
- In metals the outer electrons are loosely bound and drift from atom to atom: these are [[21 Definitions#Free electrons|free electrons]]. Materials with many of them are [[21 Definitions#Conductor|conductors]] (silver, copper, gold, aluminium).
- [[21 Definitions#Insulator|Insulators]] (glass, rubber, plastic, air) have very few free electrons.
- Electrons move slowly (millimetres per second) but the "push" travels along a wire almost at the speed of light, like marbles in a full tube.

## Electric circuits (1.3)
- A [[21 Definitions#Circuit|circuit]] is an unbroken loop. Break it anywhere and the current stops everywhere.
- A switch is just a controlled break. "Open" means broken (no current); "closed" means complete.

## Voltage and current (1.4)
- [[21 Definitions#Voltage|Voltage]] is the push: the energy given to each coulomb of charge, $V = E/Q$ (joules per coulomb). It is always measured **between two points**.
- [[21 Definitions#Current|Current]] is the rate of flow of charge, $I = Q/t$ (amperes). In a simple loop the current is the same at every point.
- A battery maintains a voltage between its terminals; it does not "contain" a fixed amount of current.

## Resistance (1.5)
- [[21 Definitions#Resistance|Resistance]] opposes current, measured in ohms (Ω). A lamp filament has resistance, so it heats up and glows.
- An [[21 Definitions#Open circuit|open circuit]] has infinite resistance (no current). A [[21 Definitions#Short circuit|short circuit]] has almost no resistance, so a huge current flows and wires overheat.

## Voltage and current in a practical circuit (1.6)
- Any point joined by plain wire is electrically the same point (same potential). Voltage only appears across things with resistance or sources.

## Conventional versus electron flow (1.7)
- Electrons flow from − to +. [[21 Definitions#Conventional flow|Conventional flow]] (used on most diagrams and by engineers) shows current going from + to −.
- Both give the same answers. Diode and transistor symbols point in the conventional direction.

## What electricity actually is
All matter is made of atoms, and atoms contain negatively charged **electrons** around a positively charged nucleus. In metals, some outer electrons are only loosely held and can drift from atom to atom. These **free electrons** are what carry electric current. Materials with many free electrons, like copper and aluminium, are **conductors**; materials with very few, like rubber, glass and plastic, are **insulators**.

**Static electricity** happens when charge builds up in one place without flowing, for example when rubbing a balloon on hair moves electrons from one to the other. Like charges repel and unlike charges attract. When charge flows continuously around a path, we have **current electricity**, which is what does useful work in circuits.

## Voltage, current and resistance
Three quantities describe every circuit:
- **Voltage** (V, measured in volts) is the electrical "push", the energy given to each unit of charge. It is always measured *between* two points, which is why it is also called potential difference.
- **Current** (I, in amperes) is the rate at which charge flows past a point. One ampere is one coulomb of charge per second.
- **Resistance** (R, in ohms, Ω) is how strongly something opposes the flow of current.

A useful picture is water in pipes: voltage is like pressure, current is like the flow rate, and resistance is like a narrow section of pipe. The analogy breaks down eventually, but it helps at first.

## Why a circuit has to be complete
Current only flows if there is a complete loop, a **circuit**, from the source, through the load and back again. Break the loop anywhere (open a switch, cut a wire) and the current stops everywhere in that loop at once. A **short circuit** is a path with almost no resistance, which lets a dangerously large current flow; this is what fuses and circuit breakers protect against.

## Conventional current and electron flow
Historically, current was defined as flowing from positive to negative (**conventional flow**) before anyone knew electrons existed. Electrons actually move the other way, from negative to positive (**electron flow**). Both descriptions give the same answers as long as you use one consistently; most engineering diagrams use conventional flow, and the arrows on diode and transistor symbols point that way.

## Polarity
Every voltage has a polarity: one point is positive relative to the other. A battery keeps the same polarity (**DC**, direct current), while mains electricity reverses many times a second (**AC**, alternating current). When reading a voltmeter, the sign of the reading tells you which point is more positive.

> [!mistake] Common mistakes
> - Saying current is "used up" in a lamp. Current is the same going in and coming out; energy is what is converted.
> - Measuring voltage "at a point". Voltage is always between two points.
> - Thinking a short circuit has high resistance. It has almost none, which is why it is dangerous.

> [!summary]- Key points from the book
> - All materials are made up of tiny ”building blocks” known as atoms.
> - All naturally occurring atoms contain particles called electrons, protons, and neutrons, with the exception of the protium isotope (1H1) of hydrogen.
> - Electrons have a negative (-) electric charge.
> - Protons have a positive (+) electric charge.
> - Neutrons have no electric charge.
> - Electrons can be dislodged from atoms much easier than protons or neutrons.
> - The number of protons in an atom’s nucleus determines its identity as a unique element.
> - In conductive materials, the outer electrons in each atom can easily come or go, and are called free electrons.
> - In insulating materials, the outer electrons are not so free to move.
> - All metals are electrically conductive.
> - Dynamic electricity, or electric current, is the uniform motion of electrons through a conductor.
> - Static electricity is an unmoving (if on an insulator), accumulated charge formed by either an excess or deficiency of electrons in an object. It is typically formed by charge separation by contact and separation of dissimilar materials.
> - For electrons to flow continuously (indefinitely) through a conductor, there must be a complete, unbroken path for them to move both into and out of that conductor.
> - A circuit is an unbroken loop of conductive material that allows electrons to flow through continuously without beginning or end.
> - If a circuit is ”broken,” that means its conductive elements no longer form a complete path, and continuous electron flow cannot occur in it.
> - The location of a break in a circuit is irrelevant to its inability to sustain continuous electron flow. Any break, anywhere in a circuit prevents electron flow throughout the circuit.
> - Electrons can be motivated to flow through a conductor by the same force manifested in static electricity.
> - Voltage is the measure of specific potential energy (potential energy per unit charge) between two locations. In layman’s terms, it is the measure of ”push” available to motivate electrons.
> - Voltage, as an expression of potential energy, is always relative between two locations, or points. Sometimes it is called a voltage ”drop.”
> - When a voltage source is connected to a circuit, the voltage will cause a uniform flow of electrons through that circuit called a current.
> - In a single (one loop) circuit, the amount of current at any point is the same as the amount of current at any other point.
> - If a circuit containing a voltage source is broken, the full voltage of that source will appear across the points of the break.
> - The +/- orientation of a voltage drop is called the polarity. It is also relative between two points.
> - Resistance is the measure of opposition to electric current.
> - A short circuit is an electric circuit offering little or no resistance to the flow of electrons. Short circuits are dangerous with high voltage power sources because the high currents encountered can cause large amounts of heat energy to be released.
> - An open circuit is one where the continuity has been broken by an interruption in the path for electrons to flow.
> - A closed circuit is one that is complete, with good continuity throughout.
> - A device designed to open or close a circuit under controlled conditions is called a switch.
> - The terms ”open” and ”closed” refer to switches as well as entire circuits. An open switch is one without continuity: electrons cannot flow through it. A closed switch is one that provides a direct (low resistance) path for electrons to flow through.

> [!pagefoot]
> [[21 Source Notes|← Source notes]] [[21 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
