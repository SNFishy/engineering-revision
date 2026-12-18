---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 78
page: "source"
field: "cad"
title: "78 Clutch Diaphragm Plate"
pdf_pages: [932, 966]
tags: ["oc/ch78", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 78"]]})
```

> [!tabs]
> **Source** [[78 Simple Notes|Simple]] [[78 Trainers|Trainers]] [[78 Derivations|Derivs]] [[78 Flashcards|Flashcards]] [[78 Practice Questions|Questions]] [[78 Exam Paper|Paper]] [[78 Definitions|Defs]] [[78 Equations|Eqns]] [[77 Source Notes|◀ 77]] [[79 Source Notes|79 ▶]]

# 78 · Clutch Diaphragm Plate

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 78, "strip": true})
```

> [!hero] Chapter 78 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 932–966 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 78, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 78})
```

> [!toc]- Contents · 3 sections
> [[#Introduction|Introduction]] [[#Set Overall Drafting Standard, Units System, and|Set Overall Drafting Standard, Units S…]] [[#Precision|Precision]]

## Introduction

> [!sec]- Read Introduction
> ![[c78-001.webp|636]]
>
> After completing this chapter, students will be able to:
>
> - Apply diametric dimensions relative to construction geometry.
>
> - Construct fully defined rotational cross-sections.
>
> - Generate geometry using the Revolved Surface feature.
>
> - Understand the distinction between surface and solid modeling.
>
> - Convert surface geometry into solid bodies.
>
> - Apply face-based fillets to revolved geometry.
>
> - Sequence surface and solid features logically for model stability.
>
> - Use centerlines to enforce symmetry in complex sketches.
>
> - Apply Symmetric constraints to maintain balanced geometry.
>
> - Convert sketch entities into construction geometry to guide cut features.
>
> - Understand bidirectional cut behavior.
>
> - Ensure uniform material removal across rotational geometry.
>
> - Apply Circular Pattern to replicate features.
>
> - Select appropriate circular references for pattern direction.
>
> - Control instance count and angular spacing.
>
> - Use patterned cuts to create rotational symmetry efficiently.
>
> - Modify profile dimensions to observe diaphragm geometry updates.
>
> - Adjust pattern instance count to vary slot density.
>
> ![[c78-002.webp|564]]
>
> SolidWorks has two modes in its dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c78-003.webp|564]]
>
> Select Advanced mode.
>
> ![[c78-004.webp|564]]
>
> Note that Part is selected under default templates in the dialog box.
>
> **Click** .
>
> Click Cancel Sketch button
>
> ![[c78-005.webp|515]]
>
> ![[c78-006.webp|564]]
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c78-007.webp|564]]

## Set Overall Drafting Standard, Units System, and

> [!sec]- Read Set Overall Drafting Standard, Units S…
>

## Precision

> [!sec]- Read Precision
> ![[c78-008.webp|564]]
>
> ![[c78-009.webp|564]]
>
> ![[c78-010.webp|564]]
>
> ![[c78-011.webp|564]]
>
> By default, MMGS is already selected. Choose IPS. Keep THREE decimal places for Length of Basic Units.
>
> ![[c78-012.webp|564]]
>
> ![[c78-013.webp|585]]
>
> ![[c78-014.webp|585]]
>
> Create centerlines in the sketch.
>
> ![[c78-015.webp|585]]
>
> The resulting centerlines should appear as shown below:
>
> ![[c78-016.webp|585]]
>
> Create and dimension the sketch as shown below.
>
> ![[c78-017.webp|519]]
>
> **NOTE** : To create the diametric dimension, select the endpoint of the horizontal centerline and move the cursor below the centerline.
>
> ![[c78-018.webp|585]]
>
> (Refer to the official SolidWorks Sketch Fillet help page for more information.)
>
> ![[c78-019.webp|495]]
>
> The resulting fillets appear as follows:
>
> ![[c78-020.webp|461]]
>
> ![[c78-021.webp|585]]
>
> Right-click on the feature ribbon, hover your cursor over the Tabs menu, and select Surfaces to add it on the ribbon.
>
> ![[c78-022.webp|584]]
>
> ![[c78-023.webp|658]]
>
> Surface modeling commands are now available in the Surfaces tab:
>
> ![[c78-024.webp|585]]
>
> ![[c78-025.webp|585]]
>
> Preselect the Sketch in the Feature Tree and select the Revolved surface command. Select the horizontal axis as the axis of revolution (as shown on the next page).
>
> (See the SolidWorks Revolved Surface help page for more information.)
>
> ![[c78-026.webp|585]]
>
> The resulting revolved surface appears as shown below:
>
> ![[c78-027.webp|585]]
>
> Preselect the Surface-Revolve and select the Thicken command.
>
> ![[c78-028.webp|585]]
>
> Add the thickness value of 2 mm. Click on the check mark to execute the command.
>
> ![[c78-029.webp|585]]
>
> ![[c78-030.webp|585]]
>
> ![[c78-031.webp|585]]
>
> Select the indicated two faces to add the 1mm fillets to the four edges as shown.
>
> Click on the check mark to execute the command.
>
> ![[c78-032.webp|585]]
>
> The part will now appear as shown below:
>
> ![[c78-033.webp|428]]
>
> ![[c78-034.webp|585]]
>
> Select the Right-plane on the Feature Tree. Right-click and select Sketch to create a new sketch. Create two centerlines, horizontal and vertical, infinite length, using the process described earlier.
>
> Create a rectangle and make it symmetric to the vertical centerline.
>
> ![[c78-035.webp|495]]
>
> Select the two endpoints of the line and the vertical centerline while holding the CTRL key. Add the Symmetric constraint from the manager.
>
> ![[c78-036.webp|585]]
>
> The rectangle is now symmetrical to the vertical centerline.
>
> ![[c78-037.webp|585]]
>
> (See the SolidWorks Sketch Relations help page for more information.)
>
> ![[c78-038.webp|585]]
>
> Select the center rectangle command. Create a rectangle centered on the vertical centerline with the bottom edge colinear with the top edge of the lower rectangle.
>
> ![[c78-039.webp|585]]
>
> ![[c78-040.webp|585]]
>
> Draw another rectangle centered on the vertical centerline
>
> ![[c78-041.webp|585]]
>
> **Dimension** the sketch as shown below.
>
> ![[c78-042.webp|585]]
>
> Select all the rectangles and convert them to construction lines.
>
> ![[c78-043.webp|585]]
>
> The rectangles now all consist of dotted lines, indicating they have successfully been converted into construction lines.
>
> ![[c78-044.webp|553]]
>
> Complete and dimension the sketch as shown.
>
> NOTE- The sketch should be a closed contour; entire sketch should have a faint blue shade to indicate it is closed.
>
> ![[c78-045.webp|478]]
>
> ![[c78-046.webp|585]]
>
> Select the sketch and select the Extruded Cut feature from the Features tab.
>
> ![[c78-047.webp|584]]
>
> Select Through All – Both. Click on the check mark to execute the command.
>
> ![[c78-048.webp|584]]
>
> The resulting extruded cut will appear as shown below.
>
> ![[c78-049.webp|585]]
>
> Select the Cut-Extrude and select the Circular-Pattern command from the Features tab.
>
> ![[c78-050.webp|585]]
>
> **Select any circular edge** for direction reference.
>
> Create 18 equally spaced instances as shown. Click on the check mark to execute the command.
>
> ![[c78-051.webp|585]]
>
> The resulting circular pattern will appear as shown below.
>
> THE PART IS NOW COMPLETE.
>
> ![[c78-052.webp|585]]
>
> This chapter demonstrates how surface-based modeling can be integrated with traditional solid features to produce complex rotational components. By combining revolved surfaces, controlled thickening, symmetric sketch constraints, and patterned cuts, the diaphragm plate evolves into a structurally detailed and fully parametric part. This workflow demonstrates how hybrid modeling techniques can be used to create complex rotational parts. Such approaches are commonly used in mechanical components such as diaphragms, turbine disks, brake rotors, and other radially patterned mechanical components.

> [!pagefoot]
> [[78 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
