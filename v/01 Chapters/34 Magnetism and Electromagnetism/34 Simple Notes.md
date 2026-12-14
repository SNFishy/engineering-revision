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
> Short notes for chapter 34: the key ideas in plain words, then the common mistakes.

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

> [!mistake] Common mistakes
> - Expecting induction from a steady field. Only a **changing** flux induces voltage.
> - Confusing flux (Φ, Wb) with flux density (B, T).
> - Assuming iron's permeability is constant. It falls as the core saturates.

> [!pagefoot]
> [[34 Source Notes|← Source notes]] [[34 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
