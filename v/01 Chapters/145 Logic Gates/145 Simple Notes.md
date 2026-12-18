---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 145
page: "simple"
field: "digital"
tags: ["oc/ch145", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 145"]]})
```

> [!tabs]
> [[145 Source Notes|Source]] **Simple** [[145 Trainers|Trainers]] [[145 Derivations|Derivs]] [[145 Flashcards|Flashcards]] [[145 Practice Questions|Questions]] [[145 Exam Paper|Paper]] [[145 Definitions|Defs]] [[145 Equations|Eqns]] [[144 Simple Notes|◀ 144]] [[146 Simple Notes|146 ▶]]

# 145 · Logic Gates (simple)

> [!lede]
> Notes for chapter 145 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 145, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 145, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 145})
```

> [!oneline] In one sentence
> Logic gates are the building blocks of digital circuits: each gives a 0 or 1 output from its inputs according to a truth table, and NAND or NOR alone can build any logic function.

## The big ideas
- **NOT**: inverts. **AND**: 1 only if all inputs are 1. **OR**: 1 if any input is 1.
- **NAND, NOR**: AND and OR followed by NOT; each is **universal**.
- **XOR**: 1 if inputs differ; **XNOR**: 1 if they match (equality).
- **Logic families**: TTL (5 V) and CMOS (wide supply, very low static power).
- **Logic levels**: defined voltage bands for 0 and 1 with noise margins.
- **Fan-out**: how many inputs one output can drive.

## Common mistakes
- Confusing XOR with OR when both inputs are 1.
- Leaving CMOS inputs floating.

## What logic gates are
**Logic gates** are circuits that make decisions with binary signals. Each gate has one or more inputs and an output that depends on the inputs according to a rule. A **truth table** lists the output for every combination of inputs. Gates are the building blocks of all digital systems, from calculators to computers.

## The basic gates
- **NOT** (inverter): output is the opposite of the input.
- **AND**: output is 1 only if all inputs are 1.
- **OR**: output is 1 if any input is 1.
- **NAND**: AND followed by NOT; output is 0 only if all inputs are 1.
- **NOR**: OR followed by NOT; output is 1 only if all inputs are 0.
- **XOR** (exclusive OR): output is 1 if the inputs are different.
- **XNOR**: output is 1 if the inputs are the same (an equality detector).

## Universal gates
**NAND** and **NOR** gates are called **universal** because any other gate, and so any logic circuit, can be built from just one of these types. This is useful in manufacturing, where using one gate type simplifies production.

## Logic families
Gates are built from transistors. **TTL** (transistor-transistor logic) uses bipolar transistors and a 5 V supply. **CMOS** uses MOSFETs and consumes very little power, and is used in almost all modern chips. Logic families define voltage levels: for example, in 5 V CMOS, below about 1.5 V reads as 0 and above about 3.5 V as 1. Inputs between these levels are undefined, and **floating** (unconnected) inputs can read randomly, so unused inputs must be tied high or low.

## Real-world details
Gates take time to switch (**propagation delay**), a few nanoseconds, which limits how fast circuits can run. They can only drive a limited number of other gates (**fan-out**). **Open-collector** (or open-drain) outputs can be connected together and need pull-up resistors. **Tri-state** outputs can be switched to a high-impedance state, letting many devices share a bus.

## Building systems
Combining gates gives circuits that add numbers, compare values, select data and store information, which is the subject of the following chapters.

> [!summary]- Key points from the book
> - In digital circuits, binary bit values of 0 and 1 are represented by voltage signals measured in reference to a common circuit point called ground. An absence of voltage represents a binary ”0” and the presence of full DC supply voltage represents a binary ”1.”
> - A logic gate, or simply gate, is a special form of amplifier circuit designed to input and output logic level voltages (voltages intended to represent binary bits). Gate circuits are most commonly represented in a schematic by their own unique symbols rather than by their constituent transistors and resistors.
> - Just as with operational amplifiers, the power supply connections to gates are often omitted in schematic diagrams for the sake of simplicity.
> - A truth table is a standard way of representing the input/output relationships of a gate circuit, listing all the possible input logic level combinations with their respective output logic levels.
> - An inverter, or NOT, gate is one that outputs the opposite state as what is input. That is, a ”low” input (0) gives a ”high” output (1), and vice versa.
> - Gate circuits constructed of resistors, diodes and bipolar transistors as illustrated in this section are called TTL. TTL is an acronym standing for Transistor-to-Transistor Logic. There are other design methodologies used in gate circuits, some which use field-effect transistors rather than bipolar transistors.
> - A gate is said to be sourcing current when it provides a path for current between the output terminal and the positive side of the DC power supply (Vcc). In other words, it is connecting the output terminal to the power source (+V).
> - A gate is said to be sinking current when it provides a path for current between the output terminal and ground. In other words, it is grounding (sinking) the output terminal.
> - Gate circuits with totem pole output stages are able to both source and sink current. Gate circuits with open-collector output stages are only able to sink current, and not source current. Open-collector gates are practical when used to drive TTL gate inputs because TTL inputs don’t require current sourcing.
> - Two inverter, or NOT, gates connected in ”series” so as to invert, then re-invert, a binary bit perform the function of a buffer. Buffer gates merely serve the purpose of signal amplification: taking a ”weak” signal source that isn’t capable of sourcing or sinking much current, and boosting the current capacity of the signal so as to be able to drive a load.
> - Buffer circuits are symbolized by a triangle symbol with no inverter ”bubble.”
> - Buffers, like inverters, may be made in open-collector output or totem pole output forms.
> - Rule for an AND gate: output is ”high” only if first input and second input are both ”high.”
> - Rule for an OR gate: output is ”high” if input A or input B are ”high.”
> - Rule for a NAND gate: output is not ”high” if both the first input and the second input are ”high.”
> - Rule for a NOR gate: output is not ”high” if either the first input or the second input are ”high.”
> - A Negative-AND gate behaves like a NOR gate.
> - A Negative-OR gate behaves like a NAND gate.
> - Rule for an Exclusive-OR gate: output is ”high” if the input logic levels are different.
> - Rule for an Exclusive-NOR gate: output is ”high” if the input logic levels are the same.
> - A TTL NAND gate can be made by taking a TTL inverter circuit and adding another input.
> - An AND gate may be created by adding an inverter stage to the output of the NAND gate circuit.
> - An OR gate may be created by adding an inverter stage to the output of the NOR gate circuit.
> - CMOS logic gates are made of IGFET (MOSFET) transistors rather than bipolar junction transistors.
> - CMOS gate inputs are sensitive to static electricity. They may be damaged by high voltages, and they may assume any logic level if left floating.
> - Pullup and pulldown resistors are used to prevent a CMOS gate input from floating if being driven by a signal source capable only of sourcing or sinking current.
> - CMOS gates dissipate far less power than equivalent TTL gates, but their power dissipation increases with signal frequency, whereas the power dissipation of a TTL gate is approximately constant over a wide range of operating conditions.
> - CMOS gate inputs draw far less current than TTL inputs, because MOSFETs are voltagecontrolled, not current-controlled, devices.
> - CMOS gates are able to operate on a much wider range of power supply voltages than TTL: typically 3 to 15 volts versus 4.75 to 5.25 volts for TTL.
> - CMOS gates tend to have a much lower maximum operating frequency than TTL gates due to input capacitances caused by the MOSFET gates.
> - B-series CMOS gates have ”buffered” outputs to increase voltage gain from input to output, resulting in faster output response to input signal changes. This helps overcome the inherent slowness of CMOS gates due to MOSFET input capacitance and the RC time constant thereby engendered.
> - Complementary gates provide both inverted and noninverted output signals, in such a way that neither one is delayed with respect to the other.
> - Tristate gates provide three different output states: high, low, and floating (High-Z). Such gates are commanded into their high-impedance output modes by a separate input terminal called the enable.
> - Bilateral switches are MOSFET circuits providing on/off switching for a variety of electrical signal types (analog and digital), controlled by logic level voltage signals. In essence, they are solid-state relays with very low current-handling ability.
> - NAND and NOR gates are universal: that is, they have the ability to mimic any type of gate, if interconnected in sufficient numbers.

> [!pagefoot]
> [[145 Source Notes|← Source notes]] [[145 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
