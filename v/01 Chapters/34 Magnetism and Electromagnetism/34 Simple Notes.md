---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 34
page: "simple"
field: "elec"
tags: ["oc/ch34", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 34"]]})
```

> [!tabs]
> [[34 Source Notes|Source]] **Simple** [[34 Trainers|Trainers]] [[34 Derivations|Derivs]] [[34 Flashcards|Flashcards]] [[34 Practice Questions|Questions]] [[34 Exam Paper|Paper]] [[34 Definitions|Defs]] [[34 Equations|Eqns]] [[33 Simple Notes|◀ 33]] [[35 Simple Notes|35 ▶]]

# 34 · Magnetism and Electromagnetism (simple)

> [!lede]
> Notes for chapter 34 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 34, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 34, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 34})
```

> [!oneline] In one sentence
> Current makes magnetic fields and changing magnetic fields make voltage; magnetomotive force drives flux through a magnetic circuit against its reluctance, iron concentrates flux until it saturates, and two coils sharing flux have mutual inductance.

## Permanent magnets (14.1)
- Magnets have north and south poles; like poles repel. Field lines run from N to S outside the magnet and show the direction a compass points.
- [[34 Definitions#Retentivity|Retentivity]] is how well a material keeps its magnetism once the magnetising force is removed (hard steel high, soft iron low).

## Electromagnetism (14.2)
- A current in a wire makes circular field lines round it (right-hand grip rule: thumb along conventional current, fingers curl with the field).
- A coil ([[34 Definitions#Solenoid|solenoid]]) concentrates the field into a bar-magnet pattern; an iron core makes an electromagnet. Uses: relays, solenoid valves, motors.

## Magnetic units (14.3)
- [[34 Definitions#Magnetomotive force|Magnetomotive force]] $\mathcal{F} = NI$ (ampere-turns) is the "push".
- [[34 Definitions#Magnetic flux|Flux]] Φ (webers) is the "flow"; flux density $B = \Phi/A$ (teslas).
- Field intensity $H = NI/l$ (A/m). [[34 Definitions#Reluctance|Reluctance]] $\mathcal{R} = \mathcal{F}/\Phi$ is the "resistance": the magnetic Ohm's law.

## Permeability and saturation (14.4)
- [[34 Definitions#Permeability|Permeability]] $\mu = B/H$; $\mu = \mu_0\mu_r$ with $\mu_0 = 4\pi\times10^{-7}$ H/m. Iron has $\mu_r$ in the hundreds or thousands.
- [[34 Definitions#Saturation|Saturation]]: past a point, more H gives little more B; the B–H curve flattens. [[34 Definitions#Hysteresis|Hysteresis]]: B lags H, so cycling the field wastes energy as heat.

## Electromagnetic induction (14.5)
- Faraday's law: a changing flux linking a coil induces a voltage $v = N\dfrac{d\Phi}{dt}$. Moving a magnet, moving a conductor or changing a current all work.
- Lenz's law: the induced current opposes the change that caused it.

## Mutual inductance (14.6)
- Two coils sharing flux: changing current in one induces voltage in the other. This is the basis of the [[34 Definitions#Transformer|transformer]].

## Magnetic fields
A magnetic field surrounds magnets and any wire carrying current. It is drawn as lines from a magnet's north pole to its south pole; the closer the lines, the stronger the field. Like poles repel and unlike poles attract. Materials such as iron, nickel and cobalt are **ferromagnetic**: they become strongly magnetised in a field because their tiny magnetic regions (domains) line up.

## Electromagnetism
In 1820 it was discovered that a current in a wire produces a magnetic field around it in circles. The **right-hand grip rule** gives its direction: grip the wire with your thumb along the conventional current and your fingers curl the way the field goes. Coiling the wire into a **solenoid** adds up the fields from each turn into a strong field along the coil's axis, and putting an iron core inside multiplies it further. This **electromagnet** can be switched on and off, which is the basis of relays, solenoid valves, loudspeakers and motors.

## Magnetic circuits
Magnetic quantities have their own version of Ohm's law. **Magnetomotive force** (MMF, ampere-turns, the "push") drives **magnetic flux** (Φ, webers) through a path with **reluctance** (the "resistance"). Iron has a low reluctance and air has a high one, so even a small air gap in a magnetic core greatly reduces the flux. **Permeability** describes how easily a material carries flux.

## Saturation and hysteresis
Iron cannot be magnetised forever: as the magnetising force increases, the flux eventually levels off because nearly all domains are aligned. This is **saturation**. When the magnetising force is reduced again, the iron keeps some magnetism (**retentivity**), and the plot of flux against magnetising force traces a loop called the **hysteresis loop**. The area of the loop is energy lost as heat each cycle, which is why transformer cores use "soft" magnetic materials with narrow loops, while permanent magnets use "hard" materials with wide loops.

## Electromagnetic induction
Faraday discovered that a *changing* magnetic field through a coil induces a voltage in it. The faster the flux changes and the more turns there are, the bigger the voltage: e = N dΦ/dt. **Lenz's law** says the induced current flows in the direction that opposes the change that caused it. Induction is how generators, transformers, inductors and many sensors work.

> [!mistake] Common mistakes
> - Expecting induction from a steady field. Only a **changing** flux induces voltage.
> - Confusing flux (Φ, Wb) with flux density (B, T).
> - Assuming iron's permeability is constant. It falls as the core saturates.

> [!summary]- Key points from the book
> - Lodestone (also called Magnetite) is a naturally-occurring ”permanent” magnet mineral. By ”permanent,” it is meant that the material maintains a magnetic field with no external help. The characteristic of any magnetic material to do so is called retentivity.
> - Ferromagnetic materials are easily magnetized.
> - Paramagnetic materials are magnetized with more difficulty.
> - Diamagnetic materials actually tend to repel external magnetic fields by magnetizing in the opposite direction.
> - When electrons flow through a conductor, a magnetic field will be produced around that conductor.
> - The left-hand rule states that the magnetic flux lines produced by a current-carrying wire will be oriented the same direction as the curled fingers of a person’s left hand (in the ”hitchhiking” position), with the thumb pointing in the direction of electron flow.
> - The magnetic field force produced by a current-carrying wire can be greatly increased by shaping the wire into a coil instead of a straight line. If wound in a coil shape, the magnetic field will be oriented along the axis of the coil’s length.
> - The magnetic field force produced by an electromagnet (called the magnetomotive force, or mmf), is proportional to the product (multiplication) of the current through the electromagnet and the number of complete coil ”turns” formed by the wire.
> - The permeability of a material changes with the amount of magnetic flux forced through it.
> - The specific relationship of force to flux (field intensity H to flux density B) is graphed in a form called the normal magnetization curve.
> - It is possible to apply so much magnetic field force to a ferromagnetic material that no more flux can be crammed into it. This condition is known as magnetic saturation.
> - When the retentivity of a ferromagnetic substance interferes with its re-magnetization in the opposite direction, a condition known as hysteresis occurs.
> - A magnetic field of changing intensity perpendicular to a wire will induce a voltage along the length of that wire. The amount of voltage induced depends on the rate of change of the magnetic field flux and the number of turns of wire (if coiled) exposed to the change in flux.
> - Faraday’s equation for induced voltage: e = N(dΦ/dt)
> - A current-carrying wire will experience an induced voltage along its length if the current changes (thus changing the magnetic field flux perpendicular to the wire, thus inducing voltage according to Faraday’s formula). A device built specifically to take advantage of this effect is called an inductor.
> - Mutual inductance is where the magnetic field generated by a coil of wire induces voltage in an adjacent coil of wire.
> - A transformer is a device constructed of two or more coils in close proximity to each other, with the express purpose of creating a condition of mutual inductance between the coils.
> - Transformers only work with changing voltages, not steady voltages. Thus, they may be classified as an AC device and not a DC device.

> [!pagefoot]
> [[34 Source Notes|← Source notes]] [[34 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
