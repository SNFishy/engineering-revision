---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 146
page: "simple"
field: "digital"
tags: ["oc/ch146", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 146"]]})
```

> [!tabs]
> [[146 Source Notes|Source]] **Simple** [[146 Trainers|Trainers]] [[146 Derivations|Derivs]] [[146 Flashcards|Flashcards]] [[146 Practice Questions|Questions]] [[146 Exam Paper|Paper]] [[146 Definitions|Defs]] [[146 Equations|Eqns]] [[145 Simple Notes|◀ 145]] [[147 Simple Notes|147 ▶]]

# 146 · Switches (simple)

> [!lede]
> Notes for chapter 146 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 146, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 146, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 146})
```

> [!oneline] In one sentence
> Switches are described by poles (separate circuits) and throws (positions) and by whether they are normally open or normally closed, and their mechanical contacts bounce, which digital circuits must debounce.

## The big ideas
- **Poles and throws**: SPST, SPDT, DPDT and so on.
- **Normally open (NO)** closes when actuated; **normally closed (NC)** opens.
- **Types**: toggle, push-button, selector, limit, proximity, pressure, level, temperature switches.
- **Contact bounce**: contacts chatter for milliseconds; fix with RC and Schmitt trigger, an SR latch, or software delay.
- **Contact ratings**: AC and DC current limits; DC arcs are harder to break.

## Common mistakes
- Treating "normally" as the state in the circuit drawing when actuated.
- Ignoring bounce on counter inputs.

> [!summary]- Key points from the book
> - A switch is an electrical device, usually electromechanical, used to control continuity between two points.
> - Hand switches are actuated by human touch.
> - Limit switches are actuated by machine motion.
> - Process switches are actuated by changes in some physical process (temperature, level, flow, etc.).
> - The parts of a switch responsible for making and breaking electrical continuity are called the ”contacts.” Usually made of corrosion-resistant metal alloy, contacts are made to touch each other by a mechanism which helps maintain proper alignment and spacing.
> - Mercury switches use a slug of liquid mercury metal as a moving contact. Sealed in a glass tube, the mercury contact’s spark is sealed from the outside environment, making this type of switch ideally suited for atmospheres potentially harboring explosive vapors.
> - Reed switches are another type of sealed-contact device, contact being made by two thin metal ”reeds” inside a glass tube, brought together by the influence of an external magnetic field.
> - Switch contacts suffer greater duress switching DC than AC. This is primarily due to the self-extinguishing nature of an AC arc.
> - A resistor-capacitor network called a ”snubber” can be connected in parallel with a switch contact to reduce contact arcing.
> - Wetting current is the minimum amount of electric current necessary for a switch contact to carry in order for it to be self-cleaning. Normally this value is far below the switch’s maximum current rating.
> - The normal state of a switch is that where it is unactuated. For process switches, this is the condition its in when sitting on a shelf, uninstalled.
> - A switch that is open when unactuated is called normally-open. A switch that is closed when unactuated is called normally-closed. Sometimes the terms ”normally-open” and ”normally-closed” are abbreviated N.O. and N.C., respectively.
> - The generic symbology for N.O. and N.C. switch contacts is as follows:

> [!pagefoot]
> [[146 Source Notes|← Source notes]] [[146 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
