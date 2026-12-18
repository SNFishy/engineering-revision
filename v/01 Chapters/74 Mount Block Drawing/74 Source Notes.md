---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 74
page: "source"
field: "cad"
title: "74 Mount Block Drawing"
pdf_pages: [786, 810]
tags: ["oc/ch74", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 74"]]})
```

> [!tabs]
> **Source** [[74 Simple Notes|Simple]] [[74 Trainers|Trainers]] [[74 Derivations|Derivs]] [[74 Flashcards|Flashcards]] [[74 Practice Questions|Questions]] [[74 Exam Paper|Paper]] [[74 Definitions|Defs]] [[74 Equations|Eqns]] [[73 Source Notes|◀ 73]] [[75 Source Notes|75 ▶]]

# 74 · Mount Block Drawing

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 74, "strip": true})
```

> [!hero] Chapter 74 · Source Notes
> Verbatim text of S. Moon, *Introduction to Computer-Aided Design Using SOLIDWORKS* (NJIT Open Textbook). CC BY-NC-SA 4.0. Book pages 786–810 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 74, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 74})
```

> [!toc]- Contents · 4 sections
> [[#Introduction|Introduction]] [[#Create a New Drawing File|Create a New Drawing File]] [[#Edit the Drawing Sheet Format|Edit the Drawing Sheet Format]] [[#Export as a PDF file|Export as a PDF file]]

## Introduction

> [!sec]- Read Introduction
> ![[c74-001.webp|216]]
>
> Chapter Learning Objectives After completing this chapter, students will be able to:
>
> - Create a new drawing using standard sheet sizes.
>
> - Select appropriate drawing templates.
>
> - Insert model views from a part file.
>
> - Configure view scale and display style.
>
> Orthographic Projection
>
> - Place Front, Top, and Right views correctly.
>
> - Understand projected view relationships.
>
> - Align views using automatic projection tools.
>
> - Reposition views for clarity and balance.
>
> Centerlines and Center Marks
>
> - Insert automatic centerlines in drawing views.
>
> - Add center marks to circular features.
>
> Model-Based Dimension Import
>
> - Import dimensions directly from the 3D model.
>
> - Eliminate duplicate dimensions.
>
> - Move dimensions between views.
>
> - Adjust dimension placement for readability.
>
> - Insert an isometric view for visual clarity.
>
> - Select appropriate display styles.
>
> - Maintain consistent scaling across views.
>
> Sheet Format Editing
>
> - Edit title block information.
>
> - Modify drawing notes.
>
> - Adjust font size and capitalization.
>
> Export and File Management
>
> - Export drawings as PDF files.

## Create a New Drawing File

> [!sec]- Read Create a New Drawing File
> ![[c74-002.webp|564]]
>
> SolidWorks has two modes in its New SOLIDWORKS Document dialog box:
>
> 1. Novice mode – this is a default mode with three default templates – Part, Assembly and Drawing. 2. Advanced mode – provides access to additional templates and tabs created in System Options.
>
> ![[c74-003.webp|565]]
>
> Select Advanced mode.
>
> Select Drawing under default templates in the dialog box.
>
> ![[c74-004.webp|574]]
>
> The Sheet Format/Size dialog box appears.
>
> ![[c74-005.webp|479]]
>
> Pick B(ANSI) Landscape under the Standard Sheet sizes. Click .
>
> A new drawing sheet gets created from the selected template.
>
> ![[c74-006.webp|562]]
>
> ![[c74-007.webp|564]]
>
> Navigate to the working folder where you downloaded the given part files. Pick the Mount Block file.
>
> ![[c74-008.webp|564]]
>
> **Click** .
>
> The Drawing View PropertyManager appears.
>
> ![[c74-009.webp|564]]
>
> Pick Hidden Lines Visible . Under Scale: Pick Use sheet scale and note that it is 1:1. Keep Dimension Type to True. Set Cosmetic Thread Display to Draft quality.
>
> Move the cursor on to the Drawing sheet to view the boundary of the Front view.
>
> ![[c74-010.webp|564]]
>
> Click to snap the Front view of the model at the desired location.
>
> ![[c74-011.webp|564]]
>
> Next move the cursor upwards to place the Top view of the model as shown below.
>
> ![[c74-012.webp|564]]
>
> Click to snap the Top view of the model at the desired location.
>
> ![[c74-013.webp|564]]
>
> Repeat the steps to place the Right side view of the model as shown below.
>
> ![[c74-014.webp|564]]
>
> **Click** or Press Esc key to exit the command.
>
> ![[c74-015.webp|564]]
>
> ![[c74-016.webp|560]]
>
> Enter MOUNT BLOCK DRAWING for the file name. Use your initials instead. Click .
>
> Pick Centerline tool from the Annotation tab in the CommandManager ribbon.
>
> ![[c74-017.webp|564]]
>
> ![[c74-018.webp|564]]
>
> Click on each drawing view to insert the centerlines automatically as required.
>
> ![[c74-019.webp|564]]
>
> Pick the Center Mark tool from the Annotation tab in the CommandManager ribbon.
>
> ![[c74-020.webp|564]]
>
> Pick the arc as shown below.
>
> ![[c74-021.webp|564]]
>
> Center lines are created on the arc as shown below.
>
> ![[c74-022.webp|564]]
>
> Press Esc key to exit the Center Mark command.
>
> Hover over a drawing view to show its boundary.
>
> ![[c74-023.webp|564]]
>
> Move the cursor over the boundary and when the cursor changes to a four-headed arrow , click and drag to reposition the drawing view required.
>
> ![[c74-024.webp|564]]
>
> ![[c74-025.webp|564]]
>
> The Model Items PropertyManager appears.
>
> ![[c74-026.webp|564]]
>
> The drawing sheet gets populated with the dimensions as shown below.
>
> ![[c74-027.webp|564]]
>
> Click and drag the dimensions to reposition them for better readability.
>
> ![[c74-028.webp|564]]
>
> To move a dimension from one view to another, hold the Shift key, then drag and drop the dimension from one view to another as shown below. Alternatively, you may use Ctrl key to copy a dimension.
>
> ![[c74-029.webp|564]]
>
> Repeat the process to position the dimensions as required.
>
> ![[c74-030.webp|564]]
>
> Note that the dimension lines are overlapping with the drawing lines. Drag the endpoints as required until they are no longer overlapping.
>
> ![[c74-031.webp|564]]
>
> ![[c74-032.webp|564]]
>
> ![[c74-033.webp|177]]
>
> The Model View property manager appears. Under Part/Assembly to insert: Double-click on the Mount Block from the Open documents. Alternatively, you can click on the Browse icon to open the part file.
>
> ![[c74-034.webp|564]]
>
> Move the cursor to position the view box on the top right corner of the drawing sheet as shown below.
>
> ![[c74-035.webp|564]]
>
> Click to snap the Isometric view of the Model.
>
> ![[c74-036.webp|564]]
>
> Click Save icon or press Ctrl+S key combination to save the drawing.

## Edit the Drawing Sheet Format

> [!sec]- Read Edit the Drawing Sheet Format
> Modify the text size of Dwg No. Mount Block Drawing.
>
> ![[c74-037.webp|564]]
>
> Double-click the desired text note and change the font size and font style as required. Make it All CAPs.
>
> ![[c74-038.webp|564]]
>
> Press Esc key to accept the changes.
>
> Add a Title Note to the drawing sheet.
>
> ![[c74-039.webp|564]]
>
> Double click and type the title for your drawing sheet as required. Use your initials instead.
>
> ![[c74-040.webp|564]]
>
> Press Esc key to add the note.
>
> ![[c74-041.webp|564]]
>
> Click to position and create Text as shown below.
>
> ![[c74-042.webp|564]]
>
> When done, right-click the graphics area again and select Edit Sheet to get back to the Sheet.
>
> ![[c74-043.webp|564]]
>
> Alternatively, you can click on icon to the top right to exit the sheet format view.
>
> The final drawing sheet should be similar to the one shown below.
>
> ![[c74-044.webp|564]]
>
> Click Save icon or press Ctrl+S key combination to save the drawing.

## Export as a PDF file

> [!sec]- Read Export as a PDF file
> Click on the arrow beside the Save icon and select Save As .
>
> ![[c74-045.webp|563]]
>
> Click on the arrow against the Save as type: to open the file type dropdown menu.
>
> ![[c74-046.webp|564]]
>
> Select Adobe Portable Document Format (\*.pdf) as the file type.
>
> ![[c74-047.webp|564]]
>
> Enter MOUNT BLOCK DRAWING for the file name. Use your initials instead.
>
> Click .
>
> ![[c74-048.webp|558]]
>
> Drafting Standards: ANSI (American National Standards Institute) In the United States, engineering drawings commonly follow ANSI standards. ANSI defines standard sheet sizes (such as A, B, C, D, and E), dimensioning practices, line types, text height conventions, and projection methods. ANSI standards ensure that drawings are interpreted consistently across manufacturers, suppliers, and inspection teams. For example, third-angle projection is typically used in ANSI drawings, and dimensions are placed to clearly define size without ambiguity.
>
> Following drafting standards is critical because engineering drawings serve as legal and technical documents that communicate manufacturing requirements.
>
> Chapter Summary In this chapter, you created a complete part drawing from a 3D model. By inserting orthographic views, adding centerlines and center marks, importing dimensions, and refining the layout, you produced a standardized document suitable for manufacturing.
>
> Technical drawings translate digital models into standardized communication tools. Mastery of part documentation ensures that your designs can be accurately interpreted, manufactured, and inspected.

> [!pagefoot]
> [[74 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
