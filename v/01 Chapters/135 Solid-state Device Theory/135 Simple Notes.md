---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 135
page: "simple"
field: "semi"
tags: ["oc/ch135", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 135"]]})
```

> [!tabs]
> [[135 Source Notes|Source]] **Simple** [[135 Trainers|Trainers]] [[135 Derivations|Derivs]] [[135 Flashcards|Flashcards]] [[135 Practice Questions|Questions]] [[135 Exam Paper|Paper]] [[135 Definitions|Defs]] [[135 Equations|Eqns]] [[134 Simple Notes|◀ 134]] [[136 Simple Notes|136 ▶]]

# 135 · Solid-state Device Theory (simple)

> [!lede]
> Notes for chapter 135 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 135, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 135, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 135})
```

> [!oneline] In one sentence
> Semiconductors like silicon conduct between conductors and insulators, and doping them with impurities makes n-type (extra electrons) or p-type (holes) material whose junction is the basis of every diode and transistor.

## The big ideas
- **Silicon** has 4 valence electrons in a crystal lattice.
- **Doping**: pentavalent atoms (phosphorus) give n-type with free electrons; trivalent (boron) give p-type with holes.
- **Majority carriers**: electrons in n-type, holes in p-type.
- **PN junction**: carriers diffuse across, leaving a depletion region with a built-in voltage (~0.7 V for silicon).
- **Forward bias** shrinks the depletion region and conducts; **reverse bias** widens it and blocks.
- **Temperature** raises intrinsic conduction.

## Common mistakes
- Thinking p-type is positively charged overall (it is neutral).
- Mixing up which dopant gives which type.

## What semiconductors are
**Semiconductors** like silicon have conductivity between conductors and insulators. In a pure silicon crystal, each atom shares its four outer electrons with neighbours in covalent bonds, so few electrons are free. Heat or light can break some bonds, creating free electrons and **holes** (missing electrons that behave like positive charges). Both electrons and holes carry current.

## Band theory
In **band theory**, electrons can only have energies in certain bands. In conductors, the conduction band is partly full, so electrons move easily. In insulators, a large **band gap** separates the full valence band from the empty conduction band. In semiconductors, the gap is small (about 1.1 eV in silicon), so some electrons can jump across at room temperature, and more as temperature rises, which is why semiconductor conductivity increases with temperature.

## Doping
Adding tiny amounts of impurities (**doping**) dramatically changes conductivity:
- **N-type**: adding atoms with five outer electrons (such as phosphorus) provides extra free electrons. Electrons are the **majority carriers**.
- **P-type**: adding atoms with three outer electrons (such as boron) creates holes, which are the majority carriers.
The material stays electrically neutral; doping just provides mobile carriers.

## The PN junction
When P-type and N-type materials meet, electrons diffuse from N to P and holes from P to N, recombining near the boundary. This leaves a **depletion region** with no free carriers and a built-in electric field, creating a **barrier potential** of about 0.7 V in silicon (0.3 V in germanium).

- **Forward bias** (P positive, N negative) reduces the barrier; once the applied voltage exceeds it, current flows easily.
- **Reverse bias** widens the depletion region and only a tiny leakage current flows, until **breakdown** at high reverse voltage.

## From physics to devices
The PN junction is the basis of diodes, and combining junctions gives transistors. Understanding carriers, doping and junctions explains how all these devices switch and amplify, and why they are sensitive to temperature.

> [!summary]- Key points from the book
> - Electrons in atoms exist in “clouds” of distributed probability, not as discrete chunks of matter orbiting the nucleus like tiny satellites, as common illustrations of atoms show.
> - The Principal Quantum Number (n) describes the basic level or shell that an electron resides in. The larger this number, the greater radius the electron cloud has from the atom’s nucleus, and the greater that electron’s energy. Principal quantum numbers are whole numbers (positive integers).
> - The Angular Momentum Quantum Number (l) describes the shape of the electron cloud within a particular shell or level, and is often known as the “subshell.” There are as many subshells (electron cloud shapes) in any given shell as that shell’s principal quantum number. Angular momentum quantum numbers are positive integers beginning at zero and ending at one less than the principal quantum number (n-1).
> - The Spin Quantum Number (ms) describes another property of an electron, and may be a value of +1/2 or -1/2.
> - Pauli’s Exclusion Principle says that no two electrons in an atom may share the exact same set of quantum numbers. Therefore, no more than two electrons may occupy each orbital (spin=1/2 and spin=-1/2), 2l+1 orbitals in every subshell, and n subshells in every shell, and no more.
> - Spectroscopic notation is a convention for denoting the electron configuration of an atom. Shells are shown as whole numbers, followed by subshell letters (s,p,d,f), with superscripted numbers totaling the number of electrons residing in each respective subshell.
> - An atom’s chemical behavior is solely determined by the electrons in the unfilled shells. Low-level shells that are completely filled have little or no effect on the chemical bonding characteristics of elements.
> - Elements with completely filled electron shells are almost entirely unreactive, and are called noble (formerly known as inert).
> - Atoms try to form a complete outer, valence, shell of 8-electrons (2-electrons for the innermost shell). Atoms may donate a few electrons to expose an underlying shell of 8, accept a few electrons to complete a shell, or share electrons to complete a shell.
> - Atoms often form ordered arrays of ions or atoms in a rigid structure known as a crystal.
> - A neutral atom may form a positive ion by donating an electron.
> - A neutral atom may form a negative ion by accepting an electron
> - The group IVA semiconductors: C, Si, Ge crystallize into a diamond structure. Each atom in the crystal is part of a giant molecule, bonding to four other atoms.
> - Energy is required to remove an electron from the valence band to a higher unoccupied band, a conduction band. More energy is required to move between shells, less between subshells.
> - Since the valence and conduction bands overlap in metals, little energy removes an electron. Metals are excellent conductors.
> - The large gap between the valence and conduction bands of an insulator requires high energy to remove an electron. Thus, insulators do not conduct.
> - Semiconductors have a small non-overlapping gap between the valence and conduction bands. Pure semiconductors are neither good insulators nor conductors. Semiconductors are semi-conductive.
> - Intrinsic semiconductor materials, pure to 1 part in 10 billion, are poor conductors.
> - N-type semiconductor is doped with a pentavalent impurity to create free electrons. Such a material is conductive. The electron is the majority carrier.
> - P-type semiconductor, doped with a trivalent impurity, has an abundance of free holes. These are positive charge carriers. The P-type material is conductive. The hole is the majority carrier.
> - Most semiconductors are based on elements from group IVA of the periodic table, silicon being the most prevalent. Germanium is all but obsolete. Carbon (diamond) is being developed.
> - Compound semiconductors such as silicon carbide (group IVA) and gallium arsenide (group III-V) are widely used.
> - PN junctions are fabricated from a monocrystalline piece of semiconductor with both a P-type and N-type region in proximity at a junction.
> - The transfer of electrons from the N side of the junction to holes annihilated on the P side of the junction produces a barrier voltage. This is 0.6 to 0.7 V in silicon, and varies with other semiconductors.
> - A forward biased PN junction conducts a current once the barrier voltage is overcome. The external applied potential forces majority carriers toward the junction where recombination takes place, allowing current flow.
> - A reverse biased PN junction conducts almost no current. The applied reverse bias attracts majority carriers away from the junction. This increases the thickness of the nonconducting depletion region.
> - Reverse biased PN junctions show a temperature dependent reverse leakage current. This is less than a µA in small silicon diodes.
> - Point contact diodes have superb high frequency characteristics, usable well into the microwave frequencies.
> - Junction diodes range in size from small signal diodes to power rectifiers capable of 1000’s of amperes.
> - The level of doping near the junction determines the reverse breakdown voltage. Light doping produces a high voltage diode. Heavy doping produces a lower breakdown voltage, and increases reverse leakage current. Zener diodes have a lower breakdown voltage because of heavy doping.
> - Bipolar transistors conduct current using both electrons and holes in the same device.
> - Operation of a bipolar transistor as a current amplifier requires that the collector-base junction be reverse biased and the emitter-base junction be forward biased.
> - A transistor differs from a pair of back to back diodes in that the base, the center layer, is very thin. This allows majority carriers from the emitter to diffuse as minority carriers through the base into the depletion region of the base-collector junction, where the strong electric field collects them.
> - Emitter efficiency is improved by heavier doping compared with the collector. Emitter efficiency: α = IC/IE, 0.99 for small signal devices
> - Current gain is β=IC/IB, 100 to 300 for small signal transistors.
> - The unipolar junction field effect transistor (FET or JFET) is so called because conduction in the channel is due to one type of carrier
> - The JFET source, gate, and drain correspond to the BJT’s emitter, base, and collector, respectively.
> - Application of reverse bias to the gate varies the channel resistance by expanding the gate diode depletion region.
> - MOSFET’s are unipoar conduction devices, conduction with one type of charge carrier, like a FET, but unlike a BJT.
> - A MOSFET is a voltage controlled device like a FET. A gate voltage input controls the source to drain current.

> [!pagefoot]
> [[135 Source Notes|← Source notes]] [[135 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
