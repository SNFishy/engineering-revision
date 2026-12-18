---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 69
page: "source"
field: "cad"
title: "69 Drone Arm Sub-Assembly"
pdf_pages: [580, 610]
tags: ["oc/ch69", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 69"]]})
```

> [!tabs]
> **Source** [[69 Simple Notes|Simple]] [[69 Trainers|Trainers]] [[69 Derivations|Derivs]] [[69 Flashcards|Flashcards]] [[69 Practice Questions|Questions]] [[69 Exam Paper|Paper]] [[69 Definitions|Defs]] [[69 Equations|Eqns]] [[68 Source Notes|◀ 68]] [[70 Source Notes|70 ▶]]

# 69 · Drone Arm Sub-Assembly

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 69, "strip": true})
```

> [!hero] Chapter 69 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 580–610 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 69, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 69})
```

> [!toc]- Contents · 5 sections
> [[#Introduction|Introduction]] [[#Drone Arm Assembly Modeling|Drone Arm Assembly Modeling]] [[#Chapter Learning Objectives|Chapter Learning Objectives]] [[#Create a New Assembly|Create a New Assembly]] [[#Conclusion|Conclusion]]

## Introduction

> [!sec]- Read Introduction
> ![[c69-001.webp|627]]

## Drone Arm Assembly Modeling

> [!sec]- Read Drone Arm Assembly Modeling
>

## Chapter Learning Objectives

> [!sec]- Read Chapter Learning Objectives
> After completing this chapter, students will be able to:
>
> - Create a new assembly document.
>
> - Insert and organize components within an assembly.
>
> - Save assembly files in proper directory structure.
>
> - Insert and default-constrain a base component.
>
> - Align assembly reference planes.
>
> - Establish a stable assembly foundation.
>
> - Understand why one part should typically be fixed.
>
> - Apply Concentric mates between cylindrical features.
>
> - Apply Coincident mates between planar surfaces.
>
> - Understand how mates reduce degrees of freedom.
>
> - Align hole axes between multiple parts.
>
> - Stack components using planar constraints.
>
> - Validate mate definitions visually.
>
> - Drag components to test constraint behavior.
>
> - Use Copy with Mates to replicate components efficiently.
>
> - Reuse mate definitions.
>
> - Place multiple instances of identical parts.
>
> - Reduce modeling time through mate reuse.
>
> - Recognize repeated hardware placement patterns.
>
> - Prepare assemblies for higher-level integration.
>
> - Understand translational and rotational DOF.
>
> - Interpret constraint status of components.
>
> - Predict component motion based on mates.
>
> - Understand structural stacking in mechanical assemblies.
>
> - Recognize how constraints represent real physical connections.

## Create a New Assembly

> [!sec]- Read Create a New Assembly
> ![[c69-002.webp|585]]
>
> ![[c69-003.webp|585]]
>
> ![[c69-004.webp|585]]
>
> Download the assembly files using the link.
>
> ![[c69-005.webp|585]]
>
> ![[c69-006.webp|585]]
>
> SolidWorks will not work with compressed files, so make sure to extract them before using or working with them.
>
> ![[c69-007.webp|585]]
>
> Navigate to the same folder as the extracted files. Name the file as Drone arm sub Click Save to save the Assembly file to the same folder as all the Part files.
>
> ![[c69-008.webp|585]]
>
> ![[c69-009.webp|585]]
>
> ![[c69-010.webp|585]]
>
> The Assembly tab has a wider selection of commands.
>
> ![[c69-011.webp|585]]
>
> ![[c69-012.webp|585]]
>
> ![[c69-013.webp|585]]
>
> Note: Clicking the Check mark will set the Part to Default-constrained. The FRONT, TOP, and RIGHT planes of the part will be made coincident with the FRONT, TOP, and RIGHT planes of the assembly.
>
> ![[c69-014.webp|503]]
>
> ![[c69-015.webp|585]]
>
> ![[c69-016.webp|585]]
>
> ![[c69-017.webp|585]]
>
> To constrain the Spacer part relative to the Bottom Arm, mates must be defined.
>
> ![[c69-018.webp|585]]
>
> Select the inside cylindrical surface of the spacer and the cylindrical surface of the hole in the Mate selections collector as shown. Assign the Concentric Mate Type as shown. Click on the check mark to complete the definition.
>
> ![[c69-019.webp|585]]
>
> The axis of the Spacer is now aligned with the axis of the hole.
>
> ![[c69-020.webp|357]]
>
> ![[c69-021.webp|585]]
>
> ![[c69-022.webp|578]]
>
> The Spacer is now placed on top of the Drone Arm and the holes are aligned.
>
> ![[c69-023.webp|507]]
>
> ![[c69-024.webp|585]]
>
> We need to place four Spacers; to do that, we will use the Copy with Mates command.
>
> ![[c69-025.webp|585]]
>
> ![[c69-026.webp|585]]
>
> ![[c69-027.webp|585]]
>
> ![[c69-028.webp|585]]
>
> Repeat the same process to place two more Spacers as shown.
>
> ![[c69-029.webp|449]]
>
> Click on the Check Mark when done to exit the command.
>
> ![[c69-030.webp|475]]
>
> Mates simulate how real mechanical parts fit and move relative to each other. They define physical constraints between components.
>
> Concentric mates align shafts and holes, coincident mates bring flat surfaces into contact, and cylindrical mates allow rotation while keeping axes aligned.
>
> Each mate removes certain types of motion. When enough mates are applied, a part becomes fully constrained.
>
> In three-dimensional space, a free object can move in six different ways. These are called degrees of freedom.
>
> Three Translational Motions:
>
> - Move left/right (X direction)
>
> - Move forward/backward (Y direction)
>
> - Move up/down (Z direction)
>
> Three Rotational Motions:
>
> - Rotate about X-axis
>
> - Rotate about Y-axis
>
> - Rotate about Z-axis
>
> When mates are applied in an assembly, they remove some of these motions. Understanding degrees of freedom helps you predict whether a component can move or is fully constrained.
>
> ![[c69-031.webp|585]]
>
> ![[c69-032.webp|585]]
>
> ![[c69-033.webp|585]]
>
> An alternate method to create Mates between parts.
>
> Select the inside cylindrical surface of the Spacer, hold the CTRL key, and select the cylindrical surface of the corresponding hole on the Top Arm as shown.
>
> Select the Cylindrical Mate from the Pop-up Menu to align the axes of the holes.
>
> ![[c69-034.webp|585]]
>
> Drag the Top Arm, if required, by clicking it and moving the mouse.
>
> ![[c69-035.webp|585]]
>
> ![[c69-036.webp|585]]
>
> ![[c69-037.webp|585]]
>
> ![[c69-038.webp|585]]
>
> Select the Cylindrical Mate from the Pop-up Menu to align the hole axes. You can also apply these Mates using the process described earlier using the Mate command.
>
> ![[c69-039.webp|585]]
>
> ![[c69-040.webp|585]]
>
> ![[c69-041.webp|585]]
>
> ![[c69-042.webp|585]]
>
> ![[c69-043.webp|585]]
>
> Select the bottom circular edge of the hole on the Motor and the top circular edge of the hole on the Arm as shown to add them to the Mate Selections collector.
>
> ![[c69-044.webp|585]]
>
> ![[c69-045.webp|585]]
>
> ![[c69-046.webp|585]]
>
> Select the bottom circular edge of the hole on the Motor and the top circular edge of the hole on the Arm as shown to add them to the Mate Selections collector.
>
> ![[c69-047.webp|585]]
>
> Click here for more details on Mates command
>
> ![[c69-048.webp|491]]
>
> Select Save to save the Assembly file.
>
> ![[c69-049.webp|585]]

## Conclusion

> [!sec]- Read Conclusion
> In this chapter, you created a drone arm sub-assembly by applying structured mating strategies. The workflow demonstrated how components are aligned, constrained, and replicated within an assembly.
>
> Understanding mates and degrees of freedom is essential for building stable assemblies that accurately represent real mechanical systems.

> [!pagefoot]
> [[69 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
