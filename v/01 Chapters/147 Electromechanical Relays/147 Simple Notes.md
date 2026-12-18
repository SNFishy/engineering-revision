---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 147
page: "simple"
field: "digital"
tags: ["oc/ch147", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 147"]]})
```

> [!tabs]
> [[147 Source Notes|Source]] **Simple** [[147 Trainers|Trainers]] [[147 Derivations|Derivs]] [[147 Flashcards|Flashcards]] [[147 Practice Questions|Questions]] [[147 Exam Paper|Paper]] [[147 Definitions|Defs]] [[147 Equations|Eqns]] [[146 Simple Notes|◀ 146]] [[148 Simple Notes|148 ▶]]

# 147 · Electromechanical Relays (simple)

> [!lede]
> Notes for chapter 147 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 147, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 147, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 147})
```

> [!oneline] In one sentence
> An electromechanical relay uses a small coil current to move contacts that switch a separate, often much larger circuit, giving isolation, and contactors, time-delay relays and protective relays build on the same idea.

## The big ideas
- **Coil and contacts**: energising the coil pulls an armature that changes the contacts.
- **Isolation** between control and load circuits.
- **Contactors** are heavy-duty relays for motors.
- **Time-delay relays**: on-delay (TON) and off-delay (TOF).
- **Flyback diode** across a DC coil suppresses the voltage spike when switched off.
- **Latching relays** keep their position without coil power.

## Common mistakes
- Omitting the flyback diode on a transistor-driven coil.
- Confusing on-delay and off-delay timing.

## What a relay is
An **electromechanical relay** is a switch operated by an electromagnet. A small current through the **coil** creates a magnetic field that pulls an **armature**, moving contacts to open or close another circuit. Relays let a small control signal switch a larger load, and they provide **electrical isolation** between the control and load circuits.

## Contacts and ratings
Relays can have several sets of contacts, each **normally open** or **normally closed**, or changeover (form C). Contacts are rated for voltage and current. Coils are rated for a voltage (such as 12 V DC or 230 V AC) and draw a certain current. The coil needs more current to **pick up** (operate) than to **hold**, and drops out at a lower voltage.

## Contactors
**Contactors** are heavy-duty relays designed to switch high currents, such as motors. They have arc-suppressing features and are often paired with **overload relays** to protect motors from excessive current.

## Time-delay relays
**Timer relays** add a delay. **On-delay** (delay on energise) relays wait a set time after the coil is energised before switching. **Off-delay** (delay on de-energise) relays switch immediately when energised but wait a set time after the coil is de-energised before returning. These are used for sequencing, for example starting a ventilation fan before a burner ignites.

## Protecting relay circuits
Relay coils are inductors, so switching them off produces a high voltage spike. A **flyback diode** across a DC coil or an RC snubber across an AC coil suppresses this. Contacts switching inductive loads may also need suppression to reduce arcing.

## Solid-state relays
**Solid-state relays (SSRs)** switch loads with semiconductors (thyristors or MOSFETs) controlled through an optocoupler. They have no moving parts, switch silently and quickly, and last longer, but they have some leakage current and voltage drop, produce heat, and can fail shorted.

## Relays in logic and control
Before PLCs, entire factory control systems were built from relays, with their contacts wired in series and parallel to perform logic. Relay logic remains important for safety circuits and simple control, and it is the basis of ladder logic programming.

> [!summary]- Key points from the book
> - A solenoid is a device that produces mechanical motion from the energization of an electromagnet coil. The movable portion of a solenoid is called an armature.
> - A relay is a solenoid set up to actuate switch contacts when its coil is energized.
> - Pull-in current is the minimum amount of coil current needed to actuate a solenoid or relay from its ”normal” (de-energized) position.
> - Drop-out current is the maximum coil current below which an energized relay will return to its ”normal” state.
> - A contactor is a large relay, usually used to switch current to an electric motor or other high-power load.
> - Large electric motors can be protected from overcurrent damage through the use of overload heaters and overload contacts. If the series-connected heaters get too hot from excessive current, the normally-closed overload contact will open, de-energizing the contactor sending power to the motor.
> - Time delay relays are built in these four basic modes of contact operation:
> - 1: Normally-open, timed-closed. Abbreviated ”NOTC”, these relays open immediately upon coil de-energization and close only if the coil is continuously energized for the time duration period. Also called normally-open, on-delay relays.
> - 2: Normally-open, timed-open. Abbreviated ”NOTO”, these relays close immediately upon coil energization and open after the coil has been de-energized for the time duration period. Also called normally-open, off delay relays.
> - 3: Normally-closed, timed-open. Abbreviated ”NCTO”, these relays close immediately upon coil de-energization and open only if the coil is continuously energized for the time duration period. Also called normally-closed, on-delay relays.
> - 4: Normally-closed, timed-closed. Abbreviated ”NCTC”, these relays open immediately upon coil energization and close after the coil has been de-energized for the time duration period. Also called normally-closed, off delay relays.
> - One-shot timers provide a single contact pulse of specified duration for each coil energization (transition from coil off to coil on).
> - Recycle timers provide a repeating sequence of on-off contact pulses as long as the coil is maintained in an energized state.
> - Watchdog timers actuate their contacts only if the coil fails to be continuously sequenced on and off (energized and de-energized) at a minimum frequency.
> - Large electric circuit breakers do not contain within themselves the necessary mechanisms to automatically trip (open) in the event of overcurrent conditions. They must be ”told” to trip by external devices.
> - Protective relays are devices built to automatically trigger the actuation coils of large electric circuit breakers under certain conditions.

> [!pagefoot]
> [[147 Source Notes|← Source notes]] [[147 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
