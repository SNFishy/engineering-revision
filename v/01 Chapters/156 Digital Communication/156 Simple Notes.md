---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 156
page: "simple"
field: "digital"
tags: ["oc/ch156", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 156"]]})
```

> [!tabs]
> [[156 Source Notes|Source]] **Simple** [[156 Trainers|Trainers]] [[156 Derivations|Derivs]] [[156 Flashcards|Flashcards]] [[156 Practice Questions|Questions]] [[156 Exam Paper|Paper]] [[156 Definitions|Defs]] [[156 Equations|Eqns]] [[155 Simple Notes|◀ 155]] [[157 Simple Notes|157 ▶]]

# 156 · Digital Communication (simple)

> [!lede]
> Notes for chapter 156 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 156, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 156, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 156})
```

> [!oneline] In one sentence
> Digital communication sends bits between devices, serially or in parallel, using agreed baud rates, framing, error checking and physical standards such as RS-232, RS-485, Ethernet and fibre.

## The big ideas
- **Serial** (one wire pair, cheaper, longer) vs **parallel** (many wires, short distances).
- **Asynchronous serial**: start bit, data bits, optional parity, stop bit(s); both ends agree the baud rate.
- **Synchronous** links share a clock.
- **Error detection**: parity bits, checksums, CRC.
- **Physical layers**: RS-232 (single-ended, short), RS-485 (differential, long, multidrop), Ethernet, fibre optics (immune to EMI).
- **Network topologies**: bus, star, ring.

## Common mistakes
- Mismatched baud rate or framing settings.
- Thinking parity can correct errors (it only detects odd numbers of bit errors).

## Sending data
**Digital communication** transfers data between devices: between chips on a board, between a computer and peripherals, and across networks. Data can be sent in **parallel** (many bits at once over many wires, fast over short distances) or **serial** (one bit at a time over one or two wires, now preferred even for high speeds because it avoids timing skew between wires).

## Synchronous and asynchronous
In **synchronous** communication, a clock signal is shared (or embedded in the data) so the receiver knows exactly when to read each bit; SPI and I²C are examples. In **asynchronous** communication, such as a UART serial port, there's no shared clock: each character is framed with a **start bit** and **stop bit**, and both ends must agree on the **baud rate** (bits per second).

## Common standards
- **RS-232**: old point-to-point serial standard using large voltage swings.
- **RS-485**: differential signalling over twisted pairs, allowing long distances and multiple devices, widely used in industry.
- **I²C**: two-wire bus connecting many chips on a board, with addresses.
- **SPI**: fast chip-to-chip bus with separate clock, data in, data out and select lines.
- **USB** and **Ethernet**: high-speed standards with complex protocols.

## Differential signalling and noise
Sending a signal as the difference between two wires (differential signalling) rejects noise that affects both wires equally. Combined with twisted-pair cable, this allows long, fast, reliable links.

## Error detection
Noise can flip bits. **Parity bits** detect single-bit errors; **checksums** add up data to check it; **cyclic redundancy checks (CRC)** detect most errors very reliably. Some systems use **error-correcting codes** that can fix errors as well as detect them.

## Protocols and networks
A **protocol** defines the rules of communication: data formats, addressing, timing, acknowledgments and error handling. Networks organise these in layers (as in the OSI model), from the physical signals up to applications. Industrial networks like Modbus, Profibus and Ethernet/IP connect sensors, controllers and computers in factories.

> [!pagefoot]
> [[156 Source Notes|← Source notes]] [[156 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
