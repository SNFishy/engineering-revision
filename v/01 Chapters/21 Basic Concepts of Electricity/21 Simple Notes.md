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
> Short notes for chapter 21: the key ideas in plain words, then the common mistakes.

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

> [!mistake] Common mistakes
> - Saying current is "used up" in a lamp. Current is the same going in and coming out; energy is what is converted.
> - Measuring voltage "at a point". Voltage is always between two points.
> - Thinking a short circuit has high resistance. It has almost none, which is why it is dangerous.

> [!pagefoot]
> [[21 Source Notes|← Source notes]] [[21 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
