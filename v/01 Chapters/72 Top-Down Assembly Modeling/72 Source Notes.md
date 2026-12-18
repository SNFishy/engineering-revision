---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 72
page: "source"
field: "cad"
title: "72 Top-Down Assembly Modeling"
pdf_pages: [710, 757]
tags: ["oc/ch72", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 72"]]})
```

> [!tabs]
> **Source** [[72 Simple Notes|Simple]] [[72 Trainers|Trainers]] [[72 Derivations|Derivs]] [[72 Flashcards|Flashcards]] [[72 Practice Questions|Questions]] [[72 Exam Paper|Paper]] [[72 Definitions|Defs]] [[72 Equations|Eqns]] [[71 Source Notes|◀ 71]] [[73 Source Notes|73 ▶]]

# 72 · Top-Down Assembly Modeling

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 72, "strip": true})
```

> [!hero] Chapter 72 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 710–757 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 72, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 72})
```

> [!toc]- Contents · 8 sections
> [[#Introduction|Introduction]] [[#Designing Parts in Context: Top-Down Assembly Modeling in|Designing Parts in Context: Top-Down A…]] [[#SolidWorks|SolidWorks]] [[#Designing Parts in Context: Top-Down Assembly Modeling in SolidWorks|Designing Parts in Context: Top-Down A…]] [[#Chapter Learning Objectives|Chapter Learning Objectives]] [[#Bottom-Up vs. Top-Down Assembly Design Approaches|Bottom-Up vs. Top-Down Assembly Design…]] [[#Designing a propeller protector as part of the drone assembly|Designing a propeller protector as par…]] [[#Chapter Conclusion|Chapter Conclusion]]

## Introduction

> [!sec]- Read Introduction
> ![[c72-001.webp|644]]

## Designing Parts in Context: Top-Down Assembly Modeling in

> [!sec]- Read Designing Parts in Context: Top-Down A…
>

## SolidWorks

> [!sec]- Read SolidWorks
>

## Designing Parts in Context: Top-Down Assembly Modeling in SolidWorks

> [!sec]- Read Designing Parts in Context: Top-Down A…
>

## Chapter Learning Objectives

> [!sec]- Read Chapter Learning Objectives
> After completing this chapter, students will be able to:
>
> - Explain the difference between bottom-up and top-down assembly modeling approaches.
>
> - Describe how design intent can be maintained across multiple components in an assembly.
>
> - Recognize situations where top-down modeling is advantageous during early product design.
>
> - Create new parts directly within an assembly environment.
>
> - Define geometry using references from existing components.
>
> - Use Convert Entities to capture geometry from neighboring parts.
>
> - Use shared assembly references to control part positioning and orientation.
>
> - Maintain parametric relationships between assembly components.
>
> - Generate geometry using Extruded Boss/Base, Thin Features, and Sweep operations.
>
> - Apply Circular Pattern features within the assembly context
>
> - Create trajectories and cross-sections for sweep features.
>
> - Modify sketches to resolve geometric gaps or inconsistencies.
>
> - Use Edit Component mode to modify parts within the assembly.
>
> - Switch between assembly editing and part editing workflows.
>
> - Save and manage newly created in-context parts within the assembly file structure.
>
> - Evaluate how in-context modeling improves fit and alignment between components.
>
> - Relate assembly-driven modeling to real-world product development workflows.
>
> - Produce parametric components that update automatically when assembly geometry changes.
>
> In earlier chapters, you learned how to create individual parts in SolidWorks by sketching features, adding dimensions, and generating 3D geometry. While this skill is essential, real engineering design rarely involves isolated parts.
>
> Most mechanical products consist of multiple interacting components that must:
>
> - Fit together properly
>
> - Move relative to one another
>
> - Satisfy functional, spatial, and manufacturing constraints
>
> Designing parts without considering how they interact often leads to:
>
> - Interference issues
>
> - Poor fit or alignment
>
> - Late-stage redesign
>
> - Inefficient modeling workflows
>
> This chapter introduces the design of parts in the context of an assembly, using a top-down approach.

## Bottom-Up vs. Top-Down Assembly Design Approaches

> [!sec]- Read Bottom-Up vs. Top-Down Assembly Design…
> Before learning the top-down method, it is important to understand how it differs from the bottom-up approach.
>
> In a bottom-up approach:
>
> - Each part is modeled independently
>
> - Parts are later assembled using mates
>
> - Design changes require editing multiple files separately
>
> This approach works well when:
>
> - All dimensions are known in advance
>
> - Parts are standardized
>
> - Geometry is unlikely to change
>
> However, for early-stage design, bottom-up modeling can cause issues:
>
> - Parts no longer fit when dimensions change
>
> - Assembly updates become time-consuming
>
> - Design intent is difficult to maintain
>
> **Top-Down Design -** In a top-down approach:
>
> - The assembly drives the design
>
> - Parts are created in the context of other components
>
> - Geometry is defined relative to shared references
>
> **Designing in Context -** Designing a part in context means that:
>
> - The part’s geometry depends on surrounding components
>
> - Sketches reference other parts or layout geometry
>
> - Changes propagate automatically through the assembly
>
> Rather than guessing these values independently, top-down modeling allows explicit definition of relationships.
>
> In the remainder of this chapter, you will apply the top-down approach to a simple but realistic design problem.

## Designing a propeller protector as part of the drone assembly

> [!sec]- Read Designing a propeller protector as par…
> Open the Drone Main assembly file.
>
> ![[c72-002.webp|166]]
>
> ![[c72-003.webp|383]]
>
> Navigate to the folder where all the drone parts, sub-assembly, and assembly files are located.
>
> ![[c72-004.webp|585]]
>
> Open the Drone main assembly.
>
> ![[c72-005.webp|585]]
>
> ![[c72-006.webp|585]]
>
> ![[c72-007.webp|585]]
>
> A check mark appears on the cursor.
>
> Select the top face of the drone arm as shown.
>
> The Edit Component mode is now active. The assembly turns transparent.
>
> ![[c72-008.webp|585]]
>
> If you scroll down the model tree, you will see a new part has been created, and a sketch has been created on the top face of the Drone arm, which was selected earlier, and is now active.
>
> ![[c72-009.webp|585]]
>
> Click the Space bar to show the view palette and select the Normal to command. Alternatively, you can click CTRL+8.
>
> ![[c72-010.webp|585]]
>
> command to create the sketch as shown.
>
> Select all the edges as shown. Click on the check Mark to complete the command.
>
> ![[c72-011.webp|585]]
>
> ![[c72-012.webp|585]]
>
> Use the line command to create and dimension the vertical lines as shown below.
>
> ![[c72-013.webp|585]]
>
> ![[c72-014.webp|585]]
>
> ![[c72-015.webp|585]]
>
> Click on the check Mark to complete the command.
>
> Use the convert entities command again to create two circles as shown.
>
> ![[c72-016.webp|585]]
>
> Click on Exit Sketch to complete the sketch.
>
> ![[c72-017.webp|585]]
>
> ![[c72-018.webp|585]]
>
> Select the Sketch recently created under the new part from the fly out manager.
>
> ![[c72-019.webp|585]]
>
> Create a Blind extrusion of 5 mm as shown.
>
> ![[c72-020.webp|585]]
>
> Click on the check Mark to complete the command.
>
> ![[c72-021.webp|585]]
>
> Select the top surface of the Drone arm.
>
> ![[c72-022.webp|585]]
>
> ![[c72-023.webp|585]]
>
> Create a new plane 30 mm above the drone arm as shown.
>
> ![[c72-024.webp|585]]
>
> ![[c72-025.webp|585]]
>
> Click on the check Mark to complete the command.
>
> Right-click on the newly created plane from the model tree and select Create New sketch
>
> ![[c72-026.webp|585]]
>
> Create a new sketch as shown below.
>
> ![[c72-027.webp|585]]
>
> ![[c72-028.webp|585]]
>
> Create two center lines connecting the arc's center to its ends. And create another horizontal centerline. Creat dimensions as shown below.
>
> ![[c72-029.webp|585]]
>
> Click on Exit Sketch to complete the sketch.
>
> ![[c72-030.webp|585]]
>
> ![[c72-031.webp|585]]
>
> Create a thin extruded feature with a 5 mm width and 10 mm thickness as shown.
>
> ![[c72-032.webp|585]]
>
> Click on the check Mark to complete the command.
>
> ![[c72-033.webp|585]]
>
> Right-click on the Top plane from the model tree and select Create New sketch .
>
> ![[c72-034.webp|585]]
>
> Use the Line command and the Tangent Arc command to create the sketch as shown below.
>
> ![[c72-035.webp|177]]
>
> ![[c72-036.webp|585]]
>
> Hold the CTRL key and select the center of the arc and the line as shown, and create a Coincident relation between them.
>
> ![[c72-037.webp|585]]
>
> Click on Exit Sketch to complete the sketch.
>
> ![[c72-038.webp|585]]
>
> ![[c72-039.webp|585]]
>
> Select the endpoint of the line and the line as the first and the second reference to create a new plane as shown.
>
> ![[c72-040.webp|585]]
>
> Right-click on the newly created plane and create a new sketch.
>
> ![[c72-041.webp|483]]
>
> Create a rectangle and a centerline as shown.
>
> ![[c72-042.webp|585]]
>
> Hold the CTRL key and select the endpoints of the rectangle edge and the centerline, and create a Symmetric relation between them. Add the dimension for the width.
>
> ![[c72-043.webp|585]]
>
> ![[c72-044.webp|408]]
>
> Click on Exit Sketch to complete the sketch.
>
> ![[c72-045.webp|585]]
>
> ![[c72-046.webp|585]]
>
> ![[c72-047.webp|585]]
>
> Click on the check Mark to complete the command.
>
> Note that there is a gap in the sweep and the extruded features.
>
> ![[c72-048.webp|429]]
>
> To fix this Right-click on the sketch of the trajectory and select Edit sketch.
>
> ![[c72-049.webp|342]]
>
> ![[c72-050.webp|585]]
>
> Select the Coincident relation at the end of the line segment and delete it.
>
> ![[c72-051.webp|369]]
>
> Drag the endpoint to move it slightly inwards as shown.
>
> ![[c72-052.webp|585]]
>
> ![[c72-053.webp|585]]
>
> Use the line command to extend the sketch further from the arc end as shown.
>
> ![[c72-054.webp|585]]
>
> Click on Exit Sketch to complete the sketch.
>
> The gaps are now fixed.
>
> ![[c72-055.webp|585]]
>
> Preselect the Sweep from the tree and select the Circular Pattern command from the Features tab.
>
> ![[c72-056.webp|585]]
>
> Select the circular edge as the direction reference and create a Symmetric pattern in the other direction as shown.
>
> ![[c72-057.webp|585]]
>
> Click on the check Mark to complete the command.
>
> ![[c72-058.webp|541]]
>
> On your own, experiment with different dimensions and feature design for the propeller protector.
>
> You are currently working in the Edit Component mode.
>
> ![[c72-059.webp|585]]
>
> You can uncheck it by clicking it, then return to assembly modeling mode.
>
> ![[c72-060.webp|585]]
>
> To get back in the Edit Component mode, Right-clcik on the part from the model tree and select Edit Part
>
> ![[c72-061.webp|345]]
>
> You can open the newly created part by Right-clicking on it and selecting Open
>
> ![[c72-062.webp|518]]
>
> ![[c72-063.webp|585]]
>
> The part can be edited further in this mode.
>
> ![[c72-064.webp|585]]
>
> ![[c72-065.webp|391]]

## Chapter Conclusion

> [!sec]- Read Chapter Conclusion
> In this chapter, you learned how to design parts directly within an assembly using a top-down modeling approach. Unlike traditional bottom-up workflows, where parts are created independently, top-down modeling allows designers to define relationships between components early in the design process. By creating parts in context, referencing existing geometry, and using shared assembly features, engineers can ensure proper fit, alignment, and functionality between components.
>
> The example of the drone propeller protector demonstrated how sketches, reference planes, sweeps, and patterns can be created while working inside an assembly. This approach allows changes made to one component to automatically propagate to related parts, helping maintain design intent and reducing the need for time-consuming redesign. Top-down assembly modeling is widely used in industry for complex products that require multiple components to interact precisely.
>
> In the next stages of your design workflow, the techniques introduced in this chapter will allow you to build more complex assemblies, manage relationships between components, and develop designs that reflect real engineering practice.

> [!pagefoot]
> [[72 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
