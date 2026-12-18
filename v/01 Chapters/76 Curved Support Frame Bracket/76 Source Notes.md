---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 76
page: "source"
field: "cad"
title: "76 Curved Support Frame Bracket"
pdf_pages: [863, 887]
tags: ["oc/ch76", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 76"]]})
```

> [!tabs]
> **Source** [[76 Simple Notes|Simple]] [[76 Trainers|Trainers]] [[76 Derivations|Derivs]] [[76 Flashcards|Flashcards]] [[76 Practice Questions|Questions]] [[76 Exam Paper|Paper]] [[76 Definitions|Defs]] [[76 Equations|Eqns]] [[75 Source Notes|◀ 75]] [[77 Source Notes|77 ▶]]

# 76 · Curved Support Frame Bracket

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 76, "strip": true})
```

> [!hero] Chapter 76 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 863–887 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 76, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 76})
```

> [!toc]- Contents · 1 sections
> [[#Introduction|Introduction]]

## Introduction

> [!sec]- Read Introduction
> ![[c76-001.webp|705]]
>
> - Apply geometric relations to control sketch behavior.
>
> - Use Sketch Fillet to smooth interior corners.
>
> - Fully define 2D sketches using dimensional and geometric constraints.
>
> - Create reference planes using existing sketch entities and endpoints.
>
> - Understand how non-default planes support advanced feature creation.
>
> - Create sweep profiles on user-defined planes.
>
> - Apply the Pierce relation to connect a profile to a trajectory.
>
> - Generate solid geometry using Swept Boss/Base.
>
> - Distinguish between planar sweeps and trajectory-driven sweeps.
>
> - Use the Hole Wizard to create standardized holes.
>
> - Select appropriate standards (ANSI Metric) and drill sizes.
>
> - Position holes using the Positions tab.
>
> - Dimension hole placement using Smart Dimension.
>
> - Create slots using the Slot tool.
>
> - Create multiple cut features on different faces.
>
> - Apply fillets of varying radii to different edge groups.
>
> - Maintain feature stability.
>
> - Modify sweep path geometry and observe downstream changes.
>
> - Adjust hole placement while preserving symmetry.
>
> - Relate curved bracket geometry to structural mounting components.
>
> Create a new part file. Save it and name it appropriately.
>
> Create a folder for your part files such as ………. \SW Files\Tutorials\
>
> ![[c76-002.webp|616]]
>
> ![[c76-003.webp|585]]
>
> ![[c76-004.webp|585]]
>
> ![[c76-005.webp|389]]
>
> Use the Line command and create the line chain and dimension it using the Smart Dimension command as shown below.
>
> ![[c76-006.webp|419]]
>
> Hold the Ctrl key and select the two edges as shown, and add the Parallel relation between them.
>
> ![[c76-007.webp|540]]
>
> ![[c76-008.webp|477]]
>
> ![[c76-009.webp|585]]
>
> ![[c76-010.webp|534]]
>
> ![[c76-011.webp|515]]
>
> ![[c76-012.webp|585]]
>
> Create a plane using the plane command from Reference geometry
>
> ![[c76-013.webp|525]]
>
> Select the end point of the sketch and the line as references to create the new plane as shown.
>
> ![[c76-014.webp|397]]
>
> click on the Check mark to execute the command.
>
> ![[c76-015.webp|585]]
>
> ![[c76-016.webp|585]]
>
> ![[c76-017.webp|473]]
>
> ![[c76-018.webp|585]]
>
> ![[c76-019.webp|362]]
>
> ![[c76-020.webp|585]]
>
> Select the rectangle as the Sweep profile and the other sketch as the Sweep Trajectory , as shown. Click on the check mark to complete the feature.
>
> ![[c76-021.webp|459]]
>
> ![[c76-022.webp|459]]
>
> ![[c76-023.webp|585]]
>
> ![[c76-024.webp|585]]
>
> ![[c76-025.webp|602]]
>
> Select Hole as the Hole-Type Select Standard as ANSI Metric Select Drill sizes as Type Select Size – 7.0 Make sure to Uncheck Near Side- Countersinking and Far Side Countersinking.
>
> ![[c76-026.webp|585]]
>
> Select the flat face as shown.
>
> ![[c76-027.webp|478]]
>
> ![[c76-028.webp|585]]
>
> Dimension the holes as shown using the Smart Dimension command.
>
> ![[c76-029.webp|270]]
>
> ![[c76-030.webp|585]]
>
> Repeat this step to create two holes on the inclined flat face on the other side as shown.
>
> ![[c76-031.webp|389]]
>
> ![[c76-032.webp|384]]
>
> ![[c76-033.webp|585]]
>
> ![[c76-034.webp|585]]
>
> ![[c76-035.webp|434]]
>
> ![[c76-036.webp|585]]
>
> Pre-select the created sketch and select Extruded-Cut .
>
> ![[c76-037.webp|585]]
>
> Select the Through All option for the direction 1 of the depth of cut. Click on the Check mark to complete the feature.
>
> ![[c76-038.webp|560]]
>
> ![[c76-039.webp|355]]
>
> ![[c76-040.webp|585]]
>
> Dimension the sketch as shown.
>
> ![[c76-041.webp|347]]
>
> ![[c76-042.webp|585]]
>
> Preselect the sketch and Select Extruded cut .
>
> ![[c76-043.webp|431]]
>
> Select Through All as the depth of direction 1
>
> ![[c76-044.webp|381]]
>
> ![[c76-045.webp|585]]
>
> ![[c76-046.webp|423]]
>
> Click on the Check mark to complete the feature.
>
> ![[c76-047.webp|585]]
>
> ![[c76-048.webp|585]]
>
> Click on the Check mark to complete the feature.
>
> Click here for more details on Fillet Command
>
> ![[c76-049.webp|470]]
>
> In this chapter, you constructed a curved structural bracket using sweep-based geometry and multiple secondary features. By combining trajectory-driven modeling, standardized hole creation, slot cuts, and edge refinement, the component evolved into a functional mechanical part. This workflow demonstrates how complex components can be developed through controlled parametric modeling. The use of sweep features, reference planes, and standardized hole placement prepares you to design structural supports and mounting hardware for real engineering applications.

> [!pagefoot]
> [[76 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
