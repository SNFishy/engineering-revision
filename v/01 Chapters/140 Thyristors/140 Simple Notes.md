---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 140
page: "simple"
field: "semi"
tags: ["oc/ch140", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 140"]]})
```

> [!tabs]
> [[140 Source Notes|Source]] **Simple** [[140 Trainers|Trainers]] [[140 Derivations|Derivs]] [[140 Flashcards|Flashcards]] [[140 Practice Questions|Questions]] [[140 Exam Paper|Paper]] [[140 Definitions|Defs]] [[140 Equations|Eqns]] [[139 Simple Notes|◀ 139]] [[141 Simple Notes|141 ▶]]

# 140 · Thyristors (simple)

> [!lede]
> Notes for chapter 140 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 140, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 140, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 140})
```

> [!oneline] In one sentence
> Thyristors such as the SCR, TRIAC and DIAC are latching switches: once triggered they stay on until current falls below the holding level, making them ideal for controlling AC power.

## The big ideas
- **SCR**: a gate pulse turns it on; it conducts one way and latches until current drops below the holding current.
- **TRIAC**: conducts both ways; controls AC loads like lamps and motors.
- **DIAC**: triggers when its breakover voltage is reached; used to fire TRIACs.
- **Phase control**: delaying the trigger angle in each half-cycle controls average power (light dimmers).
- **Turning off**: natural current zero in AC, or forced commutation in DC.

## Common mistakes
- Expecting a gate signal to turn an SCR off.
- Forgetting a TRIAC dimmer makes harmonics and interference.

## What thyristors are
**Thyristors** are four-layer (PNPN) semiconductor devices that act as latching switches. Once triggered on, they stay on until the current through them falls below a minimum **holding current**. This makes them ideal for controlling large AC power, where the current naturally falls to zero every half cycle.

## The SCR
The **silicon-controlled rectifier (SCR)** is the most common thyristor. It conducts from anode to cathode only after a short pulse is applied to its **gate**, and then keeps conducting with no further gate signal. It turns off when the current drops below the holding current, such as at the end of an AC half-cycle.

## Phase control
By choosing when in each half-cycle to trigger the SCR (the **firing angle**), the average power delivered to a load can be controlled smoothly. Triggering early gives nearly full power; triggering late gives little. This **phase control** is used in light dimmers, heater controls, motor speed controls and battery chargers.

## The TRIAC and DIAC
A **TRIAC** is like two SCRs connected back-to-back, so it conducts in both directions and can control full-wave AC with one device. It's used in household dimmers and appliance controls. A **DIAC** conducts in both directions once the voltage across it exceeds its breakover voltage; it's used to give a sharp, reliable trigger pulse to a TRIAC.

## The Shockley diode and other devices
The **Shockley diode** is a two-terminal PNPN device that turns on when the voltage exceeds its breakover voltage. Other thyristor family members include **GTOs** (gate turn-off thyristors, which can be switched off by the gate) and **opto-triacs**, which provide isolation between control circuits and the mains.

## Practical considerations
Thyristors can turn on accidentally if the voltage rises too quickly (**dv/dt** triggering), so **snubber** circuits (a resistor and capacitor) are added. They also need protection from current rising too fast (**di/dt**). Phase-controlled loads produce harmonics and electrical noise, which may need filtering.

> [!summary]- Key points from the book
> - Electrical hysteresis, the tendency for a component to remain ”on” (conducting) after it begins to conduct and to remain ”off” (nonconducting) after it ceases to conduct, helps to explain why lightning bolts exist as momentary surges of current rather than continuous discharges through the air.
> - Simple gas-discharge tubes such as neon lamps exhibit electrical hysteresis.
> - More advanced gas-discharge tubes have been made with control elements so that their ”turn-on” voltage could be adjusted by an external signal. The most common of these tubes was called the thyratron.
> - Simple oscillator circuits called relaxation oscillators may be created with nothing more than a resistor-capacitor charging network and a hysteretic device connected across the capacitor.
> - Shockley diodes are four-layer PNPN semiconductor devices. These behave as a pair of interconnected PNP and NPN transistors.
> - A Silicon-Controlled Rectifier, or SCR, is essentially a Shockley diode with an extra terminal added. This extra terminal is called the gate, and it is used to trigger the device into conduction (latch it) by the application of a small voltage.
> - To trigger, or fire, an SCR, voltage must be applied between the gate and cathode, positive to the gate and negative to the cathode. When testing an SCR, a momentary connection between the gate and anode is sufficient in polarity, intensity, and duration to trigger it.
> - A variant of the SCR, called a Gate-Turn-Off thyristor (GTO), is specifically designed to be turned off by means of reverse triggering. Even then, reverse triggering requires fairly high current: typically 20% of the anode current.
> - SCRs are true rectifiers: they only allow current through them in one direction. This means they cannot be used alone for full-wave AC power control.
> - If the diodes in a rectifier circuit are replaced by SCRs, you have the makings of a controlled rectifier circuit, whereby DC power to a load may be time-proportioned by triggering the SCRs at different points along the AC power waveform.
> - A TRIAC acts much like two SCRs connected back-to-back for bidirectional (AC) operation.
> - TRIAC controls are more often seen in simple, low-power circuits than complex, highpower circuits. In large power control circuits, multiple SCRs tend to be favored.
> - When used to control AC power to a load, TRIACs are often accompanied by DIACs connected in series with their gate terminals. The DIAC helps the TRIAC fire more symmetrically (more consistently from one polarity to another).
> - Main terminals 1 and 2 on a TRIAC are not interchangeable.
> - To successfully trigger a TRIAC, gate current must come from the main terminal 2 (MT2) side of the circuit!
> - A unijunction transistor consists of two bases (B1, B2) attached to a resistive bar of silicon, and an emitter in the center. The E-B1 junction has negative resistance properties; it can switch between high and low resistance.
> - A PUT (programmable unijunction transistor) is a 3-terminal 4-layer thyristor acting like a unijunction transistor. An external resistor network “programs” η.
> - The intrinsic standoff ratio is η=R1/(R1+R2) for a PUT; substitute RB1 and RB2, respectively, for a unijunction transistor. The trigger voltage is determined by η.
> - Unijunction transistors and programmable unijunction transistors are applied to oscillators, timing circuits, and thyristor triggering.
> - A silicon-controlled switch, or SCS, is essentially an SCR with an extra gate terminal.
> - Typically, the load current through an SCS is carried by the anode gate and cathode terminals, with the cathode gate and anode terminals sufficing as control leads.
> - An SCS is turned on by applying a positive voltage between the cathode gate and cathode terminals. It may be turned off (forced commutation) by applying a negative voltage between the anode and cathode terminals, or simply by shorting those two terminals together. The anode terminal must be kept positive with respect to the cathode in order for the SCS to latch.
> - A MOS-gated thyristor uses an N-channel MOSFET to trigger a thyristor, resulting in an extremely low gate current requirement.
> - A MOS Controlled Thyristor, or MCT, uses two MOSFETS to exert full control over the thyristor. A positive gate voltage triggers the device; a negative gate voltage forces it to turn off. Zero gate voltage allows the thyristor to remain in whatever state it was previously in (off, or latched on).

> [!pagefoot]
> [[140 Source Notes|← Source notes]] [[140 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
