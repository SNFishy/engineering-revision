---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 68
page: "source"
field: "cad"
title: "68 Roller Support Assembly"
pdf_pages: [540, 579]
tags: ["oc/ch68", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 68"]]})
```

> [!tabs]
> **Source** [[68 Simple Notes|Simple]] [[68 Trainers|Trainers]] [[68 Derivations|Derivs]] [[68 Flashcards|Flashcards]] [[68 Practice Questions|Questions]] [[68 Exam Paper|Paper]] [[68 Definitions|Defs]] [[68 Equations|Eqns]] [[67 Source Notes|◀ 67]] [[69 Source Notes|69 ▶]]

# 68 · Roller Support Assembly

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 68, "strip": true})
```

> [!hero] Chapter 68 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 540–579 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 68, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 68})
```

## Contents
[[#Introduction|Introduction]] · [[#Roller Support Assembly: Full Workflow|Roller Support Assembly: Full Workflow]] · [[#Assembly File Setup|Assembly File Setup]] · [[#Mate constraint creation Strategy|Mate constraint creation Strategy]] · [[#Visibility Management|Visibility Management]] · [[#Subcomponent Integration|Subcomponent Integration]] · [[#Material Assignment|Material Assignment]] · [[#Appearance Control|Appearance Control]] · [[#Exploded View Creation|Exploded View Creation]] · [[#Engineering Context|Engineering Context]] · [[#Create the Assembly: Roller Assembly|Create the Assembly: Roller Assembly]] · [[#Creating Exploded Views|Creating Exploded Views]] · [[#Chapter Summary|Chapter Summary]]

## Introduction

> [!sec]- Read Introduction
> ![[c68-001.webp|643]]

## Roller Support Assembly: Full Workflow

> [!sec]- Read Roller Support Assembly: Full Workflow
> Chapter Learning Objectives After completing this chapter, students will be able to:

## Assembly File Setup

> [!sec]- Read Assembly File Setup
> ● Create a new assembly using Advanced mode. ● Insert components into an assembly environment. ● Fix the base component at the origin. ● Organize files within a dedicated working folder. ● Understand why extracted files must remain in the same directory.

## Mate constraint creation Strategy

> [!sec]- Read Mate constraint creation Strategy
> ● Apply Concentric mates to align cylindrical features. ● Apply Coincident mates between planar faces. ● Use plane-to-plane mates for alignment control. ● Fully constrain components systematically. ● Verify constraint status during assembly.

## Visibility Management

> [!sec]- Read Visibility Management
> ● Hide and Show components to simplify constraint selection. ● Unhide reference planes when required. ● Maintain clean visual workflow during assembly.

## Subcomponent Integration

> [!sec]- Read Subcomponent Integration
> ● Insert repeated components. ● Align shaft, supports, roller, and bushings. ● Understand relationships between internal and structural components.

## Material Assignment

> [!sec]- Read Material Assignment
> ● Edit Material properties at the part level. ● Assign materials from the SOLIDWORKS material library. ● Understand material categories. ● Recognize how material information populates the Bill of Materials. ● Understand visual appearance changes from the material assignment.

## Appearance Control

> [!sec]- Read Appearance Control
> ● Modify component color using Edit Appearance. ● Differentiate components visually. ● Improve assembly readability.

## Exploded View Creation

> [!sec]- Read Exploded View Creation
> ● Create an exploded configuration.
>
> ● Move components along specific axes. ● Define numerical displacement values. ● Add multiple explode steps. ● Collapse and expand exploded configurations. ● Access Configuration Manager display states.

## Engineering Context

> [!sec]- Read Engineering Context
> ● Understand how rotating assemblies are structured. ● Recognize layered support and bearing relationships.
>
> Roller Support Assembly Have a dedicated folder to keep track of your files. Download and save the given zip file to your folder.
>
> Right-click on the zip file and select Extract here or Extract all to unzip all the part files.
>
> ![[c68-002.webp|547]]
>
> The extracted files will appear in a separate folder as shown.
>
> ![[c68-003.webp|546]]
>
> Note: The files need to be extracted before they can be used in SolidWorks.

## Create the Assembly: Roller Assembly

> [!sec]- Read Create the Assembly: Roller Assembly
> ![[c68-004.webp|585]]
>
> SolidWorks has two modes in its New SOLIDWORKS Document dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c68-005.webp|551]]
>
> Select Advanced mode.
>
> Select Assembly under default templates in the dialog box.
>
> ![[c68-006.webp|518]]
>
> Note: When an assembly file is created, the Open dialog box pops up by default.
>
> Close the dialog box by clicking on Cancel or the cross icon or by pressing Esc key.
>
> ![[c68-007.webp|582]]
>
> ![[c68-008.webp|585]]
>
> Navigate to the working folder where you extracted the downloaded zip file.
>
> ![[c68-009.webp|585]]
>
> Enter ROLLER ASSEMBLY for the file name. Use your initials instead.
>
> Click .
>
> ![[c68-010.webp|585]]
>
> Navigate to the working folder and select Base.sldprt.
>
> ![[c68-011.webp|585]]
>
> Do not click anywhere in the graphics port. Instead move the cursor directly to the Check Mark in the Begin Assembly Manager. This fixes the part at the default location and fully constraints it.
>
> ![[c68-012.webp|551]]
>
> Click or Press Esc key to exit the Insert Component Command.
>
> Click on the arrow beside icon from the Heads-up View Toolbar. Click on to unhide planes.
>
> ![[c68-013.webp|378]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c68-014.webp|537]]
>
> Click or press Ctrl+S key combination to save the assembly.
>
> ![[c68-015.webp|585]]
>
> Move the cursor to position and snap the Shaft Support at a desired position as shown below.
>
> ![[c68-016.webp|589]]
>
> Hold Ctrl key and preselect the inner cylindrical faces of the holes of Base and Shaft Support as shown.
>
> ![[c68-017.webp|585]]
>
> ![[c68-018.webp|585]]
>
> The Shaft Support gets repositioned as shown below towards the base as a Concentric mate gets applied automatically to the selected faces. If not, select Concentric under Mate type. Use the Mate alignment icons if required to change the orientation of the part.
>
> ![[c68-019.webp|595]]
>
> Click to confirm the Concentric mate.
>
> The Mate command stays active. Drag the Shaft Support to reposition it as shown below.
>
> ![[c68-020.webp|524]]
>
> Rotate the model to select the inner faces of the other two holes as shown below. A Concentric mate gets applied automatically to the selected faces. If not, select Concentric under Mate type.
>
> ![[c68-021.webp|585]]
>
> Click to confirm the Concentric mate.
>
> While Mate command is still active, rotate the model as needed to select the bottom face of Shaft Support.
>
> ![[c68-022.webp|491]]
>
> Select the top face of the Base as shown below.
>
> ![[c68-023.webp|497]]
>
> ![[c68-024.webp|527]]
>
> Click to confirm the Coincident mate.
>
> As the Shaft Support is now fully constrained, press Esc key to exit the Mate command. Press Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c68-025.webp|386]]
>
> Click or press Ctrl+S key combination to save the assembly .
>
> Use Insert Components to bring the next component Shaft.SLDPRT into the assembly. Move the cursor to position and snap the Shaft at a desired position as shown below.
>
> ![[c68-026.webp|481]]
>
> Press Esc key to exit the Insert Component command. Hold Ctrl key and preselect the Right Planes of both the Base and Shaft Support as shown.
>
> ![[c68-027.webp|470]]
>
> ![[c68-028.webp|539]]
>
> Click to confirm the Coincident mate.
>
> While the mate command is still active, select the Shaft Support hole’s inner face and the outer face of the
>
> ![[c68-029.webp|486]]
>
> Click to confirm the Concentric mate.
>
> ![[c68-030.webp|523]]
>
> Click to confirm the Coincident mate.
>
> As the Shaft is now fully constrained, press Esc key to exit the Mate command. Press Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c68-031.webp|386]]
>
> Repeat the above steps to add another Shaft Support on the Opposite end of the Shaft as shown below.
>
> ![[c68-032.webp|571]]
>
> or press Ctrl+S key combination to save the assembly.
>
> ![[c68-033.webp|585]]
>
> Use Insert Components to bring the next component Roller.SLDPRT into the assembly. Move the cursor to position and snap the Roller at a desired position as shown below.
>
> ![[c68-034.webp|583]]
>
> Press Esc key to exit the Insert Component command.
>
> Hold Ctrl key and preselect the Front Plane of the Roller and the Right Plane of the Shaft Support as shown.
>
> ![[c68-035.webp|563]]
>
> Click to confirm the Coincident mate.
>
> As the mate command is still active, select the inner face of the Roller and the outer face of the Shaft as
>
> ![[c68-036.webp|530]]
>
> Click to confirm the Concentric mate.
>
> ![[c68-037.webp|524]]
>
> Click to confirm the Coincident mate.
>
> As the Roller is now fully constrained, Press Esc key to exit the Mate command. Press Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c68-038.webp|466]]
>
> Click or press Ctrl+S key combination to save the assembly.
>
> ![[c68-039.webp|186]]
>
> ![[c68-040.webp|381]]
>
> Use Insert Components to bring the next component Bushing.SLDPRT into the assembly. Move the cursor to position and snap the Bushing at a desired position as shown below.
>
> ![[c68-041.webp|585]]
>
> Press Esc key to exit the Insert Component command. Hold Ctrl key and preselect the Front Plane of the Bushing and the Right Plane of the Roller as shown.
>
> Use Mate command to add a Coincident mate between the selected planes.
>
> ![[c68-042.webp|585]]
>
> Click to confirm the Coincident mate.
>
> While the Mate command is still active, select both the inner faces of the holes of the Roller and the Bushing as shown below. This creates a Concentric Mate between the selected faces.
>
> ![[c68-043.webp|534]]
>
> Click to confirm the Concentric mate.
>
> While Mate command is still active, rotate the model as needed to select the outer face of Roller.
>
> ![[c68-044.webp|550]]
>
> Then select the inner face of the Bushing as shown below.
>
> ![[c68-045.webp|537]]
>
> ![[c68-046.webp|570]]
>
> Click to confirm the Coincident mate. As the Bushing is now fully constrained to the Roller, press Esc key to exit the Mate command.
>
> Repeat the above steps to add another Bushing on the other side of the roller as shown below.
>
> ![[c68-047.webp|490]]
>
> Click or press Ctrl+S key combination to save the assembly.
>
> ![[c68-048.webp|585]]
>
> ![[c68-049.webp|585]]
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c68-050.webp|466]]
>
> Click or press Ctrl+S key combination to save the assembly.
>
> **Sidebar - Why Assemblies Must Be Structured** A mechanical assembly is more than just placing parts together. Proper structure ensures accurate mating, correct motion relationships, reliable rebuild performance, clear exploded visualization, and accurate material reporting.
>
> Engineers must think about the order of component insertion, constraint logic, file organization, material assignment, and final visualization.
>
> ![[c68-051.webp|585]]
>
> Expand the Base component part under the Roller Assembly in the FeatureManager Design Tree. Right-click on Material and pick Edit Material. The Material Property Manager is displayed.
>
> ![[c68-052.webp|585]]
>
> ![[c68-053.webp|585]]
>
> ![[c68-054.webp|585]]
>
> ![[c68-055.webp|585]]
>
> Note that Alloy Steel has been assigned as the material of the Base component and its appearance has also been changed. This information will be used in the Bill of Material of the Assembly Drawing.
>
> ![[c68-056.webp|585]]
>
> Expand the Shaft Support component part under the Roller Assembly in the FeatureManager Design Tree. Right-click on Material and pick Edit Material. The Material Property Manager is displayed.
>
> ![[c68-057.webp|585]]
>
> ![[c68-058.webp|585]]
>
> ![[c68-059.webp|585]]
>
> Note that 6061 Alloy has been assigned as the material of the Shaft Support component and its appearance has also been changed. This information will be used in the Bill of Material of the Assembly Drawing.
>
> Repeat the above steps to assign materials for other components as shown below.
>
> **Part Name Material Category BASE** Alloy Steel Steel SHAFT SUPPORT 6061 Alloy Aluminium Alloys SHAFT Alloy Steel Steel ROLLER 2014 Alloy Aluminium Alloys BUSHING Brass Copper Alloys
>
> Press the Ctrl+7 key combination to fit the model in Isometric view to the graphics window.
>
> ![[c68-060.webp|534]]
>
> ![[c68-061.webp|585]]
>
> Click or press Ctrl+S key combination to save the progress.

## Creating Exploded Views

> [!sec]- Read Creating Exploded Views
> Exploded View Concept
>
> An exploded view separates components along defined directions to show how parts fit together. It improves clarity in assembly drawings, manuals, and service documentation without changing geometry.
>
> Select Exploded View icon in the Assembly tab on the CommandManager ribbon.
>
> ![[c68-062.webp|584]]
>
> Select all the Shaft Support as shown below. An XYZ triad pops up on the part to reposition it.
>
> ![[c68-063.webp|585]]
>
> Pick the X handle to drag the Shaft Support part along the X axis as shown below.
>
> ![[c68-064.webp|494]]
>
> If needed, you can enter a numerical value for precision in moving the parts, say 6in as shown below.
>
> ![[c68-065.webp|500]]
>
> Click to set the position and then add a next Explode step.
>
> Repeat the above steps to move all the remaining parts till you get the desired position of all the components in the assembly as shown below.
>
> ![[c68-066.webp|585]]
>
> Click to finalize the Exploded View. Note: You can select multiple components and move them together.
>
> ![[c68-067.webp|585]]
>
> ![[c68-068.webp|585]]
>
> Click or press Ctrl+S key combination to save the progress.
>
> Note: The assembly file should be saved in the same folder where all the part files used in the assembly are saved as shown below.
>
> ![[c68-069.webp|585]]
>
> If the assembly and part files are in separate folders, you will encounter errors when you try to reopen the assembly.

## Chapter Summary

> [!sec]- Read Chapter Summary
> ![[c68-070.webp|588]]

> [!pagefoot]
> [[68 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
