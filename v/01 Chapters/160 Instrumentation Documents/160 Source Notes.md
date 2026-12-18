---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 160
page: "source"
field: "inst"
title: "160 Instrumentation Documents"
pdf_pages: [558, 589]
tags: ["oc/ch160", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 160"]]})
```

> [!tabs]
> **Source** [[160 Simple Notes|Simple]] [[160 Trainers|Trainers]] [[160 Derivations|Derivs]] [[160 Flashcards|Flashcards]] [[160 Practice Questions|Questions]] [[160 Exam Paper|Paper]] [[160 Definitions|Defs]] [[160 Equations|Eqns]] [[159 Source Notes|◀ 159]] [[161 Source Notes|161 ▶]]

# 160 · Instrumentation Documents

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 160, "strip": true})
```

> [!hero] Chapter 160 · Source Notes
> Verbatim text of T. R. Kuphaldt, *Lessons in Industrial Instrumentation*. CC BY 4.0. Book pages 558–589 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 160, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 160})
```

> [!toc]- Contents · 7 sections
> [[#Introduction|Introduction]] [[#7.1 Process Flow Diagrams|7.1]] [[#7.2 Process and Instrument Diagrams|7.2]] [[#7.3 Loop diagrams|7.3]] [[#7.4 Functional diagrams|7.4]] [[#7.5 Instrument and process equipment symbols|7.5]] [[#7.6 Instrument identification tags|7.6]]

## Introduction

> [!sec]- Read Introduction
> Every technical discipline has its own standardized way(s) of making descriptive diagrams, and instrumentation is no exception. The scope of instrumentation is so broad, however, that no one form of diagram is suﬃcient to capture all we might need to represent. This chapter will discuss three diﬀerent types of instrumentation diagrams:
>
> - Process Flow Diagrams (PFDs)
>
> - Process and Instrument diagrams (P&IDs)
>
> - Loop diagrams (“loop sheets”)
>
> - Functional diagrams
>
> At the highest level, the instrument technician is interested in the interconnections of process vessels, pipes, and flow paths of process fluids. The proper form of diagram to represent the “big picture” of a process is called a process flow diagram. Individual instruments are sparsely represented in a PFD, because the focus of the diagram is the process itself.
>
> At the lowest level, the instrument technician is interested in the interconnections of individual instruments, including all the wire numbers, terminal numbers, cable types, instrument calibration ranges, etc. The proper form of diagram for this level of fine detail is called a loop diagram. Here, the process vessels and piping are sparsely represented, because the focus of the diagram is the instruments themselves.
>
> Process and instrument diagrams (P&IDs) lie somewhere in the middle between process flow diagrams and loop diagrams. A P&ID shows the layout of all relevant process vessels, pipes, and machinery, but with instruments superimposed on the diagram showing what gets measured and what gets controlled. Here, one can view the flow of the process as well as the “flow” of information between instruments measuring and controlling the process.
>
> Functional diagrams are used for an entirely diﬀerent purpose: to document the strategy of a control system. In a functional diagram, emphasis is placed on the algorithms used to control a process, as opposed to piping, wiring, or instrument connections. These diagrams are commonly found within the power generation industry, but are sometimes used in other industries as well.
>
> 532 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> An instrument technician must often switch between diﬀerent diagrams when troubleshooting a complex control system. There is simply too much detail for any one diagram to show everything. Even if the page were large enough, a “show everything” diagram would be so turgid with details that it would be diﬃcult to focus on any particular grouping of details you happened to be interested in. The narrowing of scope with the progression from PFD to loop diagram may be visualized as a process of “zooming in,” as though one were viewing a process through the lens of a microscope at diﬀerent powers. First you begin with a PFD or P&ID to get an overview of the process, to see how the major components interact. Then, once you have identified which instrument “loop” you need to investigate, you go to the appropriate loop diagram to see the interconnection details of that instrument system so you know where to connect your test equipment and what signals you expect to find when you do.
>
> Another analogy for this progression of documents is a map, or more precisely, a globe, an atlas, and a city street map. The globe gives you the “big picture” of the Earth, countries, and major cities. An atlas allows you to “zoom in” to see details of particular provinces, states, and principalities, and the routes of travel connecting them all. A city map shows you major and minor roads, canals, alleyways, and perhaps even some addresses in order for you to find your way to a particular destination. It would be impractical to have a globe large enough to show you all the details of every city! Furthermore, a globe comprehensive enough to show you all these details would have to be updated very frequently to keep up with all cities’ road changes. There is a certain economy inherent to the omission of fine details, both in ease of use and in ease of maintenance.
>
> 7.1. PROCESS FLOW DIAGRAMS 533

## 7.1 Process Flow Diagrams

> [!sec]- Read 7.1
> To show a practical process example, let’s examine three diagrams for a compressor control system, beginning with a Process Flow Diagram, or PFD. In this fictitious process, water is being evaporated from a process solution under partial vacuum (provided by the compressor). The compressor then transports the vapors to a “knockout drum” where they condense into liquid form. As a typical PFD, this diagram shows the major interconnections of process vessels and equipment, but omits details such as instrument signal lines and auxiliary instruments:
>
> ![[c160-001.webp|408]]
>
> ![[c160-002.webp|379]]
>
> One might guess the instrument interconnections based on the instruments’ labels. For instance, a good guess would be that the level transmitter (LT) on the bottom of the knockout drum might send the signal that eventually controls the level valve (LV) on the bottom of that same vessel. One might also guess that the temperature transmitter (TT) on the top of the evaporator might be part of the temperature control system that lets steam into the heating jacket of that vessel.
>
> Based on this diagram alone, one would be hard-pressed to determine what control system, if
>
> 534 CHAPTER 7. INSTRUMENTATION DOCUMENTS any, controls the compressor itself. All the PFD shows relating directly to the compressor is a flow transmitter (FT) on the suction line. This level of uncertainty is perfectly acceptable for a PFD, because its purpose is merely to show the general flow of the process itself, and only a bare minimum of control instrumentation.
>
> 7.2. PROCESS AND INSTRUMENT DIAGRAMS 535

## 7.2 Process and Instrument Diagrams

> [!sec]- Read 7.2
> The next level of detail is the Process and Instrument Diagram1, or P&ID. Here, we see a “zooming in” of scope from the whole evaporator process to the compressor as a unit. The evaporator and knockout vessels almost fade into the background, with their associated instruments absent from view2:
>
> ![[c160-003.webp|438]]
>
> Now we see there is more instrumentation associated with the compressor than just a flow transmitter. There is also a diﬀerential pressure transmitter (PDT), a flow indicating controller (FIC), and a “recycle” control valve allowing some of the vapor coming out of the compressor’s
>
> ![[c160-004.webp|539]]
>
> 536 CHAPTER 7. INSTRUMENTATION DOCUMENTS discharge line to go back around into the compressor’s suction line. Additionally, we have a pair of temperature transmitters reporting suction and discharge line temperatures to an indicating recorder.
>
> Some other noteworthy details emerge in the P&ID as well. We see that the flow transmitter, flow controller, pressure transmitter, and flow valve all bear a common number: 42. This common “loop number” indicates these four instruments are all part of the same control system. An instrument with any other loop number is part of a diﬀerent control system, measuring and/or controlling some other function in the process. Examples of this include the two temperature transmitters and their respective recorders, bearing the loop numbers 41 and 43.
>
> Please note the diﬀerences in the instrument “bubbles” as shown on this P&ID. Some of the bubbles are just open circles, where others have lines going through the middle. Each of these symbols has meaning according to the ISA (Instrumentation, Systems, and Automation society) standard:
>
> ![[c160-005.webp|121]]
>
> ![[c160-006.webp|113]]
>
> ![[c160-007.webp|89]]
>
> ![[c160-008.webp|59]]
>
> ![[c160-009.webp|59]]
>
> The type of “bubble” used for each instrument tells us something about its location. This, obviously, is quite important when working in a facility with many thousands of instruments scattered over acres of facility area, structures, and buildings.
>
> The rectangular box enclosing both temperature recorders shows they are part of the same physical instrument. In other words, this indicates there is really only one temperature recorder instrument, and that it plots both suction and discharge temperatures (most likely on the same trend graph). This suggests that each bubble may not necessarily represent a discrete, physical instrument, but rather an instrument function that may reside in a multi-function device.
>
> Details we do not see on this P&ID include cable types, wire numbers, terminal blocks, junction boxes, instrument calibration ranges, failure modes, power sources, and the like. To examine this level of detail, we must turn to another document called a loop diagram.
>
> 7.3. LOOP DIAGRAMS 537

## 7.3 Loop diagrams

> [!sec]- Read 7.3
> Finally, we arrive at the loop diagram (sometimes called a loop sheet) for the compressor surge control system (loop number 42):
>
> ![[c160-010.webp|544]]
>
> Here we see that the P&ID didn’t show us all the instruments in this control “loop.” Not only do we have two transmitters, a controller, and a valve; we also have two signal transducers. Transducer 42a modifies the flow transmitter’s signal before it goes into the controller, and transducer 42b converts the electronic 4 to 20 mA signal into a pneumatic 3 to 15 PSI air pressure signal. Each instrument “bubble” in a loop diagram represents an individual device, with its own terminals for connecting wires.
>
> Note that dashed lines now represent individual copper wires instead of whole cables. Electrical terminals where these wires connect to are represented by squares with numbers in them. Fluid ports on instruments are also represented by labeled squares. Cable numbers, wire colors, junction block numbers, panel identification, and even grounding points are all shown in loop diagrams. The only type of diagram for this system more detailed than a loop diagram would be an electronic
>
> 538 CHAPTER 7. INSTRUMENTATION DOCUMENTS schematic diagram for an individual instrument, which of course would only show details pertaining to that one instrument. Thus, the loop diagram is the most detailed form of diagram for a control system as a whole, and as such it must contain all details omitted by PFDs and P&IDs alike.
>
> To the novice it may seem excessive to include such trivia as wire colors in a loop diagram. To the experienced instrument technician who has had to work on systems lacking such documented detail, this information is highly valued. The more detail you put into a loop diagram, the easier it makes the inevitable job of maintaining that system at some later date. When a loop diagram shows you exactly what wire color to expect at exactly what point in an instrumentation system, and exactly what terminal that wire should connect to, it becomes much easier to proceed with any troubleshooting, calibration, or upgrade task.
>
> Loop diagrams are fairly constrained in their layout as per the ISA 5.1 standard. Field instruments are always placed on the left-hand side, while control-panel or control-room instruments must be located on the right-hand side. Text describing instrument tags, ranges, and notes are always placed on the bottom. Unlike PFDs and P&IDs where component layout is largely left to the whim of the designer drawing the diagram, loop sheets oﬀer little room for creativity. This is intentional, as creativity and readability are mutually exclusive in cases where there is an immense amount of technical detail embedded in a diagram. It is simply easier to find details you’re looking for when you know exactly where they ought to be.
>
> An interesting detail seen on this loop diagram is an entry specifying “input calibration” and “output calibration” for each and every instrument in the system. This is actually a very important concept to keep in mind when troubleshooting a complex instrumentation system: every instrument has at least one input and at least one output, with some sort of mathematical relationship between the two. Diagnosing where a problem lies within a measurement or control system often means testing various instruments to see if their output responses appropriately match their input conditions, so it is important to document these input and output ranges.
>
> For example, one way to test the flow transmitter in this system would be to subject it to a number of diﬀerent pressures within its range (specified in the diagram as 0 to 100 inches of water column diﬀerential) and seeing whether or not the current signal output by the transmitter was consistently proportional to the applied pressure (e.g. 4 mA at 0 inches pressure, 20 mA at 100 inches pressure, 12 mA at 50 inches pressure, etc.).
>
> Given the fact that a calibration error or malfunction in any one of these instruments can cause a problem for the control system as a whole, it is nice to know there is a way to determine which instrument is to blame and which instruments are not. This general principle holds true regardless of the instrument’s type or technology. You can use the same input-versus-output test procedure to verify the proper operation of a pneumatic (3 to 15 PSI) level transmitter or an analog electronic (4 to 20 mA) flow transmitter or a digital (fieldbus) temperature transmitter alike. Each and every instrument has an input and an output, and there is always a predictable (and testable) correlation from one to the other.
>
> 7.3. LOOP DIAGRAMS 539
>
> Another interesting detail seen on this loop diagram is the direction of action of each instrument. You will notice a box and arrow (pointing either up or down) next to each instrument bubble. An “up” arrow (↑) represents a direct-acting instrument: one whose output signal increases as the input stimulus increases. A “down” arrow (↓) represents a reverse-acting instrument: one whose output signal decreases as the input stimulus increases. All the instruments in this loop are direct-acting with the exception of the pressure diﬀerential transmitter PDT-42:
>
> ![[c160-011.webp|112]]
>
> Here, the “down” arrow tells us the transmitter will output a full-range signal (20 mA) when it senses zero diﬀerential pressure, and a 0% signal (4 mA) when sensing a full 200 PSI diﬀerential. While this calibration may seem confusing and unwarranted, it serves a definite purpose in this particular control system. Since the transmitter’s current signal decreases as pressure increases, and the controller must be correspondingly configured, a decreasing current signal will be interpreted by the controller as a high diﬀerential pressure. If any wire connection fails in the 4-20 mA current loop for that transmitter, the resulting 0 mA signal will be naturally “seen” by the controller as a pressure over-range condition. Excessive pressure drop across a compressor is considered dangerous because it may lead to the compressor surging3. Thus, the controller will naturally take action to prevent surge by commanding the anti-surge control valve to open, because it “thinks” the compressor is about to surge. In other words, the transmitter is intentionally calibrated to be reverse-acting such that any break in the signal wiring will naturally bring the system to its safest condition.
>
> ![[c160-012.webp|540]]
>
> 540 CHAPTER 7. INSTRUMENTATION DOCUMENTS

## 7.4 Functional diagrams

> [!sec]- Read 7.4
> A unique form of technical diagram for describing the abstract functions comprising a control system (e.g. PID controllers, rate limiters, manual loaders) is a functional diagram4. This form of document finds wide application in the power generation industry to document control strategies. Functional diagrams focus on the flow of information within a control system rather than on the process piping or instrument interconnections (wires, tubes, etc.). The general flow of a functional diagram is top-tobottom, with the process sensing instrument (transmitter) located at the top and the final control element (valve or variable-speed motor) located at the bottom. No attempt is made to arrange symbols in a functional diagram to correspond with actual equipment layout: these diagrams are all about the algorithms used to make control decisions, and nothing more.
>
> A sample functional diagram appears here, showing a flow transmitter (FT) sending a process variable signal to a PID controller, which then sends a manipulated variable signal to a flow control valve (FCV):
>
> ![[c160-013.webp|154]]
>
> ![[c160-014.webp|154]]
>
> ![[c160-015.webp|50]]
>
> ![[c160-016.webp|540]]
>
> 7.4. FUNCTIONAL DIAGRAMS 541
>
> A cascaded control system, where the output of one controller acts as the setpoint for another controller to follow, appears in functional diagram form like this:
>
> ![[c160-017.webp|114]]
>
> ![[c160-018.webp|154]]
>
> ![[c160-019.webp|294]]
>
> ![[c160-020.webp|50]]
>
> In this case, the primary controller senses the level in a vessel, commanding the secondary (flow) controller to maintain the necessary amount of flow either in or out of the vessel as needed to maintain level at some setpoint.
>
> 542 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> Functional diagrams may show varying degrees of detail about the control strategies they document. For example, you may see the auto/manual controls represented as separate entities in a functional diagram, apart from the basic PID controller function. In the following example, we see a transfer block (T) and two manual adjustment blocks (A) providing a human operator the ability to separately adjust the controller’s setpoint and output (manipulated) variables, and to transfer between automatic and manual modes:
>
> ![[c160-021.webp|154]]
>
> ![[c160-022.webp|196]]
>
> ![[c160-023.webp|50]]
>
> 7.5. INSTRUMENT AND PROCESS EQUIPMENT SYMBOLS 543
>
> Rectangular blocks such as the ∆, P, I, and D shown in this diagram represent automatic functions. Diamond-shaped blocks such as the A and T blocks are manual functions (i.e. set by a human operator). Showing even more detail, the following functional diagram indicates the presence of setpoint tracking in the controller algorithm, a feature that forces the setpoint value to equal the process variable value any time the controller is in manual mode:
>
> ![[c160-024.webp|154]]
>
> ![[c160-025.webp|269]]
>
> ![[c160-026.webp|50]]
>
> Here we see a new type of line: dashed instead of solid. This too has meaning in the world of functional diagrams. Solid lines represent analog (continuously variable) signals such as process variable, setpoint, and manipulated variable. Dashed lines represent discrete (on/oﬀ) signal paths, in this case the auto/manual state of the controller commanding the PID algorithm to get its setpoint either from the operator’s input (A) or from the process variable input (the flow transmitter: FT).

## 7.5 Instrument and process equipment symbols

> [!sec]- Read 7.5
> This section shows some of the many instrument symbols found in diﬀerent types of technical diagrams used to document instrument systems.
>
> 544 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> #### 7.5.1 Line types
>
> ![[c160-027.webp|506]]
>
> ![[c160-028.webp|242]]
>
> ![[c160-029.webp|228]]
>
> ![[c160-030.webp|235]]
>
> ![[c160-031.webp|106]]
>
> ![[c160-032.webp|99]]
>
> ![[c160-033.webp|503]]
>
> ![[c160-034.webp|115]]
>
> Note: the single backslash signifying a “discrete” or “binary” signal type has been removed from the ISA standard as of the 2009 ANSI publication. Regular pneumatic and electrical line symbols may represent either continuous or discrete states. The “triple-slash” alternative linetype for electrical symbols is also absent from the 2009 ANSI/ISA standard.
>
> 7.5. INSTRUMENT AND PROCESS EQUIPMENT SYMBOLS 545
>
> #### 7.5.2 Process/Instrument line connections
>
> ![[c160-035.webp|242]]
>
> ![[c160-036.webp|95]]
>
> #### 7.5.3 Instrument bubbles
>
> ![[c160-037.webp|294]]
>
> ![[c160-038.webp|91]]
>
> ![[c160-039.webp|59]]
>
> 546 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> #### 7.5.4 Process valve types
>
> ![[c160-040.webp|55]]
>
> ![[c160-041.webp|200]]
>
> ![[c160-042.webp|105]]
>
> ![[c160-043.webp|60]]
>
> ![[c160-044.webp|188]]
>
> ![[c160-045.webp|238]]
>
> ![[c160-046.webp|72]]
>
> ![[c160-047.webp|103]]
>
> ![[c160-048.webp|224]]
>
> ![[c160-049.webp|94]]
>
> ![[c160-050.webp|76]]
>
> ![[c160-051.webp|390]]
>
> 7.5. INSTRUMENT AND PROCESS EQUIPMENT SYMBOLS 547
>
> #### 7.5.5 Valve actuator types
>
> ![[c160-052.webp|445]]
>
> ![[c160-053.webp|80]]
>
> ![[c160-054.webp|72]]
>
> ![[c160-055.webp|97]]
>
> ![[c160-056.webp|73]]
>
> ![[c160-057.webp|73]]
>
> 548 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> #### 7.5.6 Valve failure mode
>
> ![[c160-058.webp|444]]
>
> ![[c160-059.webp|185]]
>
> ![[c160-060.webp|185]]
>
> ![[c160-061.webp|444]]
>
> 7.5. INSTRUMENT AND PROCESS EQUIPMENT SYMBOLS 549
>
> #### 7.5.7 Liquid level measurement devices
>
> ![[c160-062.webp|494]]
>
> ![[c160-063.webp|513]]
>
> ![[c160-064.webp|93]]
>
> ![[c160-065.webp|125]]
>
> ![[c160-066.webp|68]]
>
> ![[c160-067.webp|67]]
>
> 550 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> #### 7.5.8 Flow measurement devices (flowing left-to-right)
>
> ![[c160-068.webp|180]]
>
> ![[c160-069.webp|226]]
>
> ![[c160-070.webp|445]]
>
> ![[c160-071.webp|135]]
>
> ![[c160-072.webp|181]]
>
> ![[c160-073.webp|68]]
>
> 7.5. INSTRUMENT AND PROCESS EQUIPMENT SYMBOLS 551
>
> ![[c160-074.webp|62]]
>
> ![[c160-075.webp|316]]
>
> ![[c160-076.webp|192]]
>
> 552 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> #### 7.5.9 Process equipment
>
> ![[c160-077.webp|217]]
>
> ![[c160-078.webp|67]]
>
> ![[c160-079.webp|136]]
>
> ![[c160-080.webp|73]]
>
> ![[c160-081.webp|64]]
>
> ![[c160-082.webp|123]]
>
> ![[c160-083.webp|337]]
>
> ![[c160-084.webp|259]]
>
> ![[c160-085.webp|100]]
>
> 7.5. INSTRUMENT AND PROCESS EQUIPMENT SYMBOLS 553
>
> #### 7.5.10 Functional diagram symbols
>
> ![[c160-086.webp|437]]
>
> ![[c160-087.webp|442]]
>
> ![[c160-088.webp|62]]
>
> ![[c160-089.webp|182]]
>
> ![[c160-090.webp|444]]
>
> ![[c160-091.webp|416]]
>
> 554 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> #### 7.5.11 Single-line electrical diagram symbols
>
> ![[c160-092.webp|91]]
>
> ![[c160-093.webp|58]]
>
> ![[c160-094.webp|91]]
>
> ![[c160-095.webp|91]]
>
> ![[c160-096.webp|215]]
>
> ![[c160-097.webp|184]]
>
> ![[c160-098.webp|298]]
>
> ![[c160-099.webp|57]]
>
> ![[c160-100.webp|112]]
>
> ![[c160-101.webp|71]]
>
> ![[c160-102.webp|218]]
>
> 7.5. INSTRUMENT AND PROCESS EQUIPMENT SYMBOLS 555
>
> ![[c160-103.webp|60]]
>
> ![[c160-104.webp|57]]
>
> ![[c160-105.webp|64]]
>
> ![[c160-106.webp|85]]
>
> ![[c160-107.webp|97]]
>
> ![[c160-108.webp|79]]
>
> ![[c160-109.webp|68]]
>
> ![[c160-110.webp|296]]
>
> ![[c160-111.webp|100]]
>
> 556 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> #### 7.5.12 Fluid power diagram symbols
>
> ![[c160-112.webp|109]]
>
> ![[c160-113.webp|125]]
>
> ![[c160-114.webp|109]]
>
> ![[c160-115.webp|125]]
>
> ![[c160-116.webp|528]]
>
> ![[c160-117.webp|505]]
>
> ![[c160-118.webp|459]]
>
> ![[c160-119.webp|230]]
>
> ![[c160-120.webp|89]]
>
> ![[c160-121.webp|66]]
>
> 7.5. INSTRUMENT AND PROCESS EQUIPMENT SYMBOLS 557
>
> ![[c160-122.webp|484]]
>
> ![[c160-123.webp|243]]
>
> ![[c160-124.webp|62]]
>
> ![[c160-125.webp|89]]
>
> ![[c160-126.webp|100]]
>
> ![[c160-127.webp|73]]
>
> ![[c160-128.webp|58]]
>
> ![[c160-129.webp|58]]
>
> ![[c160-130.webp|79]]
>
> 558 CHAPTER 7. INSTRUMENTATION DOCUMENTS

## 7.6 Instrument identification tags

> [!sec]- Read 7.6
> Up until this point, we have explored various types of instrumentation diagram, each one making reference to diﬀerent instruments by lettered identifiers such as TT (Temperature Transmitter), PDT (Pressure Diﬀerential Transmitter), or FV (Flow Valve), without formally defining all the letters used to identify instruments. Part of the ISA 5.1 standard does exactly this, which is what we will now investigate.
>
> Each instrument within an instrumented facility should have its own unique identifying tag consisting of a series of letters describing that instrument’s function, as well as a number identifying the particular loop it belongs to. An optional numerical prefix typically designates the larger area of the facility in which the loop resides, and an optional alphabetical suﬃx designates multiple instances of instruments within one loop.
>
> For example, if we were to see an instrument bearing the tag FC-135, we would know it was a flow controller (FC) for loop number 135. In a large manufacturing facility with multiple processing “unit” areas, a tag such as this might be preceded by another number designating the unit area. For example, our hypothetical flow controller might be labeled 12-FC-135 (flow controller for loop #135, located in unit #12). If this loop happened to contain multiple controllers, we would need to distinguish them from each other by the use of suﬃx letters appended to the loop number (e.g. 12-FC-135A, 12-FC-135B, 12-FC-135C). Each and every instrument within a particular loop is first defined by the variable that loop seeks to sense or control, regardless of the physical construction of the instrument itself. Our hypothetical flow controller FC-135, for example, may be physically identical to the level controller in loop #72 (LC-72), or to the temperature controller in loop #288 (TC-288). What makes FC-135 a flow controller is the fact that the transmitter sensing the main process variable measures flow. Likewise, the identifying tag for every other instrument within that loop5 must begin with the letter “F” as well. This includes the final control element as well: in a level control loop, the transmitter is identified as an “LT” even if the actual sensing element works on pressure (because the variable that the loop strives to sense or control is actually level, despite the fact that liquid level is being inferred from pressure), the controller is identified as an “LC”, and the control valve throttling fluid flow is identified as an “LV”: every instrument in that level-controlling loop serves to help control level, and so its primary function is to be a “level” instrument.
>
> ![[c160-131.webp|540]]
>
> 7.6. INSTRUMENT IDENTIFICATION TAGS 559
>
> Valid letters recognized by the ISA for defining the primary process variable of an instrument within a loop are shown in the following table. Please note that the use of a modifier defines a unique variable: for example, a “PT” is a transmitter measuring pressure at a single point in a process, whereas a “PDT” is a transmitter measuring a pressure diﬀerence between two points in a process. Likewise, a “TC” is a controller controlling temperature, whereas a “TKC” is a controller controlling the rate-of-change of temperature:
>
> Letter Variable Modifier A Analytical (composition) B Burner or Combustion C User-defined D User-defined Diﬀerential E Voltage F Flow Ratio or Fraction G User-defined H Hand (manual) I Current J Power Scan K Time or Schedule Time rate-of-change L Level M User-defined Momentary N User-defined O User-defined P Pressure or Vacuum Q Quantity Time-Integral or Total R Radiation S Speed or Frequency Safety T Temperature U Multi-function V Vibration W Weight or Force X Unclassified X-axis Y Event, State, or Presence Y-axis Z Position or Dimension Z-axis
>
> A “user-defined” letter represents a non-standard variable used multiple times in an instrumentation system. For example, an engineer designing an instrument system for measuring and controlling the refractive index of a liquid might choose to use the letter “C” for this variable. Thus, a refractive-index transmitter would be designated “CT” and a control valve for the refractiveindex loop would be designated “CV”. The meaning of a user-defined variable need only be defined in one location (e.g. in a legend for the diagram).
>
> An “unclassified” letter represents one or more non-standard variables, each used only once (or a very limited number of times) in an instrumentation system. The meaning of an unclassified variable is best described immediately near the instrument’s symbol rather than in a legend.
>
> 560 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> Succeeding letters in an instrument tag describe the function that instrument performs relative to the process variable. For example, a “PT” is an instrument transmitting a signal representing pressure, while a “PI” is an indicator for pressure and a “PC” is a controller for pressure. Many instruments have multiple functions designated by multiple letters, such as a TRC (Temperature Recording Controller). In such cases, the first function letter represents the “passive” function (usually provided to a human operator) while the second letter represents the “active” (automated) control function.
>
> Letter Passive function Active function Modifier A Alarm B User-defined User-defined User-defined C Control E Element (sensing) G Glass or Viewport H High I Indicate K Control station L Light Low M Middle or Intermediate N User-defined User-defined User-defined O Orifice P Test point R Record S Switch T Transmit U Multi-function Multi-function Multi-function V Valve, Damper, Louver W Well X Unclassified Unclassified Unclassified Y Relay, Compute, Convert Z Driver, Actuator, or unclassified final control element
>
> A variety of other letter combinations are often used to identify details not standardized by the ISA. For example, chemical analyzer instruments often have their sample tube connections represented by the letter combination “SC,” although this does not appear anywhere in the ISA 5.1 standard.
>
> 7.6. INSTRUMENT IDENTIFICATION TAGS 561
>
> Some examples of instrument tag letters are shown in the following list:
>
> - AIT = Analytical Indicating Transmitter (e.g. an oxygen concentration analyzer with a builtin display of oxygen percentage)
>
> - ESL = Voltage Switch, Low (e.g. a switch used to detect an under-voltage condition in an electrical power system)
>
> - FFI = Flow Ratio Indicator (e.g. a device indicating the ratio between air and fuel for a large industrial engine)
>
> - FIC = Flow Indicating Controller (i.e. a controller designed to indicate flow to a human operator)
>
> - HC = Hand Controller (i.e. a device allowing a human operator to set a control signal to some desired level, usually to operate a valve or other final control element)
>
> - JQR = Power Totalizing Recorder (e.g. a watt-hour recorder, tracking total energy used)
>
> - LSHH = Level Switch, High-High (e.g. a level-sensing switch designed to detect a dangerously high liquid level and initiate an automatic shutdown in that event)
>
> - LT = Level Transmitter (i.e. a device sensing liquid level and reporting that level in some analog or digital form)
>
> - PIT = Pressure Indicating Transmitter (e.g. a Rosemount model 3051 pressure transmitter with a built-in display of measured pressure)
>
> - PDT = Pressure Diﬀerential Transmitter (i.e. a pressure transmitter built and installed to sense the diﬀerence of pressure between two points in a fluid system)
>
> - PV = Pressure Valve (i.e. a control valve installed in a loop where the process variable is pressure)
>
> - TE = Temperature Element (i.e. a sensing element used to directly detect the temperature of a process material; e.g. a thermocouple, thermistor, filled-bulb, bimetallic spring)
>
> - TKAH = Temperature Rate-of-change Alarm, High (i.e. a device alarming when the rate of temperature change exceeds a pre-set limit)
>
> - TV = Temperature Valve (i.e. a control valve installed in a loop where the process variable is temperature)
>
> - TY = Temperature Converter (e.g. an I/P transducer in a temperature loop)
>
> - VSH = Vibration Switch, High (i.e. a switch used to detect a high level of vibration on a piece of machinery)
>
> - ZXI, ZYI, and ZZI = Position Indicators for X, Y, and Z axes respectively (e.g. indicators showing the three axis positions for a CNC machine tool)
>
> 562 CHAPTER 7. INSTRUMENTATION DOCUMENTS
>
> #### References
>
> ANSI/ISA-5.1-2009, Instrumentation Symbols and Identification, Research Triangle Park, NC, 2009.
>
> “Commonly Used Electrical Symbols”, Eaton Electrical Inc., Eaton Corporation, Moon Township, PA, 2005.
>
> Instrumentation, Systems, and Automation Society Standards, 5.1-1984 (R1992), Instrumentation Symbols and Identification, Research Triangle Park, NC, 1984.
>
> Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Measurement and Analysis Volume I, Fourth Edition, CRC Press, New York, NY, 2003.
>
> Lipt´ak, B´ela G. et al., Instrument Engineers’ Handbook – Process Software and Digital Networks, Third Edition, CRC Press, New York, NY, 2002.

> [!pagefoot]
> [[160 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
