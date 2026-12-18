---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 175
page: "simple"
field: "inst"
tags: ["oc/ch175", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 175"]]})
```

> [!tabs]
> [[175 Source Notes|Source]] **Simple** [[175 Trainers|Trainers]] [[175 Derivations|Derivs]] [[175 Flashcards|Flashcards]] [[175 Practice Questions|Questions]] [[175 Exam Paper|Paper]] [[175 Definitions|Defs]] [[175 Equations|Eqns]] [[174 Simple Notes|◀ 174]] [[176 Simple Notes|176 ▶]]

# 175 · Process Safety and Instrumentation (simple)

> [!lede]
> Notes for chapter 175 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 175, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 175, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 175})
```

> [!oneline] In one sentence
> Process safety uses layers of protection, including alarms, safety instrumented systems with SIL ratings, relief valves and intrinsically safe equipment in hazardous areas, so that one failure never causes a disaster.

## The big ideas
- **Layers of protection**: basic control, alarms, operator response, safety instrumented system (SIS), relief devices, containment, emergency response.
- **SIS**: independent sensors, logic and final elements that trip the process; rated by SIL 1–4.
- **Redundancy and voting**: 1oo2, 2oo3 trade safety against spurious trips.
- **Hazardous areas**: zones (gas) by likelihood of explosive atmosphere; equipment must be certified (Ex).
- **Intrinsic safety** limits energy so sparks can't ignite gas; uses barriers.
- **Alarm management** avoids floods of nuisance alarms.

## Common mistakes
- Using the basic control system as the safety system.
- Ignoring proof testing of safety functions.

## Why process safety matters
Industrial processes handle hazards: flammable materials, toxic chemicals, high pressures and temperatures. **Process safety** prevents major accidents (fires, explosions and toxic releases) that can kill people and devastate communities. Instrumentation plays a central role.

## Layers of protection
Safety is built in **layers**, each reducing the risk:
1. Inherently safe process design.
2. The basic process control system (BPCS) keeping the process normal.
3. Alarms and operator response.
4. **Safety instrumented systems (SIS)** that automatically shut down the process.
5. Physical relief devices such as **relief valves** and rupture discs.
6. Containment (dikes), emergency response and community planning.
Each layer must be independent, so a single failure doesn't defeat several layers.

## Safety instrumented systems
An **SIS** detects dangerous conditions with dedicated sensors, decides with a safety logic solver (a safety PLC), and acts with final elements such as shutdown valves. Each safety function is assigned a **Safety Integrity Level (SIL)** from 1 to 4 based on the risk reduction needed; higher SILs require more reliable designs, redundancy and more frequent testing.

## Redundancy and voting
To improve reliability, safety systems often use multiple sensors with **voting**: **1oo2** (one out of two) trips if either sensor sees danger, giving high safety but more false trips; **2oo3** (two out of three) balances safety with avoiding nuisance trips.

## Fail-safe design and testing
Safety systems are designed **de-energise to trip**: loss of power or a broken wire causes a shutdown. Because safety systems rarely activate, hidden failures can go unnoticed, so they must be **proof tested** regularly.

## Hazardous areas
Where flammable gases may be present, electrical equipment must not ignite them. Methods include **explosion-proof** enclosures that contain any explosion, **intrinsic safety** that limits energy so sparks are too weak to ignite gas, and **purging** enclosures with clean air. Areas are classified by how likely a flammable atmosphere is.

## Management
Process safety also depends on management: hazard studies (HAZOP), management of change, training and keeping documentation up to date.

> [!summary]- Key points from the book
> - Activation energy: the amount of energy necessary to initiate a chemical reaction. Relevant to minimum ignition energy (MIE) for explosive mixtures of fuel and oxidizer, and also to intrinsic safety (preventing enough energy from reaching the process energy to possibly ignited a hazardous atmosphere).
> - Common-cause failures: when multiple functions in a system depend on a single element, failure of that element will cause all dependent functions to fail. Relevant to design of safety shutdown systems and reliability calculations.
> - Defense-in-Depth: a design philosophy relying on multiple layers of protection, the goal being to maintain some degree of protection in the event of one or more other layers failing.

> [!pagefoot]
> [[175 Source Notes|← Source notes]] [[175 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
