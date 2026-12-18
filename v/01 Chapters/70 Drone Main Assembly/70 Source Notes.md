---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 70
page: "source"
field: "cad"
title: "70 Drone Main Assembly"
pdf_pages: [611, 691]
tags: ["oc/ch70", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 70"]]})
```

> [!tabs]
> **Source** [[70 Simple Notes|Simple]] [[70 Trainers|Trainers]] [[70 Derivations|Derivs]] [[70 Flashcards|Flashcards]] [[70 Practice Questions|Questions]] [[70 Exam Paper|Paper]] [[70 Definitions|Defs]] [[70 Equations|Eqns]] [[69 Source Notes|◀ 69]] [[71 Source Notes|71 ▶]]

# 70 · Drone Main Assembly

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 70, "strip": true})
```

> [!hero] Chapter 70 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 611–691 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 70, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 70})
```

> [!toc]- Contents · 1 sections
> [[#Introduction|Introduction]]

## Introduction

> [!sec]- Read Introduction
> ![[c70-001.webp|702]]
>
> After completing this chapter, students will be able to:
>
> - Insert sub-assemblies into a higher-level assembly.
>
> - Maintain proper file organization for part and assembly references.
>
> - Understand parent–child relationships in assemblies.
>
> - Manage multiple hardware components efficiently.
>
> - Default-constrain a base component.
>
> - Build the assembly outward from a stable reference.
>
> - Stack components using repeatable constraint patterns.
>
> - Maintain symmetry and structural consistency.
>
> - Apply Concentric mates to align shafts and holes.
>
> - Apply Coincident mates to define stacking order.
>
> - Apply Cylindrical mates to allow rotational freedom.
>
> - Apply Distance mates to define controlled spacing.
>
> - Use Mate Alignment to correct orientation.
>
> - Use Copy with Mates to place multiple identical components.
>
> - Reuse mate definitions to reduce modeling effort.
>
> - Reduce modeling redundancy.
>
> - Manage large numbers of fasteners and spacers.
>
> - Use Move with Triad to reposition components.
>
> - Flip mate alignment when necessary.
>
> - Validate component placement through motion checks.
>
> - Perform interference checks using evaluation tools.
>
> - Interpret interference results.
>
> - Understand why interference detection is critical before manufacturing.
>
> - Recognize how sub-assemblies combine into a complete system.
>
> - Understand hierarchical assembly modeling.
>
> - Relate constraint strategy to structural and functional performance.
>
> - Connect assembly modeling to real UAV frame construction.
>
> Start SolidWorks.
>
> ![[c70-002.webp|585]]
>
> ![[c70-003.webp|585]]
>
> ![[c70-004.webp|585]]
>
> ![[c70-005.webp|585]]
>
> ![[c70-006.webp|585]]
>
> ![[c70-007.webp|604]]
>
> ![[c70-008.webp|585]]
>
> ![[c70-009.webp|585]]
>
> From Parts to Systems
>
> A complete product is rarely made from a single part.
>
> Modern engineering systems are built using:
>
> - Individual parts
>
> - Sub-assemblies
>
> - Main assemblies
>
> Each level adds complexity.
>
> In this chapter, the drone arm sub-assembly becomes part of a larger frame system. Motors, propellers, electronics, and structural components must all be properly aligned.
>
> System-level assembly modeling requires:
>
> - Organization
>
> - Repetition control
>
> - Proper constraint management
>
> - Verification through interference detection
>
> Engineering design is not just about geometry — it is about how components function together as a complete system.
>
> ![[c70-010.webp|585]]
>
> ![[c70-011.webp|585]]
>
> ![[c70-012.webp|585]]
>
> Clicking the Check mark will set the Part to Default-constrained. The FRONT, TOP, and RIGHT planes of the part will be made coincident with the FRONT, TOP, and RIGHT planes of the assembly.
>
> ![[c70-013.webp|585]]
>
> ![[c70-014.webp|585]]
>
> ![[c70-015.webp|585]]
>
> ![[c70-016.webp|585]]
>
> To constrain the Spacer part relative to the Bottom Frame Ring, mates must be defined.
>
> ![[c70-017.webp|585]]
>
> Select the inside cylindrical surface of the spacer and the cylindrical surface of the hole as shown in the Mate selections collector as shown. Assign the Concentric Mate Type as shown. Click on the check mark to complete the definition.
>
> ![[c70-018.webp|585]]
>
> The Spacer's axis is now aligned with the hole's axis.
>
> ![[c70-019.webp|585]]
>
> ![[c70-020.webp|585]]
>
> ![[c70-021.webp|585]]
>
> The Spacer is now placed on top of the Bottom Frame Ring, and the holes are aligned.
>
> ![[c70-022.webp|499]]
>
> ![[c70-023.webp|585]]
>
> We need to place four Spacers; to do that, we will use the Copy with Mates command.
>
> ![[c70-024.webp|585]]
>
> ![[c70-025.webp|585]]
>
> ![[c70-026.webp|585]]
>
> ![[c70-027.webp|585]]
>
> Repeat the same process to place Spacers on all other holes as shown.
>
> Click on the Check Mark when done to exit the command.
>
> ![[c70-028.webp|540]]
>
> Every newly inserted component begins with six degrees of freedom. Each mate removes specific motions. As assemblies grow larger, constraint management becomes increasingly important. An under-constrained component may move unexpectedly. An over-constrained assembly may fail to rebuild.
>
> Understanding degrees of freedom at the system level helps engineers diagnose motion behavior and ensure assembly stability.
>
> ![[c70-029.webp|585]]
>
> ![[c70-030.webp|585]]
>
> ![[c70-031.webp|585]]
>
> ![[c70-032.webp|585]]
>
> Select the inside cylindrical surface of the hole on the Drone Arm Sub and the cylindrical surface of the corresponding hole on the Spacer in the Mate selections collector as shown. Assign the Concentric Mate
>
> Type as shown. Click on the check mark to complete the definition.
>
> ![[c70-033.webp|410]]
>
> Repeat the process with the other pair as shown.
>
> ![[c70-034.webp|477]]
>
> Create a Coincident mate between the top face of the Spacer and the bottom surface of the Drone Arm Sub as shown.
>
> ![[c70-035.webp|585]]
>
> ![[c70-036.webp|585]]
>
> Repeat the process and place another Drone Arm Sub on the opposite side as shown.
>
> ![[c70-037.webp|585]]
>
> ![[c70-038.webp|585]]
>
> ![[c70-039.webp|585]]
>
> Select the inside cylindrical surface of the Spacer, hold the CTRL key, and select the cylindrical surface of the corresponding hole on the Bottom Arm as shown.
>
> Select the Cylindrical Mate from the Pop-up Menu to align the hole axes.
>
> ![[c70-040.webp|580]]
>
> Repeat on the other side as shown.
>
> ![[c70-041.webp|585]]
>
> Drag the Drone Arm Sub, if required, by clicking it and moving the mouse.
>
> ![[c70-042.webp|585]]
>
> Add a Coincident Mate between the bottom face of the Drone Arm Sub and the top face of the Spacer as shown.
>
> ![[c70-043.webp|585]]
>
> ![[c70-044.webp|585]]
>
> Repeat this process to add another Bottom Arm on the other side as shown.
>
> NOTE: To change the part's orientation, right-click it and select Move with Triad from the menu.
>
> ![[c70-045.webp|528]]
>
> You can use the Arcs to rotate the body and the Arrows to Translate the body.
>
> ![[c70-046.webp|585]]
>
> Use the same process described earlier and place a 10 mm Spacer on top of the Bottom Arm, as shown, using the Concentric and Coincident Mates.
>
> ![[c70-047.webp|544]]
>
> Use the Copy with Mates command in the same way as described earlier and add three more Spacers as Shown.
>
> ![[c70-048.webp|575]]
>
> ![[c70-049.webp|585]]
>
> ![[c70-050.webp|585]]
>
> ![[c70-051.webp|585]]
>
> ![[c70-052.webp|585]]
>
> Select the inside cylindrical surface of Battery Tray and the cylindrical surface of the hole in the Mate selections collector as shown. Assign the Concentric Mate Type as shown. Click on the check
>
> **mark** to complete the definition.
>
> ![[c70-053.webp|516]]
>
> Add another Concentric Mate to the adjacent hole as shown.
>
> Drag the Top Arm, if required, by clicking it and moving the mouse.
>
> ![[c70-054.webp|585]]
>
> Add a Coincident Mate to the bottom surface of Battery Tray and the top surface of the Spacer as shown. Tilt the assembly if required to see the required surfaces clearly.
>
> ![[c70-055.webp|585]]
>
> Use the same process described earlier and place a 10 mm Spacer on top of the Bottom Arm, as shown, using the Concentric and Coincident Mates.
>
> ![[c70-056.webp|585]]
>
> Use the Copy with Mates command in the same way as described earlier and add seven more Spacers as Shown.
>
> ![[c70-057.webp|585]]
>
> ![[c70-058.webp|585]]
>
> ![[c70-059.webp|585]]
>
> Click anywhere on the graphics window to place it.
>
> ![[c70-060.webp|585]]
>
> ![[c70-061.webp|585]]
>
> Select the inside cylindrical surface of the spacer and the cylindrical surface of the hole of the Top Frame Ring in the Mate selections collector as shown. Assign the Concentric Mate Type as shown. Click on the check mark to complete the definition.
>
> ![[c70-062.webp|585]]
>
> Repeat this process for the adjacent hole as shown.
>
> ![[c70-063.webp|585]]
>
> ![[c70-064.webp|585]]
>
> ![[c70-065.webp|585]]
>
> ![[c70-066.webp|585]]
>
> ![[c70-067.webp|585]]
>
> ![[c70-068.webp|585]]
>
> ![[c70-069.webp|585]]
>
> To constrain the Spacer part relative to the Top frame ring, mates must be defined.
>
> ![[c70-070.webp|585]]
>
> Select the inside cylindrical surface of the spacer and the cylindrical surface of the hole in the Mate selections collector as shown. Assign the Concentric Mate Type as shown. Click on the check mark to complete the definition.
>
> ![[c70-071.webp|585]]
>
> ![[c70-072.webp|585]]
>
> Tilt the assembly and select the Bottom surface of the Top arm ring as shown. Add the Coincident Mate
>
> . Click on the Check mark .
>
> ![[c70-073.webp|580]]
>
> ![[c70-074.webp|479]]
>
> Use the Copy With Mates command in the same way as described earlier and add three more 5mm Spacers as shown.
>
> ![[c70-075.webp|447]]
>
> ![[c70-076.webp|585]]
>
> ![[c70-077.webp|585]]
>
> ![[c70-078.webp|585]]
>
> ![[c70-079.webp|585]]
>
> Select the inside cylindrical surface of the spacer and the cylindrical surface of the hole in the Mate selections collector as shown. Assign the Concentric Mate Type as shown. Click on the check mark to complete the definition.
>
> ![[c70-080.webp|585]]
>
> To create the Coincident Mate, Tilt the assembly and Select the bottom surface of the Spacer Tilt the assembly and select the top surface of the Top arm ring as shown. Add the Coincident Mate .
>
> Click on the Check mark . Click the Check mark again to exit the Mate command.
>
> ![[c70-081.webp|585]]
>
> ![[c70-082.webp|585]]
>
> Use the Copy With Mates command in the same way as described earlier and add three more 15mm Spacers as shown.
>
> ![[c70-083.webp|585]]
>
> ![[c70-084.webp|585]]
>
> ![[c70-085.webp|585]]
>
> ![[c70-086.webp|585]]
>
> ![[c70-087.webp|585]]
>
> Select the inside cylindrical surface of the hole on the motor and the cylindrical surface of the corresponding hole on the arm in the Mate selections collector as shown. Assign the Concentric Mate Type as shown. Click on the check mark to complete the definition.
>
> ![[c70-088.webp|461]]
>
> Repeat this process and create a Concentric Mate on the adjacent hole on the motor as shown. Click on the
>
> **check mark** to complete the definition.
>
> ![[c70-089.webp|585]]
>
> ![[c70-090.webp|140]]
>
> ![[c70-091.webp|392]]
>
> ![[c70-092.webp|585]]
>
> ![[c70-093.webp|440]]
>
> Repeat this process and place another motor on the other ends of the drone arm as shown.
>
> ![[c70-094.webp|499]]
>
> ![[c70-095.webp|585]]
>
> ![[c70-096.webp|585]]
>
> ![[c70-097.webp|585]]
>
> ![[c70-098.webp|585]]
>
> Select the inside cylindrical surface of the hole on the Control Sub and the cylindrical surface of the corresponding hole on the Spacer in the Mate selections collector as shown. Assign the Concentric Mate
>
> Type as shown. Click on the check mark to complete the definition.
>
> ![[c70-099.webp|585]]
>
> Repeat this process and create a Concentric Mate on the adjacent hole on the Control Sub and the Spacer as shown. Click on the check mark to complete the definition.
>
> ![[c70-100.webp|585]]
>
> ![[c70-101.webp|585]]
>
> ![[c70-102.webp|585]]
>
> ![[c70-103.webp|585]]
>
> ![[c70-104.webp|585]]
>
> ![[c70-105.webp|585]]
>
> ![[c70-106.webp|585]]
>
> ![[c70-107.webp|585]]
>
> ![[c70-108.webp|585]]
>
> Select the inside cylindrical surface of the hole on the Electronic cover and the cylindrical surface of the corresponding hole on the 15 mm Spacer in the Mate selections collector as shown. Assign the Concentric
>
> **Mate** Type as shown. Click on the check mark to complete the definition.
>
> NOTE: If the Electronic cover moves through the Spacer when the concentric Mate is created. Hold the CTRL key and drag it up.
>
> ![[c70-109.webp|585]]
>
> Repeat this process and create a Concentric Mate on the adjacent hole on the motor as shown . Click on the
>
> **check mark** to complete the definition.
>
> ![[c70-110.webp|585]]
>
> ![[c70-111.webp|585]]
>
> ![[c70-112.webp|585]]
>
> ![[c70-113.webp|585]]
>
> ![[c70-114.webp|585]]
>
> ![[c70-115.webp|585]]
>
> ![[c70-116.webp|585]]
>
> ![[c70-117.webp|585]]
>
> Select the inside cylindrical surface of the Motor shaft and the cylindrical surface of the Propeller hole in the
>
> Mate selections collector as shown. Assign the Concentric Mate Type as shown. Click on the
>
> **check mark** to complete the definition.
>
> ![[c70-118.webp|585]]
>
> ![[c70-119.webp|585]]
>
> ![[c70-120.webp|506]]
>
> ![[c70-121.webp|619]]
>
> Create a Distance mate between the top face of the Propeller and the top face of the Propeller shaft. Use Flip dimension if required to get the correct orientation. Click on the check mark
>
> Repeat this process or use Copy with Mates to place another Right-Propeller on the diagonally opposite side as shown.
>
> ![[c70-122.webp|476]]
>
> Repeat this process and place 2 Left-Propellers on the other two arms as shown.
>
> ![[c70-123.webp|545]]
>
> Checking for interference.
>
> ![[c70-124.webp|585]]
>
> ![[c70-125.webp|585]]
>
> ![[c70-126.webp|585]]
>
> ![[c70-127.webp|585]]
>
> Select Save to save the Assembly file.
>
> ![[c70-128.webp|585]]
>
> In this chapter, you integrated multiple sub-assemblies into a complete drone system using structured assembly modeling techniques. By applying advanced mating strategies, controlling component placement, and verifying interference, you created a fully constrained and functional assembly.
>
> This workflow reflects real engineering practice, where system-level design requires careful organization, constraint management, and validation. Mastery of these concepts enables the development of complex mechanical systems that are both functional and manufacturable.

> [!pagefoot]
> [[70 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
