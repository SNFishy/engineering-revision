---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 128
page: "simple"
field: "ac"
tags: ["oc/ch128", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 128"]]})
```

> [!tabs]
> [[128 Source Notes|Source]] **Simple** [[128 Trainers|Trainers]] [[128 Derivations|Derivs]] [[128 Flashcards|Flashcards]] [[128 Practice Questions|Questions]] [[128 Exam Paper|Paper]] [[128 Definitions|Defs]] [[128 Equations|Eqns]] [[127 Simple Notes|◀ 127]] [[129 Simple Notes|129 ▶]]

# 128 · Transformers (simple)

> [!lede]
> Notes for chapter 128 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 128, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 128, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 128})
```

> [!oneline] In one sentence
> A transformer uses mutual induction between two coils on an iron core to change AC voltage in the ratio of the turns, V_s/V_p = N_s/N_p, while (ideally) keeping power the same.

## The big ideas
- **Turns ratio**: V_s/V_p = N_s/N_p; I_s/I_p = N_p/N_s.
- **Step-up** has more secondary turns; **step-down** has fewer.
- **Power**: ideally V_pI_p = V_sI_s. Real transformers are 95–99% efficient.
- **Losses**: copper (I²R), core (hysteresis and eddy currents). Laminated cores cut eddy currents.
- **Impedance matching**: Z_p = Z_s × (N_p/N_s)².
- **Transformers don't work on steady DC**: no changing flux.
- **Types**: isolation, autotransformer, current and potential (instrument) transformers.

## Common mistakes
- Thinking a step-up transformer increases power.
- Forgetting that current changes the opposite way to voltage.

## How a transformer works
A **transformer** has two coils, the **primary** and **secondary**, wound on a shared iron core. AC in the primary creates a changing magnetic flux in the core, which induces a voltage in the secondary by mutual induction. Transformers only work with AC, because a steady DC flux induces no voltage.

## Turns ratio
The voltage ratio equals the **turns ratio**: V_s/V_p = N_s/N_p. A **step-up** transformer has more secondary turns, raising voltage; a **step-down** transformer has fewer. Because an ideal transformer conserves power (V_p I_p = V_s I_s), stepping voltage up steps current down by the same ratio.

*Worked example.* A 230 V primary with 1,150 turns and a secondary with 60 turns gives V_s = 230 × 60/1,150 = 12 V. If the secondary supplies 5 A, the primary draws about 5 × 12/230 = 0.26 A.

## Impedance transformation
A transformer also changes how a load appears to the source: the load impedance seen at the primary is Z_p = Z_s × (N_p/N_s)². Audio and radio circuits use this to match loads, for example connecting an 8 Ω loudspeaker to an amplifier that needs a higher impedance.

## Why power is transmitted at high voltage
Power lost in cables is I²R. For a given power, raising the voltage reduces the current, and the losses fall with the square of the current. That is why power stations step up to hundreds of kilovolts for transmission, and substations step down for distribution and homes.

## Losses and efficiency
Real transformers have **copper losses** (I²R in the windings), **core losses** (hysteresis and **eddy currents**, reduced by using laminated cores of special steel), and leakage flux. Large transformers are over 98% efficient. They are rated in VA (volt-amperes), since their heating depends on current regardless of power factor.

## Special transformers
**Autotransformers** use one winding with a tap, saving copper. **Isolation transformers** (1:1 ratio) separate circuits electrically for safety. **Current transformers** measure large currents safely; their secondary must never be open-circuited while current flows, because dangerously high voltages are produced.

> [!summary]- Key points from the book
> - Mutual inductance is where the magnetic flux of two or more inductors are “linked” so that voltage is induced in one coil proportional to the rate-of-change of current in another.
> - A transformer is a device made of two or more inductors, one of which is powered by AC, inducing an AC voltage across the second inductor. If the second inductor is connected to a load, power will be electromagnetically coupled from the first inductor’s power source to that load.
> - The powered inductor in a transformer is called the primary winding. The unpowered inductor in a transformer is called the secondary winding.
> - Magnetic flux in the core (Φ) lags 90o behind the source voltage waveform. The current drawn by the primary coil from the source to produce this flux is called the magnetizing current, and it also lags the supply voltage by 90o.
> - Total primary current in an unloaded transformer is called the exciting current, and is comprised of magnetizing current plus any additional current necessary to overcome core losses. It is never perfectly sinusoidal in a real transformer, but may be made more so if the transformer is designed and operated so that magnetic flux density is kept to a minimum.
> - Core flux induces a voltage in any coil wrapped around the core. The induces voltage(s) are ideally in- phase with the primary winding source voltage and share the same waveshape.
> - Any current drawn through the secondary winding by a load will be “reflected” to the primary winding and drawn from the voltage source, as if the source were directly powering a similar load.
> - Transformers “step up” or “step down” voltage according to the ratios of primary to secondary wire turns.
> - By being able to transfer power from one circuit to another without the use of interconnecting conductors between the two circuits, transformers provide the useful feature of electrical isolation.
> - Transformers designed to provide electrical isolation without stepping voltage and current either up or down are called isolation transformers.
> - The phase relationships for voltage and current between primary and secondary circuits of a transformer are direct: ideally, zero phase shift.
> - The dot convention is a type of polarity marking for transformer windings showing which end of the winding is which, relative to the other windings.
> - Transformers can be equipped with more than just a single primary and single secondary winding pair. This allows for multiple step-up and/or step-down ratios in the same device.
> - Transformer windings can also be “tapped:” that is, intersected at many points to segment a single winding into sections.
> - Variable transformers can be made by providing a movable arm that sweeps across the length of a winding, making contact with the winding at any point along its length. The winding, of course, has to be bare (no insulation) in the area where the arm sweeps.
> - An autotransformer is a single, tapped inductor coil used to step up or step down voltage like a transformer, except without providing electrical isolation.
> - A Variac is a variable autotransformer.
> - Voltage regulation is the measure of how well a power transformer can maintain constant secondary voltage given a constant primary voltage and wide variance in load current. The lower the percentage (closer to zero), the more stable the secondary voltage and the better the regulation it will provide.
> - A ferroresonant transformer is a special transformer designed to regulate voltage at a stable level despite wide variation in input voltage.
> - Transformers can be used to transform impedance as well as voltage and current. When this is done to improve power transfer to a load, it is called impedance matching.
> - A Potential Transformer (PT) is a special instrument transformer designed to provide a precise voltage step-down ratio for voltmeters measuring high power system voltages.
> - A Current Transformer (CT) is another special instrument transformer designed to step down the current through a power line to a safe level for an ammeter to measure.
> - An air-core transformer is one lacking a ferromagnetic core.
> - A Tesla Coil is a resonant, air-core, step-up transformer designed to produce very high AC voltages at high frequency.
> - A saturable reactor is a special type of inductor, the inductance of which can be controlled by the DC current through a second winding around the same core. With enough DC current, the magnetic core can be saturated, decreasing the inductance of the power winding in a controlled fashion.
> - A Scott-T transformer converts 3-φ power to 2-φ power and vice versa.
> - A linear variable differential transformer, also known as an LVDT, is a distance measuring device. It has a movable ferromagnetic core to vary the coupling between the excited primary and a pair of secondaries.
> - Power transformers are limited in the amount of power they can transfer from primary to secondary winding(s). Large units are typically rated in VA (volt-amps) or kVA (kilo volt-amps).
> - Resistance in transformer windings contributes to inefficiency, as current will dissipate heat, wasting energy.
> - A winding design goal is to determine the minimum numper of primary turns and wire size that will not saturate and overheat the core.
> - Magnetic effects in a transformer’s iron core also contribute to inefficiency. Among the effects are eddy currents (circulating induction currents in the iron core) and hysteresis (power lost due to overcoming the tendency of iron to magnetize in a particular direction).
> - Increased frequency results in increased power losses within a power transformer. The presence of harmonics in a power system is a source of frequencies significantly higher than normal, which may cause overheating in large transformers.
> - Both transformers and inductors harbor certain unavoidable amounts of capacitance due to wire insulation (dielectric) separating winding turns from the iron core and from each other. This capacitance can be significant enough to give the transformer a natural resonant frequency, which can be problematic in signal applications.
> - Leakage inductance is caused by magnetic flux not being 100% coupled between windings in a transformer. Any flux not involved with transferring energy from one winding to another will store and release energy, which is how (self-) inductance works. Leakage inductance tends to worsen a transformer’s voltage regulation (secondary voltage “sags” more for a given amount of load current).
> - Magnetic saturation of a transformer core may be caused by excessive primary voltage, operation at too low of a frequency, and/or by the presence of a DC current in any of the windings. Saturation may be minimized or avoided by conservative design, which provides an adequate margin of safety between peak magnetic flux density values and the saturation limits of the core.
> - Transformers often experience significant inrush currents when initially connected to an AC voltage source. Inrush current is most severe when connection to the AC source is made at the moment instantaneous source voltage is zero.
> - Noise is a common phenomenon exhibited by transformers – especially power transformers – and is primarily caused by magnetostriction of the core. Physical forces causing winding vibration may also generate noise under conditions of heavy (high current) secondary winding load.

> [!pagefoot]
> [[128 Source Notes|← Source notes]] [[128 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
