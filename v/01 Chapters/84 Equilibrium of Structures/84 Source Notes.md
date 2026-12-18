---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 84
page: "source"
field: "statics"
title: "84 Equilibrium of Structures"
pdf_pages: [199, 231]
tags: ["oc/ch84", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 84"]]})
```

> [!tabs]
> **Source** [[84 Simple Notes|Simple]] [[84 Trainers|Trainers]] [[84 Derivations|Derivs]] [[84 Flashcards|Flashcards]] [[84 Practice Questions|Questions]] [[84 Exam Paper|Paper]] [[84 Definitions|Defs]] [[84 Equations|Eqns]] [[83 Source Notes|◀ 83]] [[85 Source Notes|85 ▶]]

# 84 · Equilibrium of Structures

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 84, "strip": true})
```

> [!hero] Chapter 84 · Source Notes
> Verbatim text of D. Baker and W. Haynes, *Engineering Statics: Open and Interactive*. CC BY-NC-SA 4.0. Book pages 199–231 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 84, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 84})
```

> [!toc]- Contents · 9 sections
> [[#Introduction|Introduction]] [[#6.1 Structures|6.1]] [[#6.2 Interactions between members|6.2]] [[#6.3 Trusses|6.3]] [[#6.4 Method of Joints|6.4]] [[#6.5 Method of Sections|6.5]] [[#6.6 Frames and Machines|6.6]] [[#6.7 Summary|6.7]] [[#6.8 Exercises (Ch. 6)|6.8]]

## Introduction

> [!sec]- Read Introduction
> In this chapter, you will conduct static analysis of multi-body structures. Broadly defined, a structure is any set of interconnected rigid bodies designed to serve a purpose. The parts of the structure may move relative to one another, like the blades of scissors, or they may be fixed relative to one another, like the structural members of a bridge.
>
> Analysis of structures involves determining all forces acting on and between individual members of the structure. Fundamentally there is nothing new here; the techniques you have already learned apply, however, structures tend to have more unknown forces, and so are more involved and provide more opportunities for error than the problems you have previously encountered. Correct free-body diagrams and careful work are required, as always.

## 6.1 Structures

> [!sec]- Read 6.1
> Structures fall into three broad categories: trusses, frames, and machines, and you should be able to identify which is which.
>
> A truss is a multi-body structure made up of long slender members connected at their ends in triangular subunits. Truss members carry axial forces only. Trusses are commonly used for spanning large distances without interruption: bridges, roof systems, stadiums, aircraft hangers, auditoriums for example. They are also used for crane booms, radio towers and the like. Trusses are lightweight and relatively strong. Over the years many unique truss designs have been developed and are often named after the original designer.
>
> A frame is a multi-part, rigid, stationary structure primarily designed to support some type of load. A frame contains at least one multi-force member, which a truss never has. This means that, unlike trusses, frame members must support bending moments as well as shear and normal forces. Many common items can be considered frames. Some examples: building structures, bike frames, ladders, scaffolding, and more.
>
> A machine is very similar to a frame, except that it includes some moving parts. The purpose of a machine is usually to provide a mechanical advantage and multiply forces. Pliers, scissors jacks, automobile suspensions, and construction equipment are all examples of machines.
>
> ![[c84-001.webp|509]]
>
> *Figure 6.1.1 Scissors and bridges are examples of engineering structures. Scissors are machines with three interconnected parts. The bridge is a truss.*
>
> **Solving** a structure means determining all forces acting on all of its parts. The solution typically begins by determining the global equilibrium of the entire structure, then breaking it into parts and analyzing each separate part. The specific process will depend on the type of structure, but will always follow the principles covered in the previous chapters.
>
> **Two-force Members.** Many structures contain at least one two-force member, and trusses consist of two-force members exclusively. Recall from Subsection 3.3.3 that a two-force body is an object subjected to exactly two forces. Two-force members are not required to be slender or straight but can be recognized because they connect to other bodies or supports at exactly two points, and have no other loading unless it is also applied at those points.
>
> Identifying two-force members is helpful when solving structures because they automatically establish the line of action of the two forces. For a two-force body to be in equilibrium, the forces acting on it must be equal in magnitude, opposite in direction, and act along a line passing through the points where the two forces are applied. Since these points are known, the direction of the line of action is readily found.
>
> The common way to express the force of a two-force member is with a magnitude and a sense, where the sense is either tension or compression. If the two forces tend to stretch the object we say it is in tension; if they act the other way and squash the object, it is in compression. The usual approach is to assume that a two-force member is in tension, then draw the free-body diagram and write the equilibrium equations accordingly. If the analysis shows that the forces are negative then they actually act with the opposite sense, i.e. compression.
>
> ![[c84-002.webp|508]]
>
> *Figure 6.1.2 Two-force members in tension and compression.*

## 6.2 Interactions between members

> [!sec]- Read 6.2
> When analyzing structures we are dealing with multi-body systems and need to recall Newton’s 3rd Law, “For every action, there is an equal and opposite reaction.”
>
> This law applies to multi-body systems wherever one body connects to another. At any interaction point, forces are transferred from one body to the interacting body as equal and opposite action-reaction pairs. These forces cancel out and are invisible when the structure is intact. Only when we cut through a member or joint in the isolation step of creating a free-body diagram, do we expose the interaction forces. When drawing free-body diagrams of the components of structures, it is critically important to represent these action-reaction pairs consistently. You may assume either direction for one, but the other must be equal and opposite.
>
> For example, look at the members and joints in the truss below. Diagram (a) shows the truss members held together by pins at A, B, and C. The forces holding the parts together cancel and are not shown. In the ‘exploded’ view (b), the parts have been separated and the action-reaction pairs are exposed. Member AB is in tension, and the forces acting on it, also called AB, oppose each other and tend to stretch the member. These stretching forces are accompanied by equal and opposite forces, also called AB acting on pins A and B. Tensile forces BC and compressive forces CA behave similarly.
>
> ![[c84-003.webp|508]]
>
> *Figure 6.2.1 External load and global reactions in red. Internal action-reaction pairs in blue.*
>
> ![[c84-004.webp|508]]
>
> truss, each joint, and each portion of the truss is also in equilibrium. This continues all the way down to the atoms of the structure. This universal equilibrium across spatial scales allows us to break multi-body systems into smaller solvable parts.
>
> *Figure 6.2.3 Possible free-body diagrams*
>
> #### 6.2.1 Load Paths
>
> Load paths can help you think about structural systems. Load paths show how applied forces like the floor load in the image below pass through the interconnected members of the structure until they end up at the fixed support reactions. All structural systems, whether non-moving frames or moving machines have some sort of load path. When analyzing all structures, you computationally move from known values through the interconnected bodies of the system, following the load path, solving for unknowns as you go.
>
> ![[c84-005.webp|508]]
>
> *Figure 6.2.4 Load paths*

## 6.3 Trusses

> [!sec]- Read 6.3
> ![[c84-006.webp|508]]
>
> #### 6.3.1 Introduction
>
> A truss is a rigid engineering structure made up of long, slender members connected at their ends. Trusses are commonly used to span large distances with a strong, lightweight structure. Some familiar applications of trusses are bridges, roof structures, and pylons. Planar trusses are two-dimensional trusses built out of triangular subunits, while space trusses are three-dimensional, and the basic unit is a tetrahedron.
>
> In this section, we will analyze a simplified approximation of a planar truss, called a simple truss and determine the forces the members individually support when the truss supports a load. Two different approaches will be presented: the method of sections, and the method of joints.
>
> #### 6.3.2 Simple Trusses
>
> Truss members are connected to each other rigidly, by welding or joining the ends with a gusset plate. This makes the connecting joints rigid but also makes the truss diﬀicult to analyze. To reduce the mathematical complexity in this text we will only consider simple trusses, which are a simplification appropriate for preliminary analysis.
>
> ![[c84-007.webp|508]]
>
> *Figure 6.3.1 Truss with riveted gusset plates.*
>
> Simple trusses are made of all two-force members and all joints are modeled as frictionless pins. All applied and reaction forces are applied only to these joints. Simple trusses, by their nature, are statically determinate, having a suﬀicient number of equations to solve for all unknown values. While the members of reallife trusses stretch and compress under load, we will continue to assume that all bodies we encounter are rigid.
>
> Simple trusses are made of triangles, which makes them rigid when removed from supports. Simple trusses are determinate, having a balance of equations and unknowns, following the equation:
>
> = (number of reaction forces) + (number of members) | {z } system unknowns
>
> ![[c84-008.webp|141]]
>
> Commonly, rigid trusses have only three reaction forces, resulting in the equation:
>
> 2 × (number of joints) = 3 + (number of members)
>
> Unstable trusses lack the structural members to maintain their rigidity when removed from their supports. They can also be recognized using the equation above having more system equations on the left side of the equation above than system unknowns on the right.
>
> Truss systems with redundant members have fewer system equations on the left side of the equation above than the system unknowns on the right. While they are indeterminate in statics, in later courses you will learn to solve these trusses too, by taking into account the deformations of the truss members.
>
> ![[c84-009.webp|508]]
>
> Simple trusses have no structural redundancy, which makes them easy to solve using the techniques of this chapter, however, this simplicity also has a dark side.
>
> These trusses are sometimes called fracture-critical trusses because the failure of a single component can lead to catastrophic failure of the entire structure. With no redundancy, there is no alternative load path for the forces that normally would be supported by that member. You can visualize the fracture-critical nature of simple trusses by thinking about a triangle with pinned corners. If one side of a triangle fails, the other two sides lose their support and will collapse. In a full truss made of only triangles, the collapse of one triangle starts a chain reaction which causes others to collapse as well. While fracture-critical bridges are being replaced by more robust designs, there are still thousands in service across the United States. To read more about two specific fracture critical collapses search the internet for the Silver Bridge collapse, or the I-5 Skagit River Bridge collapse.
>
> #### 6.3.3 Solving Trusses
>
> “Solving” a truss means identifying and determining the unknown forces carried by the members of the truss when supporting the assumed load. Because trusses contain only two-force members, these internal forces are all purely axial. Internal forces in frames and machines will additionally include transverse forces and bending moments, as you will see in Chapter 8.
>
> Determining the internal forces is only the first step of a thorough analysis of a truss structure. Later steps would include refining the initial analysis by considering other load conditions, accounting for the weight of the members, relaxing the requirement that the members be connected with frictionless pins, and ultimately determining the stresses in the structural members and the dimensions required to prevent failure.
>
> Two strategies to solve trusses will be covered in the following sections: the Method of Joints and the Method of Sections. Either method may be used, but the Method of Joints is usually easier when finding the forces in all the members, while the Method of Sections is a more eﬀicient way to solve for specific members without solving the entire truss. It’s also possible to mix and match methods.
>
> The initial steps to solve a truss are the same for both methods. First, ensure that the structure can be modeled as a simple truss, then draw and label a sketch of the entire truss. Each joint should be labeled with a letter, and the members will be identified by their endpoints, so member AB is the member between joints A and B. This will help you keep everything organized and consistent in later analysis. Then, treat the entire truss as a rigid body and solve for the external reactions using the methods of Chapter 5. If the truss is cantilevered and unsupported at one end you may not actually need the reaction forces and may skip this step. The reaction forces can be used later to check your work.
>
> ![[c84-010.webp|509]]
>
> *Figure 6.3.3 Truss Labels.*
>
> *Figure 6.3.4 Free body diagram.*
>
> #### 6.3.4 Zero-Force Members
>
> Sometimes a truss will contain one or more zero-force members. As the name implies, zero-force members carry no force and thus support no load. Zero-force members will be found when you apply equilibrium equations to the joints, but you can save some work if you can spot and eliminate them before you begin. Fortunately, zero-force members can easily be identified by inspection with two rules.
>
> - Rule 1: If two non-collinear members meet at an unloaded joint, then both are zero-force members.
>
> - Rule 2: If three forces (interaction, reaction, or applied forces) meet at a joint and two are collinear, then the third is a zero-force member.
>
> Consider the truss to the left. Assume that the dimensions, angles and the magnitude of force C are given. At joint B, there are two vertical collinear members as well as a third member which is horizontal, so Rule 2 should apply.
>
> ![[c84-011.webp|536]]
>
> Cutting the members at the dotted boundary line exposes internal forces BC, BD and BA. These forces act along the axis of the corresponding members by the nature of two-force members, and for convenience have been assumed in tension although that may turn out to be incorrect.
>
> Vertically, forces BC and BA must be equal, and horizontally, force BD must be zero to satisfy ΣFx = 0. We learn that member BD is a zero-force member.
>
> While it is probably easiest to think about Rule 2 when the third member is perpendicular to the collinear pair, it doesn’t have to be. Any perpendicular component must be zero which implies that the corresponding member is zeroforce.
>
> Finding zero-force members is an iterative process. If you determine that a member is zero-force, eliminate it and you may find others. Continuing the analysis at joint D draw its free-body diagram. Keep in mind that if one end of a member is zero-force the whole member is zero-force. Since member BD is zero-force, horizontal force BD acting on joint D is zero and need not be included on the freebody diagram, and the remaining three forces match the conditions to apply Rule 2.
>
> ![[c84-012.webp|508]]
>
> Analyzing the joint as before, but with a coordinate system aligned with the collinear pair,
>
> ![[c84-013.webp|80]]
>
> This equation will be satisfied if DA = 0 or if sin θ = 0 but the second condition is only true when θ = 0◦or θ = 180◦, which is not the case here. Therefore, force DA must be zero, and we can conclude that member DA is a zero-force member as well.
>
> Finally consider joint C and draw its free-body diagram. Does either Rule apply to this joint? No. You will need to solve two equilibrium equations with this free-body diagram to find the magnitudes of forces CD and CB.
>
> ![[c84-014.webp|508]]
>
> On the other hand, if the horizontal load C was not present or if either BC or DC was zero-force, then Rule 1 would apply and the remaining members would also be zero-force.
>
> The final truss after eliminating the zero-force members is shown to the left. Forces BC = BA and DC = DE and the members may be replaced with longer members AC and CE.
>
> The original truss has been reduced to a simpler triangular structure with only three internal forces to be found. Once you learn to spot zero force members, this simplification can be made without drawing any diagrams or performing any calculations.
>
> ![[c84-015.webp|508]]
>
> You may be wondering what is the point of including a member in a truss if it supports no load. In our simplified example problems, they are unnecessary, but in the real world, zero-force members are important for several reasons:
>
> - We have assumed that all members have negligible weight or if not, applied half the weight to each pin. The actual weight of real members invalidates the two-force body assumption and leads to errors. Consider a vertical member -- the internal forces must at least support the member’s weight.
>
> - Truss members are not actually rigid, and long slender members under compression will buckle and collapse. The so-called zero-force member will be engaged to prevent this buckling. In the previous example, members CD and DE are under compression and form an unstable equilibrium and would definitely buckle at pin D if they were not replaced with a single member CE with suﬀicient rigidity.
>
> - Trusses are often used over a wide array of loading conditions. While a member may be zero-force for one loading condition, it will likely be engaged under a different condition — think about how the load on a bridge shifts as a heavy truck drives across.
>
> So finding a zero-force member in a determinate truss does not mean you can discard the member. Zero-force members can be thought of as removed from the analysis, but only for the loading you are currently analyzing. After removing zero-force members, you are left with the simplest truss which connects the reaction and applied forces with triangles. If you misinterpret the rules you may over-eliminate members and be left with missing legs of triangles or ‘floating’ forces that have no load path to the foundation.
>
> ![[c84-016.webp|508]]
>
> - After removing zero-force members EI and DE, three forces remain at E, with two being collinear (internal force in EF and external load FE), making EC a zero-force member.
>
> The remaining truss is shown. Note that once EI and BF are eliminated, you can effectively eliminate the joints B and I as the member forces in the collinear members will be equal. Also notice that the truss is still formed of triangles which fully support all of the applied forces.
>
> Try to find all the zero-force members in the truss in the interactive diagram below, once you believe you have found all of them, check out the step-by-step solution in the interactive.
>
> ![[c84-017.webp|522]]
>
> *Figure 6.3.7 Identify zero-force members.*

## 6.4 Method of Joints

> [!sec]- Read 6.4
> ![[c84-018.webp|508]]
>
> The method of joints is a process used to solve for the unknown forces acting on members of a truss. The method centers on the joints or connection points between the members, and it is most useful when you need to solve for all the unknown forces in a truss structure.
>
> The joints are treated as particles subjected to force by the connected members and any applied loads. As the joints are in equilibrium and the forces are concurrent, ΣF = 0 can be applied, but the ΣM = 0 equation provides no information.
>
> For planar trusses, each joint yields two scalar equations, ΣFx = 0 and ΣFy = 0, and so two unknowns can be found. Therefore, a joint can be solved when there are one or two unknown forces and at least one known force acting on it.
>
> Forces are transferred from joint to joint by the connecting members, so when unknown forces on a joint are found, the corresponding forces on adjacent joints are also found.
>
> #### 6.4.1 Procedure
>
> The procedure is a straightforward application of rigid body and particle equilibrium
>
> 1. Determine if the structure is a truss and if it is determinate. See Subsection 6.3.2
>
> 2. Identify and remove all zero-force members. This is not required but will eliminate unnecessary computations. See Subsection 6.3.4.
>
> 3. Determine if you need to find the external reactions. If you can identify a solvable joint immediately, then you do not need to find the external reactions.
>
> A solvable joint includes one or more known forces and no more than two unknown forces. If there are no joints that satisfy this condition then you will need to find the external reactions before proceeding, using a free-body diagram of the entire truss.
>
> 4. Identify a solvable joint and solve it using the methods of Chapter 3. When drawing free-body diagrams of joints you should
>
> - Represent the joint as a dot.
>
> - Draw all known forces in their known directions with arrowheads indicating their sense. Known forces are the given loads and forces determined from previously solved joints.
>
> - Assume the sense of unknown forces. A common practice is to assume that all unknown forces are in tension, i.e. pulling away from the freebody diagram of the pin, and label them based on the member they represent.
>
> Finally, write out and solve the force equilibrium equations for the joint. If you assumed that all forces were tensile earlier, negative answers indicate compression.
>
> 5. Once the unknown forces acting on a joint are determined, carry these values to the adjacent joints and repeat step four until all the joints have been solved. Take care when transferring forces to adjoining joints to maintain their sense — either tension or compression.
>
> 6. If you solved for the reactions in step two, you will have more equations available than unknown forces when you reach the last joint. The extra equations can be used to check your work.
>
> Rather than solving the joints sequentially, you could write out the equations for all the joints first and solve them simultaneously using a matrix solution, but only if you have a computer available as large matrices are not typically solvable with a calculator.
>
> The interactive below shows a triangular truss supported by a pin at A and a roller at B, and loaded at joint C. You can see how the reactions and internal forces adjust as you vary the load at C. You can solve it by starting at joint C and solving for BC and CD, then moving to joint B and solving for AB Joint A can be used to check your work.
>
> ![[c84-019.webp|508]]
>
> *Figure 6.4.1 Internal and external forces of a simple truss.*

## 6.5 Method of Sections

> [!sec]- Read 6.5
> ![[c84-020.webp|508]]
>
> The method of sections is used to solve for the unknown forces within specific members of a truss without solving for them all. The method involves dividing the truss into sections by cutting through the selected members and analyzing the section as a rigid body. The advantage of the Method of Sections is that the only internal member forces exposed are those which you have cut through, the remaining internal forces are not exposed and thus ignored.
>
> #### 6.5.1 Procedure
>
> The procedure to solve for unknown forces using the method of sections is
>
> 1. Determine if a truss can be modeled as a simple truss.
>
> 2. Identify and eliminate all zero-force members. Removing zero-force members is not required but may eliminate unnecessary computations.
>
> 3. Solve for the external reactions, if necessary. Reactions will be necessary if the reaction forces act on the section of the truss you choose to solve below.
>
> 4. Use your imaginary chain saw to cut the truss into two pieces by cutting through some or all of the members you are interested in. The cut does not need to be a straight line.
>
> Every cut member exposes an unknown internal force, so if you cut three members you’ll expose three unknowns. Exposing more than three members is not advised because you create more unknowns than available equilibrium equations.
>
> 5. Select the easier of the two halves of the truss and draw its free-body diagram.
>
> - Include all applied and reaction forces acting on the section, and show known forces acting in their known directions.
>
> - Draw unknown forces in assumed directions and label them. A common practice is to assume that all unknown forces are in tension and label them based on the endpoints of the member they represent.
>
> 6. Write out and solve the equilibrium equations for your chosen section. If you assumed that unknown forces were tensile, negative answers indicate compression.
>
> 7. If you have not found all the required forces with one section cut, repeat the process using another imaginary cut or proceed with the method of joints if it is more convenient.
>
> The interactive below demonstrates the method of sections. The internal forces in the truss members are exposed by cutting through the truss at three locations. The known loads are shown in red, and the unknown reactions Fx, Ax and Ay, and unknown member forces are shown in blue. All members are assumed to be in tension. In this situation, it is not necessary to find the reactions if the section to the right of the cut is selected.
>
> ![[c84-021.webp|508]]
>
> *Figure 6.5.1 Method of sections demonstration.*

## 6.6 Frames and Machines

> [!sec]- Read 6.6
> ![[c84-022.webp|508]]
>
> - How do we apply equilibrium equations to each member of the structure, and ensure that the sense of a force appearing on multiple free-body diagrams is consistent?
>
> Frame and machines are engineering structures that contain at least one multi-force member. As their name implies, multi-force members have more than two concentrated loads, distributed loads, and/or couples applied to them and therefore are not two-force members. Note that all bodies we investigated in Chapter 5 were all multi-force bodies.
>
> **Frames** are rigid, stationary structures designed to support loads and must include at least one multi-force member.
>
> **Machines** are non-rigid structures where the parts can move relative to one another. Generally, they have an input and an output force and are designed to produce a mechanical advantage. Note that all machines in this text are in static equilibrium by their interacting and applied forces.
>
> Though there is a design difference between frames and machines they are grouped together because they can both be analyzed using the same process, which is the subject of this section.
>
> ![[c84-023.webp|230]]
>
> ![[c84-024.webp|230]]
>
> *Figure 6.6.1 Frames are rigid objects containing multi-force members.*
>
> *Figure 6.6.2 Machines contain multi-force members that can move relative to one another.*
>
> #### 6.6.1 Analyzing Frames and Machines
>
> Analyzing a frame or machine means determining all applied, reaction, and internal forces and couples acting on the structure and all of its parts.
>
> Multi-part structures are analyzed by mentally taking them apart and analyzing the entire structure and each part separately. Each component is analyzed as a separate rigid body using the techniques we have already seen.
>
> Although we can separate the structure into parts, the parts are not independent since, by Newton’s Third Law, every interaction is half of a complementary pair. For every force or moment of body A on B there is an equal-and-opposite force or moment of body B on body A and the free-body diagrams must reflect this. Incorrect representation of these interacting pairs on free-body diagrams is a common source of student errors.
>
> Once the frame or machine is disassembled and free-body diagrams have been drawn, the structure is analyzed by applying equations of equilibrium to free-body diagrams, exactly as you have done before —there’s nothing new here.
>
> The diﬀiculty arises first in selecting objects and drawing correct free-body diagrams and second, in identifying an eﬀicient solution strategy since you usually won’t be able to completely solve a diagram without first finding the value of an unknown force from another diagram.
>
> In Chapter 5 we saw that each two-dimensional free-body diagram results in up to three linearly independent equations. By disassembling the structure we create new free-body diagrams that can be used to determine more unknown values. Here are a few more details on the number of equations that come from each type of two-dimensional free-body diagram:
>
> - Two-force members.
>
> One equation. Two-force members can be recognized as either a cable or a weightless link with all forces coming from two frictionless pins. The force at one pin is equal and opposite to the force on the other placing the body in tension or compression.
>
> - Objects with concurrent forces and no couple-moments.
>
> Two equations. These are the problems you solved in Chapter 3. There are two equations available ΣFx = 0 and ΣFy = 0.
>
> - Multi-force rigid body with non-concurrent forces and/or couples.
>
> Three equations. These are the most general body types. Use ΣFx = 0, ΣFy = 0, andΣM = 0 to solve for three unknowns.
>
> The process used to analyze frames and machines is outlined below
>
> 1. Determine if the entire structure is independently rigid. An independently rigid structure will hold it shape even when separated from its supports. Look for triangles formed among the members, as triangles are inherently rigid. If it is not independently rigid, the structure will collapse when the supports are removed.
>
> If the structure is not independently rigid, skip to the next step. Otherwise, model it as a single rigid body and determine the external reaction forces.
>
> 2. Draw a free-body diagram for each of the members in the structure. You must represent all forces acting on each member, including:
>
> - Applied forces and couples and the weights of the components if nonnegligible.
>
> - Interaction forces due to two-force members. There will be a force of unknown magnitude but the known direction at points connected to two-force members. The forces will act along the line between the two connection points.
>
> - All reaction forces and moments at the connection points between members. Forces with an unknown magnitude and direction are usually represented by unknown x and y components, but can also be represented as a force of unknown magnitude acting in an unknown direction.
>
> All interaction forces and moments between connected bodies must be shown as equal-and-opposite action-reaction pairs.
>
> ![[c84-025.webp|189]]
>
> ![[c84-026.webp|250]]
>
> *Figure 6.6.4 Free body diagrams of the individual components. External forces are in red, and exposed actionreaction pairs are in blue.*
>
> *Figure 6.6.3 Free-body diagram of a rigid frame with pin at A, roller at E, and load at F.*
>
> 3. Write out the equilibrium equations for each free-body diagram.
>
> 4. Solve the equilibrium equations for the unknowns. You can do this algebraically, solving for one variable at a time, or you can use matrix equations to solve for everything at once. Negative magnitudes indicate that the assumed direction of that term was incorrect, and the actual force/moment is opposite the assumed direction.
>
> In the following example, we’ll discuss how to select objects, distinguish external and internal loads, draw consistent and correct free-body diagrams, and identify a good solution strategy.
>
> Free-body diagram of structures
>
> Drawing free-body diagrams of complex frames and machines can be tricky. In this section, we will walk through the process of selecting appropriate objects and drawing consistent and correct free-body diagrams to solve a typical machine problem.
>
> The toggle clamp shown in Figure 6.6.5 is used to quickly secure wooden furniture parts to the bedplate of a CNC router in order to cut mortise and tenon joints. The component parts are shown and named in Figure 6.6.6.
>
> ![[c84-027.webp|153]]
>
> ![[c84-028.webp|192]]
>
> *Figure 6.6.6 Component parts.*
>
> *Figure 6.6.5 Original diagram*
>
> This original diagram is not a free-body diagram because all the forces necessary to hold the objects in equilibrium are not indicated. The only force shown is F, which is supplied by some external agent, presumably the machine operator. We must assume that the wall and floor are still attached to the world and held
>
> To perform an equilibrium analysis, we need to develop one or more free-body diagrams and apply the equations of equilibrium to them. Free-body diagrams can be drawn for the entire structure, each individual part, and any combination of connected parts. Not all these diagrams will be needed, and part of the challenge of solving these problems is selecting and drawing only the diagrams you need. In any event, a clear decision must always be made about what is part of the free body and what is not.
>
> When we separate one body from another loads will appear on both bodies which act to constrain them as they were constrained before the separation.
>
> These forces and moments must be represented on the free-body diagrams consistently as halves of equal-and-opposite action-reaction pairs.
>
> For this discussion, we will progressively exclude parts from the original structure and draw the free-body diagram of what remains. In so doing we will clarify the difference between internal and external forces, recognize and take advantage of two-force bodies, and provide some tips for drawing correct free-body diagrams. In an actual situation, you will not need to draw all these diagrams, instead, you should think through the situation and draw only the diagrams you will need for a solution.
>
> It is helpful to consider which loads are known and which are unknown as you prepare free-body diagrams. In planar problems, a free-body diagram with three or fewer unknowns may be solved immediately. When there are more than three unknowns, you must incorporate information from other diagrams to complete the solution.
>
> **Exclude the floor.** To begin, we can remove the floor from the system. Everything except the floor is now included as our body; only the floor is excluded. The floor was in contact with the wooden block and connected to the wall.
>
> Since we don’t know how the wall and the floor are connected we will assume a rigid, fixed connection. We also have to model how the wall is attached to the rest of the world. The fixed support from wall-to-world and wall-to-floor can be combined to be a single set of three loads which we represent as horizontal and vertical forces Vx and Vy, and a concentrated moment Mv.
>
> ![[c84-029.webp|508]]
>
> *Figure 6.6.7 Free-body Diagram 1*
>
> The effect of the floor on the block is represented by a single vertical force G which holds the block the same way the floor was previously supporting it; the loads you add must constrain your object the same way they were constrained in the real world. This representation is a simplification of the actual situation since the force of the floor is distributed over the bottom surface of the block; however, this simplification is justified in much the same way as we represent the weight of an object as a single force acting at its center of gravity.
>
> ![[c84-030.webp|508]]
>
> **Exclude the wall.** If you next remove the wall, forces G and F remain from before, but we now expose four loads from where the wall was connected to what is now our body; a normal force N at the roller and three loads from the fixed support between the bearing block and the wall Wx, Wy, and M.
>
> ![[c84-031.webp|508]]
>
> *Figure 6.6.8 Free-body diagram 2*
>
> Note that the reactions between the wall and the floor are no longer included in the free-body diagram because they are both on the same side of the includedexcluded table. Only loads that cross from included to excluded produce a load on the free-body diagram.
>
> ![[c84-032.webp|508]]
>
> **Exclude the bearing at** A. We are not interested in the loads between the bearing block and the wall Wx, Wy, and M and further, the free-body diagram still includes too many unknowns to solve.
>
> After removing the bearing we reduce the unknowns at A to two because the bearing block and the lever are connected with a pin while the bearing block and wall were connected with a fixed support. The loads Wx, Wy, and M and Vx, Vy, and Mv are not included on this free-body diagram because they don’t act on this object.
>
> ![[c84-033.webp|508]]
>
> *Figure 6.6.9 Free-body diagram 3*
>
> The load from the short link at B does not appear on this free-body diagram because it is internal. Internal loads connect two parts of the body together. They should not be included in the free-body diagram because they always occur in equal and opposite pairs which cancel each other out.
>
> ![[c84-034.webp|508]]
>
> ![[c84-035.webp|448]]
>
> Note that Q̸ = G. These forces are given differen since they may have different magnitudes. If the weigh block is small1 in comparison to the other forces actin object it may be neglected, in which case Q = G and th be given the same name.
>
> *Figure 6.6.10 Free-body diagram 4 (block)*
>
> Examine the wooden block.
>
> ![[c84-036.webp|508]]
>
> **Exclude the wooden block.** We can further simplify the diagram by removing the wooden block, leaving only the roller, short link and lever.
>
> ![[c84-037.webp|508]]
>
> *Figure 6.6.11 Free-body diagram 5 (lever and link)*
>
> **Examine the short link** BD. The short link BD is a two-force body and as discussed in Subsection 3.3.3 can only be in equilibrium if the forces at B and D are equal-and-opposite and act along a line passing through these two points. This means that the 24:7 slope of the link determines the direction of force BD.
>
> ![[c84-038.webp|508]]
>
> When drawing free-body diagrams, forces with known directions should be drawn pointing in that direction rather than breaking them into components, otherwise, you may lose track of the fact that the x and y components are not independent but are actually related by the direction of the force.
>
> *Figure 6.6.12 Free-body diagram 6 (short link)*
>
> Here we have assumed that the forces acting on the link are compressive. If the equilibrium equations produce a positive value for BD our assumption is proved correct, while a negative result indicates that we were wrong and the link is actually in tension.
>
> ![[c84-039.webp|508]]
>
> Note that the force BD acting on the roller is shown poin down and to the left. This is equal and opposite to the f acting on the link at D, which points up and to the right. T two must act in opposite directions because they are an ac reaction pair.
>
> ![[c84-040.webp|473]]
>
> *Figure 6.6.13 Free-body diagram 7 (roller)*
>
> **Examine the roller at** D.
>
> The roller is a three-force body, so the lines of action of N, Q, and BD are coincident and it may be treated as a particle. Equilibrium analysis shows that N and Q must oppose the horizontal and vertical components of force BD.
>
> The clamping force Q produced by the toggle clamp appears on this free-body diagram so it will be important later for the solution.
>
> ![[c84-041.webp|508]]
>
> **Exclude the roller.** We can further simplify the free-body diagram by removing the roller. The roller and short link are connected with a pin but, for equilibrium, the forces acting on a short link (or any two-force body) must share the same line of action — the line connecting its endpoints; otherwise, components perpendicular to this line would produce an unbalanced moment about the other endpoint.
>
> ![[c84-042.webp|508]]
>
> *Figure 6.6.14 Free-body diagram 8*
>
> **Exclude the short link.** The previous free-body diagram has three unknowns and can be solved but the free-body diagram of the lever by itself is also correct, and this is the free-body diagram that most people begin with.
>
> ![[c84-043.webp|508]]
>
> *Figure 6.6.15 Free-body diagram 9 (lever)*
>
> The load BD acting on the lever in this diagram has the same magnitude, direction, and line of action as the load acting on the short link at D, so this can be thought of as sliding a force along its line of action — an equivalent transformation.
>
> The following loads are not shown here because they act between two objects that are not part of the body:
>
> - the loads between the bearing block and the wall Wx, Wy, and M,
>
> - the loads between the floor and the wall Vx, Vy, and Mv,
>
> - the load between the block and the floor G, and
>
> - the load between the roller and the wall N.
>
> All of the free-body diagrams we have drawn are correct, though not all are necessary. Generally, we only draw the free-body diagrams needed for the solution. These diagrams form a chain that connects the known input forces to the desired output forces. When solving frames and machines, think carefully about what you know and what you need to solve for: that determines which freebody diagrams you will need. Taking a few moments to consider what unknowns you’d have at each step can help you optimize your problem-solving effort.
>
> You should recognize that it is possible to draw incorrect free-body diagrams which produce correct results. Consider the diagram below.
>
> ![[c84-044.webp|508]]
>
> *Figure 6.6.16 Free-body diagram 10 (Subtly incorrect)*
>
> Forces N and Q do not actually act on the short link at D. Force N acts between the roller and the wall and clearly this diagram doesn’t include the roller. Similarly Q acts between the block and the roller. These forces don’t belong on the free-body diagram even though they are equal to the x and y components of force BD. Only forces that cross the imaginary boundary between the object and the rest of the world belong on the free-body diagram.
>
> Students are inclined to argue that this free-body diagram is statically equivalent to Figure 6.6.11 and it produces the correct answer so it must be OK. It isn’t correct because it reflects a misunderstanding about what you are modeling and what you aren’t. Other engineers using your FBDs need to know what you are modeling. The FBD is the key to your analysis of the real world.
>
> ![[c84-045.webp|508]]
>
> Knowing that angle θ = 60°, find the vertical clamping force acting on the piece at D and the magnitude of the force exerted on member ABC at pin B in terms of force F applied to the clamp arm at C.
>
> ![[c84-046.webp|508]]
>
> **Solution** . For this problem, we need two free-body diagrams. The first links the input force F to the link force BD, and the second links BD to the clamping force Q.
>
> *Figure 6.6.18*
>
> the physical situation. The forces acting on the link, lever and roller are all directed along a line of action defined by a 7-24-25 triangle. Similar triangles give
>
> ![[c84-047.webp|508]]
>
> The positive sign on the answer reveals that our assumption that member BD was in compression was correct. Applying P Fy = 0 to the free-body diagram of the roller will give Q in terms of F.
>
> ![[c84-048.webp|508]]
>
> because all members of a simple truss are two-force bodies. Cutting a truss member exposes an internal force that has an unknown scalar magnitude, but a known line of action. The force acts along the axis of the member and causes no bending if the member is straight. Cutting a truss member exposes one unknown. Frames and machines are made of multi-force members and cutting these, in general, exposes:
>
> Cutting a two-dimensional multi-force member exposes three unknowns, and six are exposed for a three-dimensional body. The number of unknowns quickly exceeds the available equations rendering the problem impossible to solve. Bottom line: use the method of sections and joints only for trusses made of two-force straight members; for all other multi-force rigid body systems draw and analyze free-body diagrams of the components.

## 6.7 Summary

> [!sec]- Read 6.7
> The various equilibrium topics we have covered and the associated problemsolving techniques are summarized below.
>
> You should be able to recognize these situations, draw the associated freebody diagrams and solve for the unknowns of each case.
>
> **Particle Equilibrium.** An object may be treated as a particle when the forces acting on it are coincident, that is, all of their lines of action intersect at a common point. In this case, they produce no moment to rotate the object, and ΣM = 0 is not helpful. The applicable equation is which produces two scalar equations in two dimensions and three scalar equations in three dimensions.
>
> **Rigid Body Equilibrium.** A rigid body can rotate and translate so both force and moment equilibrium must be considered.
>
> ![[c84-049.webp|51]]
>
> In two dimensions, these equations produce two scalar force equations and one scalar moment equation. Up to three unknowns can be determined.
>
> In three dimension, they produce three scalar force equations and three scalar moment equations. Up to six unknowns can be determined.
>
> **Trusses.** A truss is a structure that consists entirely of two-force members and only carries forces at the joints connecting members. Two-force members and loading at joints allow free-body diagrams of the joints to expose the axial loads in members.
>
> In addition to the equations provided by treating the entire truss as a rigid body, each joint provides two additional equations for two-dimensional trusses, and three for non-planar trusses.
>
> **Frames and Machines.** Frames and machines are structures that contain multiple rigid body systems. Frames don’t move and are designed to support loads. Machines are generally designed to multiply forces and usually have moving parts. Both frames and machines can be solved using the same methods.
>
> All interactions between bodies are equal and opposite action-reaction pairs. When solving frames and machines
>
> - Two-force members provide one useful equilibrium equation and can determine one unknown.
>
> - In two dimensions, rigid bodies result in two scalar force equations and one scalar moment equation. Up to three unknowns can be determined.
>
> - In three dimensions, rigid bodies produce three scalar force equations and scalar three moment equations. Up to six unknowns can be determined.

## 6.8 Exercises (Ch. 6)

> [!sec]- Read 6.8
> ![[c84-050.webp|239]]
>
> ![[c84-051.webp|107]]

> [!pagefoot]
> [[84 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
