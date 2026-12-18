---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 23
page: "simple"
field: "elec"
tags: ["oc/ch23", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 23"]]})
```

> [!tabs]
> [[23 Source Notes|Source]] **Simple** [[23 Trainers|Trainers]] [[23 Derivations|Derivs]] [[23 Flashcards|Flashcards]] [[23 Practice Questions|Questions]] [[23 Exam Paper|Paper]] [[23 Definitions|Defs]] [[23 Equations|Eqns]] [[22 Simple Notes|◀ 22]] [[24 Simple Notes|24 ▶]]

# 23 · Electrical Safety (simple)

> [!lede]
> Notes for chapter 23 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 23, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 23, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 23})
```

> [!oneline] In one sentence
> It is current through the body, not voltage, that injures, but voltage is what drives that current through the body's resistance, so safe practice is about removing energy sources, breaking paths and never becoming part of a circuit.

## Why it matters (3.1–3.2)
- Electric shock disrupts the nervous system. Around 1–10 mA is felt; above about 10–20 mA AC muscles can lock ("can't let go"); around 100 mA across the chest can cause [[23 Definitions#Ventricular fibrillation|ventricular fibrillation]].
- AC at 50/60 Hz is more dangerous than DC at the same level because it repeatedly triggers the muscles; DC tends to cause a single violent contraction.
- Current also burns tissue by heating ($I^2R$), especially at entry and exit points.

## Shock current path (3.3)
- Current must have a complete path. A bird on one wire is safe because there is no voltage between its feet.
- Touching one live conductor while standing on earth makes a path through you to ground, because most power systems are earthed (grounded) on one side.
- Hand-to-hand and hand-to-foot paths cross the chest, so they are the most dangerous.

## Ohm's law again (3.4)
- Body current $I = E/R_{body}$. Dry skin may be 100 kΩ or more; wet, cut or sweaty skin can fall below 1 kΩ, so the same voltage can be harmless or lethal.
- Contact area and pressure matter: a firm grip lowers resistance.
- So "low voltage" is not automatically safe; 30 V is often quoted as a rough threshold for concern.

## Safe practices (3.5)
- [[23 Definitions#Lock-out/tag-out|Lock-out/tag-out]]: switch off, lock the disconnect, tag it, then **test for zero energy** with a meter you have checked on a known live source.
- Treat all circuits as live until proven otherwise. Discharge capacitors. Watch for stored energy (springs, pressure, gravity).
- Work with one hand where possible to avoid a hand-to-hand path through the chest.

## Emergency response (3.6)
- Do not touch a victim still in contact with the source. Switch off first, or move them with a dry non-conducting object.
- Call for help, then check breathing and start CPR if needed. Victims of "can't let go" shocks may need treatment even if they seem fine.

## Common hazards and safe design (3.7–3.8)
- Wet conditions, damaged insulation, metal tools and jewellery all lower resistance or create paths.
- Safe circuit design: [[23 Definitions#Earthing (grounding)|earthing]] metal cases so a fault blows the fuse; fuses and circuit breakers; double insulation; [[23 Definitions#RCD (GFCI)|RCDs/GFCIs]] that trip when live and neutral currents differ by a few mA.

## Safe meter use (3.9)
- Set the meter to the right function and range before connecting. Never put an ammeter across a voltage source (it is a short circuit).
- Use leads and meters rated for the category (CAT rating) of the circuit.

## Why current, not voltage, is what hurts
Electric shock is caused by current passing through the body. Currents of just a few milliamperes can be felt, around 10–20 mA can make muscles contract so you cannot let go, and around 50–100 mA across the chest can disturb the heart's rhythm and kill. Voltage matters because it drives current through the body's resistance: by Ohm's law, a higher voltage pushes more current through the same body. Dry skin has a high resistance, but wet or broken skin can lower it dramatically, which is why water and electricity are such a dangerous combination.

## The path matters
The most dangerous path for current is through the chest, for example hand to hand or hand to foot, because it crosses the heart. That is why some technicians keep one hand in a pocket when probing live circuits: it stops current finding a path across the chest.

## Safe working practice
The safest circuit is a dead one. Before working on equipment:
1. Switch off and **isolate** the supply.
2. **Lock out and tag out**: fit your own lock to the isolator so nobody can switch it back on, with a tag saying who is working on it.
3. **Test** that the circuit is dead with a voltage tester, and check the tester on a known live source before and after, so a faulty tester doesn't fool you.
4. Discharge stored energy, such as capacitors.
Only then is it safe to touch conductors.

## Protective devices
**Fuses** and **circuit breakers** protect wiring by cutting the supply when the current is too high, preventing fires. They do not protect people, because a dangerous body current is far smaller than the current needed to blow a fuse. People are protected by **earthing (grounding)**, which gives fault current a safe path and trips the protection, and by **RCDs/GFCIs**, which compare the current going out on the live conductor with the current coming back on neutral. If a few milliamperes go missing (perhaps through a person), they trip within a fraction of a second.

## First aid
If someone is being shocked, do not touch them. Switch off the supply first, or move them away from the conductor with something non-conductive such as dry wood. Then call for help, and give CPR if they are not breathing normally. Even a shock that seems minor can affect the heart, so medical advice should be sought.

> [!mistake] Common mistakes
> - Saying "it's the volts that kill". Current kills; voltage drives it.
> - Thinking switched-off means safe. Always test for absence of voltage, and remember stored energy.
> - Grabbing a victim who is still in contact with the source.

> [!summary]- Key points from the book
> - Electric current is capable of producing deep and severe burns in the body due to power dissipation across the body’s electrical resistance.
> - Tetanus is the condition where muscles involuntarily contract due to the passage of external electric current through the body. When involuntary contraction of muscles controlling the fingers causes a victim to be unable to let go of an energized conductor, the victim is said to be ”froze on the circuit.”
> - Diaphragm (lung) and heart muscles are similarly affected by electric current. Even currents too small to induce tetanus can be strong enough to interfere with the heart’s pacemaker neurons, causing the heart to flutter instead of strongly beat.
> - Direct current (DC) is more likely to cause muscle tetanus than alternating current (AC), making DC more likely to ”freeze” a victim in a shock scenario. However, AC is more likely to cause a victim’s heart to fibrillate, which is a more dangerous condition for the victim after the shocking current has been halted.
> - Electric shock can only occur when contact is made between two points of a circuit; when voltage is applied across a victim’s body.
> - Power circuits usually have a designated point that is ”grounded:” firmly connected to metal rods or plates buried in the dirt to ensure that one side of the circuit is always at ground potential (zero voltage between that point and earth ground).
> - A ground fault is an accidental connection between a circuit conductor and the earth (ground).
> - Special, insulated shoes and mats are made to protect persons from shock via ground conduction, but even these pieces of gear must be in clean, dry condition to be effective. Normal footwear is not good enough to provide protection from shock by insulating its wearer from the earth.
> - Though dirt is a poor conductor, it can conduct enough current to injure or kill a human being.
> - Harm to the body is a function of the amount of shock current. Higher voltage allows for the production of higher, more dangerous currents. Resistance opposes current, making high resistance a good protective measure against shock.
> - Any voltage above 30 is generally considered to be capable of delivering dangerous shock currents.
> - Metal jewelry is definitely bad to wear when working around electric circuits. Rings, watchbands, necklaces, bracelets, and other such adornments provide excellent electrical contact with your body, and can conduct current themselves enough to produce skin burns, even with low voltages.
> - Low voltages can still be dangerous even if they’re too low to directly cause shock injury. They may be enough to startle the victim, causing them to jerk back and contact something more dangerous in the near vicinity.
> - When necessary to work on a ”live” circuit, it is best to perform the work with one hand so as to prevent a deadly hand-to-hand (through the chest) shock current path.
> - Zero Energy State: When a circuit, device, or system has been secured so that no potential energy exists to harm someone working on it.
> - Disconnect switch devices must be present in a properly designed electrical system to allow for convenient readiness of a Zero Energy State.
> - Temporary grounding or shorting wires may be connected to a load being serviced for extra protection to personnel working on that load.
> - Lock-out/Tag-out works like this: when working on a system in a Zero Energy State, the worker places a personal padlock or combination lock on every energy disconnect device relevant to his or her task on that system. Also, a tag is hung on every one of those locks describing the nature and duration of the work to be done, and who is doing it.
> - Always verify that a circuit has been secured in a Zero Energy State with test equipment after ”locking it out.” Be sure to test your meter before and after checking the circuit to verify that it is working properly.
> - When the time comes to actually make contact with the conductor(s) of a supposedly dead power system, do so first with the back of one hand, so that if a shock should occur, the muscle reaction will pull the fingers away from the conductor.
> - A person being shocked needs to be disconnected from the source of electrical power. Locate the disconnecting switch/breaker and turn it off. Alternatively, if the disconnecting device cannot be located, the victim can be pried or pulled from the circuit by an insulated object such as a dry wood board, piece of nonmetallic conduit, or rubber electrical cord.
> - Victims need immediate medical response: check for breathing and pulse, then apply CPR as necessary to maintain oxygenation.
> - If a victim is still conscious after having been shocked, they need to be closely monitored and cared for until trained emergency response personnel arrive. There is danger of physiological shock, so keep the victim warm and comfortable.
> - Shock victims may suffer heart trouble up to several hours after being shocked. The danger of electric shock does not end after the immediate medical attention.
> - Wet conditions increase risk of electric shock by lowering skin resistance.
> - Immediately replace worn or damaged extension cords and power tools. You can prevent innocent use of a bad cord or tool by cutting the male plug off the cord (while its unplugged from the receptacle, of course).
> - Power lines are very dangerous and should be avoided at all costs. If you see a line about to hit the ground, stand on one foot or run (only one foot contacting the ground) to prevent shock from voltage dropped across the ground between the line and the system ground point.
> - Power systems often have one side of the voltage supply connected to earth ground to ensure safety at that point.
> - The ”grounded” conductor in a power system is called the neutral conductor, while the ungrounded conductor is called the hot.
> - Grounding in power systems exists for the sake of personnel safety, not the operation of the load(s).
> - Electrical safety of an appliance or other load can be improved by good engineering: polarized plugs, double insulation, and three-prong ”grounding” plugs are all ways that safety can be maximized on the load side.
> - A meter capable of checking for voltage, current, and resistance is called a multimeter.
> - As voltage is always relative between two points, a voltage-measuring meter (”voltmeter”) must be connected to two points in a circuit in order to obtain a good reading. Be careful not to touch the bare probe tips together while measuring voltage, as this will create a short-circuit!
> - Remember to always check for both AC and DC voltage when using a multimeter to check for the presence of hazardous voltage on a circuit. Make sure you check for voltage between all pair-combinations of conductors, including between the individual conductors and ground!
> - When in the voltage-measuring (”voltmeter”) mode, multimeters have very high resistance between their leads.
> - Never try to read resistance or continuity with a multimeter on a circuit that is energized. At best, the resistance readings you obtain from the meter will be inaccurate, and at worst the meter may be damaged and you may be injured.
> - Current measuring meters (”ammeters”) are always connected in a circuit so the electrons have to flow through the meter.
> - When in the current-measuring (”ammeter”) mode, multimeters have practically no resistance between their leads. This is intended to allow electrons to flow through the meter with the least possible difficulty. If this were not the case, the meter would add extra resistance in the circuit, thereby affecting the current.

> [!pagefoot]
> [[23 Source Notes|← Source notes]] [[23 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
