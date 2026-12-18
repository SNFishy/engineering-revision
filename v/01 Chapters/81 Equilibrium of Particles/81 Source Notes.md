---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 81
page: "source"
field: "statics"
title: "81 Equilibrium of Particles"
pdf_pages: [82, 123]
tags: ["oc/ch81", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 81"]]})
```

> [!tabs]
> **Source** [[81 Simple Notes|Simple]] [[81 Trainers|Trainers]] [[81 Derivations|Derivs]] [[81 Flashcards|Flashcards]] [[81 Practice Questions|Questions]] [[81 Exam Paper|Paper]] [[81 Definitions|Defs]] [[81 Equations|Eqns]] [[80 Source Notes|◀ 80]] [[82 Source Notes|82 ▶]]

# 81 · Equilibrium of Particles

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 81, "strip": true})
```

> [!hero] Chapter 81 · Source Notes
> Verbatim text of D. Baker and W. Haynes, *Engineering Statics: Open and Interactive*. CC BY-NC-SA 4.0. Book pages 82–123 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 81, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 81})
```

> [!toc]- Contents · 6 sections
> [[#3.1 Equilibrium|3.1]] [[#3.2 Particles|3.2]] [[#3.3 1D Particle Equilibrium|3.3]] [[#3.4 2D Particle Equilibrium|3.4]] [[#3.5 3D Particle Equilibrium|3.5]] [[#3.6 Exercises (Ch. 3)|3.6]]

## 3.1 Equilibrium

> [!sec]- Read 3.1
> Engineering statics is the study of rigid bodies in equilibrium so it’s appropriate to begin by defining what we mean by rigid bodies and what we mean by equilibrium.
>
> A body is an object, possibly made up of many parts, which may be examined as a unit. In statics, we consider the forces acting on the object as a whole and also examine it in greater detail by studying each of its parts, which are bodies in their own right. The choice of the body is an engineering decision based on what we are interested in finding out. We might, for example, consider an entire high-rise building as a body for the purpose of designing the building’s foundation, and later consider each column and beam of the structure to ensure that they are strong enough to perform their individual roles.
>
> A rigid body is a body that doesn’t deform under load, that is to say, an object which doesn’t bend, stretch, or twist when forces are applied to it. It is an idealization or approximation because no objects in the real world behave this way; however, this simplification still produces valuable information. You will drop the rigid body assumption and study deformation, stress, and strain in a later course called Strength of Materials or Mechanics of Materials. In that course, you will perform analysis of non-rigid bodies, but each problem you do there will begin with the rigid body analysis you will learn to do here.
>
> A body in equilibrium is not accelerating. As you learned in physics, acceleration is velocity’s time rate of change and is a vector quantity. For linear motion,
>
> For an object in equilibrium a = 0 which implies that the body is either stationary or moving with a constant velocity
>
> ![[c81-001.webp|129]]
>
> The acceleration of an object is related to the net force acting on it by Newton’s Second Law
>
> So for the special case of static equilibrium Newton’s Law becomes
>
> ΣF = 0. (3.1.1)
>
> This simple equation is one of the two foundations of engineering statics. There are several ways to think about this equation. Reading it from left to right it says that if all the forces acting on a body sum to zero, then the body will be in equilibrium. If you read it from right to left it says that if a body is in equilibrium, then all the forces acting on the body must sum to zero. Both interpretations are equally valid but we will be using the second one more often. In a typical problem equilibrium of a body implies that the forces sum to zero, and we use that fact to find the unknown forces which make it so. Remember that we are talking about vector addition here, so the sums of the forces must be calculated using the rules of vector addition; you won’t get correct answers if you can’t add vectors!
>
> We’ll be using all of the different vector addition techniques introduced in Section 2.6, which may lead to some confusion. It doesn’t matter, mathematically, which technique you use but part of the challenge and reward of statics is learning to select the best tool for the job at hand; to select the simplest, easiest, fastest, or clearest way to get to the solution. You’ll do best in this course if you can use multiple approaches to solve the same problem.
>
> In Chapter 5 we will add another requirement for equilibrium, namely equilibrium equation (5.3.2) which says the forces which cause rotational motion and angular acceleration α also must sum to zero, but for the problems of this chapter the only condition we’ll need for equilibrium is ΣF = 0.

## 3.2 Particles

> [!sec]- Read 3.2
> We’ll begin our study of Equilibrium with the simplest possible object in the simplest possible situation — a particle in a one-dimensional coordinate system. Also, in this chapter and the next all forces will be represented as concentrated forces. In later sections, we will address more complicated situations, higher dimensions, and distributed forces, but beginning with very simple situations will help you to develop engineering sense and problem-solving skills which will be useful later.
>
> The defining characteristic of a particle is that all forces that act on it are coincident1 or concurrent2, not that it is small. Forces are coincident if they have the same line of action, and concurrent if they intersect at a point. The moon, earth and sun can all be treated as particles, but we probably won’t encounter them in statics since they’re not in equilibrium. Forces are coincident/concurrent if their lines of action all intersect at a single, common point. Two or more forces are also considered concurrent if they share the same line of action. One practical consequence of this is that particles are never subjected to forces that cause rotation. So a see-saw, for example, is not a particle because the weights of the children tend 3 to cause rotation.
>
> ![[c81-002.webp|371]]
>
> Another consequence of concurrent forces is that Equation (3.1.1) is the only equilibrium equation that applies. This vector equation can be used to solve for a maximum of one unknown per dimension. If you find yourself trying to solve a two-dimensional particle equilibrium problem and you are seeking more than two unknowns, it’s likely that you have missed something and need to re-read the question.
>
> Another simplification we will be making is to treat all forces as concentrated. Concentrated forces act at a single point, have a well-defined line of action, and can be represented with an arrow — in other words, they are vectors. Real forces don’t actually act at a single mathematical point but concentrating them is intuitive and will be justified in a later chapter 7.8. You’re already familiar with the concept if you have ever placed all the weight of an object at its center of gravity.

## 3.3 1D Particle Equilibrium

> [!sec]- Read 3.3
> #### 3.3.1 A simple case
>
> Consider the weight suspended by a rope shown in Figure 3.3.1 when the slider is all the way to the left. Diagrams of this type are called space diagrams; they show the objects as they exist in space.
>
> ![[c81-003.webp|508]]
>
> *Figure 3.3.1 A suspended weight*
>
> In mechanics we are interested in studying the forces acting on objects and in this course, the objects will be in equilibrium. The best way to do this is to draw a diagram that focuses on the forces acting on the object, not the mechanisms that hold it in place.
>
> ![[c81-004.webp|508]]
>
> **Free-body diagrams** are used in engineering for this purpose. They are called free-body diarams because objects are shown disconnected or freed from their supporting mechanisms and corresponding forces are shown instead. You can see the free-body diagram for this situation by moving the slider in the interactive to the middle position. This emphasizes that there are two forces acting on the object; the tension of the rope holding it up, and the weight of the object trying to pull it down. We treat the weight as a single force acting at the object’s center of gravity.
>
> The actual shape of the weight is not important to us, so it can simply be represented with a dot, as shown when the view control is in position three. The forces have been slid along their common line of action until they both act on the dot, which is an example of an equivalent transformation called the “Principle of Transmissibility.” The simplified free-body diagram shown when the slider is moved to the right is completely suﬀicient for this situation.
>
> Drawing free-body diagrams can be surprisingly tricky. The reason for this is that you must identify all the forces acting on the object and correctly represent them on the free-body diagram. If you fail to account for all the forces, include additional ones, or represent them incorrectly, your analysis will surely be wrong.
>
> So what kind of analysis can we do here? Admittedly not much. We can find the tension in the rope caused by a particular weight and use it to select an appropriately strong rope, or we can determine the maximum weight a particular rope can safely support.
>
> The actual analysis is so trivial that you’ve probably already done it in your head, nevertheless several ways to approach it will be shown next.
>
> In the vector approach we will use the equation of equilibrium.
>
> ![[c81-005.webp|508]]
>
> We conclude that force T is equal and opposite to W, that is, since the weight is acting down, the rope acts with the same magnitude but up. Tension is the magnitude of the rope’s force. Recall that the magnitude of a vector is always a positive scalar. We use normal (non-bold) typefaces or absolute value bars surrounding a vector to indicate its magnitude. For any force F,
>
> ![[c81-006.webp|508]]
>
> We can also formulate this example in terms of unit vectors. Recall that j is the unit vector that points up. It has a magnitude of one with no units associated. So in terms of unit vector j, T = Tj and W = −Wj.
>
> ![[c81-007.webp|508]]
>
> In the previous example, the unit vector j completely dropped out of the equation leaving only the coeﬀicients of j. This will be the case whenever you add vectors which all act along the same line of action.
>
> The coeﬀicients of i, j, and k are known as the scalar components. A scalar component times the associated unit vector is a force vector.
>
> When you use scalar components, the forces are represented by scalar values and the equilibrium equations are solved using normal algebraic addition rather than vector addition. This leads to a slight simplification of the solution as shown in the next example.
>
> ![[c81-008.webp|508]]
>
> ![[c81-009.webp|508]]
>
> #### 3.3.2 Scalar Components
>
> The scalar component of a vector is a signed number which indicates the vector’s magnitude and sense, and is usually identified by a symbol with a subscript which indicates the line of action of the vector.
>
> So for example, Fx = 10 N is a scalar component. We can tell it’s not a vector because it Fx is not bold. 10 N is the magnitude of the associated vector; the subscript x indicates that the force acts “in the x direction,” in other words it acts on a line of action which is parallel to the x axis; and the (implied) positive sign means that the vector points towards the positive end of the x axis — towards positive infinity. So a scalar component, while not a vector, contains all the information necessary to completely describe and draw the corresponding vector. Be careful not to confuse scalar components with vector magnitudes. A force with a magnitude of 10 N can point in any direction, but can never have a negative magnitude.
>
> Scalar components can be added together algebraically, but only if they act “in the same direction.” It makes no sense to add Fx to Fy. If that’s what you want to do, first you must convert the scalar components to vectors, then add them according to the rules of vector addition.
>
> ![[c81-010.webp|508]]
>
> **Solution** . Start by sketching the two forces. The subscripts indicate the line of action of the force, and the sign indicates the direction along the line of action. A negative Bx points towards the negative end of the x
>
> ![[c81-011.webp|508]]
>
> ![[c81-012.webp|508]]
>
> **Solution** . In this example the scalar components have different subscripts indicating that they act along different lines of action, and this must be accounted for when they are added together. Make a sketch of the two vectors and add them using the parallelogram rule. In this case, the parallelogram is a rectangle, so right-triangle trig is appropriate.
>
> ![[c81-013.webp|508]]
>
> #### 3.3.3 Two-force Bodies
>
> As you might expect from the name, a two-force body is a body with two forces acting on it, like the weight just discussed. As we just saw, in order for a two-force body to be in equilibrium the two forces must add to zero. There are only three possible ways that this can happen:
>
> The two forces must either
>
> - share the same line of action, have the same magnitude, and point away from each other, or
>
> - share the same line of action, have the same magnitude, and point towards each other, or
>
> - both forces have zero magnitude.
>
> When two forces have the same magnitude but act in diametrically opposite directions, we say that they are equal-and-opposite. When equal and opposite forces act on an object and they point towards each other we say that the object is in compression, when they point away from each other the object is in tension. Tension and compression describe the internal state of the object.
>
> ![[c81-014.webp|508]]
>
> *Figure 3.3.7 Examples of two-force bodies*
>
> Did you notice that last three examples in Figure 3.3.7 did not include the object’s weight? These are simplifictions that ignore the object’s weight to make them two-force bodies. If the object’s weight was included, it would be a threeforce body. This approximation is justifiable when the object’s weight is small in comparison with the tensile or compressive forces. In this case, we say that the weight is negligable, i.e. small enough to neglect. Also note that all these examples show single forces acting at each point. If several forces act at a point, they should be combined into a single resultant force acting there.
>
> Two force bodies appear frequently in multipart structures and machines which will be covered in Chapter 6. Some examples of two force bodies are struts and linkages, ropes, cables and guy wires, and springs.
>
> ![[c81-015.webp|508]]
>
> As we will see in Chapter 7, the center of gravity is the point where all the weight of an object can be considered to be concentrated. An object suspended by a cable or a frictionless pin is a two-force body. When hung freely it will naturally rotate until its center of gravity lies directly beneath the support point to ensure that the lifting force and the weight share the same line of action. This means that the center of gravity of an object can be found by suspending it from several different points, and noting intersection of lines drawn straight down from the hook (like a plumb bob). In practical terms, to safely lift a heavy object with a chain fall or crane, you must always ensure that the hook is directly above the center of gravity before hoisting the load. The load will be unstable if lifted from any other point.
>
> ![[c81-016.webp|508]]
>
> Marines and Airmen at Goodfellow Air Force Base are competing in a tug of war and have reached a stalemate. The Marines are pulling with a force of 1500 lb. How hard are the Airmen pulling? What is the tension in the rope?
>
> ![[c81-017.webp|508]]
>
> *Figure 3.3.10*
>
> Assume that the pull of each team can be represented by a single force. Let force M be supplied by the Marines and force A by the Airmen; call the tension in the rope T.
>
> ![[c81-018.webp|508]]
>
> It may seem equally obvious that if both teams are pulling with 1500 lb in opposite directions that the tension in the rope must be 3000 lb. This is wrong however.
>
> The tension in the rope T is an example of an internal force and in order to learn its magnitude we need a free-body diagram which includes force T. To expose the internal force we take an imaginary cut through the rope and draw (or imagine) a free-body diagram of either half of the rope.
>
> *Figure 3.3.11*
>
> ![[c81-019.webp|508]]
>
> The wire spool being lifted into the truck consists of 750 m of three strand medium voltage (5 kV) 1/0 AWG electrical power cable with a 195 amp capacity at 90°C, weighing 927 kg/km, on a 350 kg steel reel.
>
> **Solution** . The entire weight of the wire and the spool is supported by the hook and sling. Remember that weight is not mass and mass is not force. The total weight is found by multiplying the total mass by the gravitational constant g.
>
> ![[c81-020.webp|508]]
>
> ![[c81-021.webp|508]]
>
> How can we apply the principles of mechanics in the two previous examples if the rope and the sling are clearly not “rigid bodies?” Answer. They are not rigid, but they are inextensible and in tension. Under these conditions they don’t change shape, so we can treat them as rigid. If the force were to change direction and put either into compression, our assumptions and analysis would fail. That is why “tug of war” involves pulling and not pushing.
>
> #### 3.3.4 General Procedure
>
> The general procedure for solving one, two, or three-dimensional particle equilibrium problems is essentially the same. Start with the 5-step method for creating a free-body diagram and solve for your unknowns using your equilibrium equations.
>
> Draw a Free-Body Diagram
>
> 1. Select and isolate the particle. The “free-body” in free-body diagram means that a concurrent force particle or connection must be isolated from the supports physically holding it in place. This means creating a separate free-body diagram from your problem sketch.
>
> 2. Establish a coordinate system. This step is simple for one-dimensional problems: just label a positive direction for the forces.
>
> 3. Identify all loads. Include force vectors on your free-body diagram representing each applied load pushing or pulling the body, in addition to the body’s weight, if it is non-negligible. Every vector should have a descriptive variable name and a clear arrowhead indicating its direction.
>
> 4. Identify all reactions. Reactions represent the resistance of the physical supports you cut away by isolating the body in step 1. All particle supports are two-force members that result in tension or compression forces. Label each reaction with a descriptive variable name and a clear arrowhead.
>
> 5. Label the diagram. Verify that every force is labeled with either a value or a symbolic name if the value is unknown. Your final free-body diagram should be a stand-alone presentation and is the basis of your equilibrium equations.
>
> Create and Solve Equilibrium Equations
>
> 1. Write the equilibrium equation. Now represent your free-body diagram as an equilibrium equation. Your computation should start with the governing equation, like ΣF = 0.
>
> 2. Solve for unknown. Use algebra to simplify the equilibrium equation and solve for the unknown value. Write the unit of your answer. All answers in engineering have units unless you prove that they don’t. Finally, underline or box your answers.
>
> 3. Check your work. Do the results seem reasonable given the situation? Have you included appropriate units?

## 3.4 2D Particle Equilibrium

> [!sec]- Read 3.4
> #### 3.4.1 Introduction
>
> In this section we will study situations where everything of importance occurs in a two-dimensional plane and the third dimension is not involved. Studying two-dimensional problems is worthwhile because they illustrate all the important principles of engineering statics while being easier to visualize and less mathematically complex.
>
> We will normally work in the “plane of the page,” that is, a two-dimensional Cartesian plane with a horizontal x axis and a vertical y axis discussed in Section 2.3 previously. This coordinate system can represent either the front, side, or top view of a system as appropriate. In some problems it may be worthwhile to rotate the coordinate system, that is, to establish a coordinate system where the x and y axes are not horizontal and vertical. This is usually done to simplify the mathematics by avoiding simultaneous equations.
>
> #### 3.4.2 General Procedure
>
> The general procedure for solving two-dimensional particle equilibrium is a step up from solving Subsection 3.3.1, as you now need to find equilibrium in two independent directions. The major difference is that you must carefully find each independent vector component and then solve for the equilibrium in each component direction. The process follows the same five-step method for creating a free-body diagram, followed by steps to solve your equilibrium equations.
>
> Draw a Free-Body Diagram:
>
> 1. Select and isolate the particle. The “free-body” in free-body diagram means that a concurrent force particle or connection must be isolated from the supports that are physically holding it in place. This means creating a separate free-body diagram from your problem sketch.
>
> 2. Establish a coordinate system. Draw a right-handed coordinate system to use as a reference for your equilibrium equations. Look ahead and select a coordinate system that minimizes the number of force components. This will simplify your vector algebra. The choice is technically arbitrary, but a good choice will simplify your calculations and reduce your effort.
>
> 3. Identify all loads. Add force vectors to your free-body diagram representing each applied load pushing or pulling the body, in addition to the body’s weight, if it is non-negligible. If a force vector has a known direction, draw it. If its direction is unknown, assume one, and your later algebra will check your assumption. Every vector should have a descriptive variable name and a clear arrowhead indicating its direction.
>
> 4. Identify all reactions. Reactions represent the resistance of the physical supports you cut away by isolating the body in step 1. All particle supports are some type of two-force members with tension or compression reaction forces. These reactions will all be concurrent with the body loads from Step 2. Label each reaction with a descriptive variable name and a clear arrowhead. Again, if a vector’s direction is unknown, just assume one.
>
> 5. Label the diagram. Verify that every dimension, angle, force, and moment is labeled with either a value or a symbolic name if the value is unknown. In our eyes, dimensioning is optional. Having the information needed for your calculations is helpful, but don’t clutter the diagram up with unneeded details. Your final free-body diagram should be a stand-alone presentation and is the basis of your equilibrium equations.
>
> Create and Solve Equilibrium Equations
>
> 1. Break vectors into components. Compute each force’s x and y components using right-triangle trigonometry.
>
> 2. Write equilibrium equations. Now represent your free-body diagram as two equilibrium equations, ΣFx = 0 and ΣFy = 0.
>
> 3. Count knowns and unknowns. At this point, you should have at most two unknown values. If you have more than two, reread the problem and look for overlooked information.
>
> 4. Solve for unknowns. Use algebra to simplify the equilibrium equations and solve for unknowns. All answers in Statics will have units - unless you have solved for a dimensionless value, like a friction coeﬀicient. Finally, underline or box your answers.
>
> 5. Check your work. If you add the components of the forces, do they add to zero? Do the results seem reasonable given the situation? Have you included appropriate units?
>
> #### 3.4.3 Force Triangle Method
>
> The force triangle method applies to situations where there are (exactly) three forces acting on a particle, and no more than two unknown magnitudes or directions.
>
> If such a particle is in equilibrium then the three forces must add to zero. Graphically, if you arrange the force vectors tip-to-tail, they will form a closed, three-sided polygon, i.e. a triangle. This is illustrated in Figure 3.4.1.
>
> ![[c81-022.webp|516]]
>
> *Figure 3.4.1 Free-Body Diagram and Force Triangle*
>
> The force triangle is a graphical representation of the vector equilibrium equation (3.1.1). It can be used to solve for unknown values in multiple different ways, which will be illustrated in the next two examples. In Example 3.4.3 We will use a graphical approach to find the forces causing equilibrium, and in Example 3.4.4 we will use trigonometry to solve for the unknown forces mathematically.
>
> In the next example we will use technology to draw a scaled diagram of the force triangle representing the equilibrium situation. We are using Geogebra to make the drawing, but you could use CAD, another drawing program, or even a ruler and protractor as you prefer. Since the diagram is accurately drawn, the lengths and angles represent the magnitudes and directions of the forces which hold the particle in equilibrium.
>
> ![[c81-023.webp|508]]
>
> A force P is being applied to a 100 lb block resting on a frictionless incline as shown. Determine the magnitude and direction of force P and of the contact force on the bottom of the block.
>
> motionless or moving at a constant velocity in order to use the equilibrium equations. We will represent the block’s weight and the force between the incline and the block as concentrated forces. The force of the inclined surface on the block must act in a direction that is normal to the surface since it is frictionless and can’t prevent motion along the surface.
>
> The knowns here are the weight of the block, the direction of the applied force, and the slope of the incline. The slope of the incline provides the direction of the normal force.
>
> You should always begin a statics problem by drawing a free-body diagram. It allows you to think about the situation, identify knowns and unknowns, and define symbols.
>
> The free-body can be a quick sketch or an accurate drawing but it must show all the forces acting on the particle and define the symbols. In most cases, you won’t know the magnitudes of all the forces, so the lengths of the vectors are just approximate.
>
> ![[c81-024.webp|508]]
>
> ![[c81-025.webp|508]]
>
> In steps 6 and 7, Geogebra tells us that p = (0.438;10.0°) which means force P is 0.438 units long with a direction of 10°, similarly n = (1.02;115°) means N is 1.02 units long at 115°. These angles are measured counter-clockwise from the positive x axis.
>
> If technology isn’t available to you, such as during an exam, you can still use a ruler and protractor to draw the force triangle, but your results will only be as accurate as your diagram. In the best case, using a sharp pencil and carefully measuring lengths and angles, you can only expect about two significant digits of accuracy from a handdrawn triangle. Nevertheless, even a roughly drawn triangle can give you an idea of the correct answers and be used to check your work after you use another method to solve the problem.
>
> #### 3.4.4 Trigonometric Method
>
> The general approach for solving particle equilibrium problems using the trigonometric method is to:
>
> 1. Draw and label a free-body diagram.
>
> 2. Rearrange the forces into a force triangle and label it.
>
> 3. Identify the knowns and unknowns.
>
> 4. Use trigonometry to find the unknown sides or angles of the triangle.
>
> There must be no more than two unknowns to use this method, which may be either magnitudes or directions. During the problem setup, you will probably need to use the geometry of the situation to find one or more angles.
>
> If the force triangle has a right angle you can use Section B.2 to find the unknown values, but in most cases, the triangle will be oblique and you will need to use either or both of the Law of Sines or the Law of Cosines to find the sides or angles.
>
> ![[c81-026.webp|508]]
>
> A 24 kN crate is being lowered into the cargo hold of a ship. Boom AB is 20 m long and acts at a 40° angle from kingpost AC. The boom is held in this position by topping lift BC which has a 1:4 slope.
>
> Start by identifying the particle and drawing a free-body diagram. The particle in this case is point B at the end of the boom because it is the point where all three forces intersect. Let T be the tension of the topping lift, C be the force in the boom, and W be the weight of the load. Let α and β be the angles that forces T and C make with the horizontal.
>
> ![[c81-027.webp|508]]
>
> #### 3.4.5 Scalar Components Method
>
> The general statement of equilibrium of forces, (3.1.1), can be expressed as the sum of forces in the i, j and k directions
>
> ΣF = ΣFx i + ΣFy j + ΣFz k = 0. (3.4.1)
>
> This statement will only be true if all three coeﬀicients of the unit vectors are themselves equal to zero, leading to this scalar interpretation of the equilibrium
>
> ![[c81-028.webp|154]]
>
> (three dimensions). (3.4.2)
>
> In other words, the single vector equilibrium equation is equivalent to three independent scalar equations, one for each coordinate direction.
>
> In two-dimensional situations, no forces act in the k direction leaving just these two equilibrium equations to be satisfied
>
> ![[c81-029.webp|153]]
>
> (two-dimensions). (3.4.3)
>
> We will use this equation as the basis for solving two-dimensional particle equi- librium problems in this section and equation (3.4.2) for three-dimensional problems in Section 3.5.
>
> You are undoubtedly familiar with utility poles, which carry electric, cable and telephone lines, but have you ever noticed as you drive down a winding road that the poles will switch from one side of the road to the other and back again? Why is this?
>
> If you consider the forces acting on the top of a pole beside a curving section of road you’ll observe that the tensions of the cables produce a net force towards the road. This force is typically opposed by a “ guy wire ” pulling in the opposite direction which prevents the pole from tipping over due to unbalanced forces. The power company tries to keep poles beside road segments with convex curvature. If they didn’t switch sides, the guy wire for poles at concave curves would extend into the road... which is a poor design.
>
> ![[c81-030.webp|508]]
>
> Consider the utility pole next to the road shown below. A top view is shown in the right-hand diagram. If each of the six power lines pulls with a force of 10.0 kN, determine the magnitude of the tension in the guy wire.
>
> ![[c81-031.webp|521]]
>
> A utility pole isn’t two-dimensional, but we can solve this problem as if it was by first considering the force components acting in a horizontal plane, and then considering the components in a vertical plane.
>
> It also isn’t a concurrent force problem because the lines of action of the forces don’t all intersect at a single point. However, we can make it into one by replacing the forces of the three power lines in each direction with a single force three times larger. This is an example of an equivalent transformation, a trick engineers use frequently to turn complex situations into simpler ones. It works here because all the tensions are equal, and the outside wires are equidistant from the center wire. You must be careful to justify all equivalent transformations because they will lead to errors if they are not applied correctly. Equivalent transformations will be discussed in greater detail in Section 4.6 later.
>
> ![[c81-032.webp|508]]
>
> Call the tension in one power line T and the tension in the guy wire G. Resolve the the tension of the guy wire into a horizontal component Gh, and a vertical component Gv. Only the horizontal component of G is visible in the top view.
>
> Once Gh is determined, the tension of the guy wire G is easily found by considering the components of G in the side view. Note that the vertical component Gv tends to compress the pole.
>
> ![[c81-033.webp|508]]
>
> In the next example we look at the conditions of equilibrium by considering the load and the constraints, rather than taking a global equilibrium approach which considers both the load and reaction forces.
>
> ![[c81-034.webp|508]]
>
> Three forces act on a machine part that is free to slide along a vertical, frictionless rod. Forces A and B have a magnitude of 20 N and force C has a magnitude of 30 N. Force B acts α degrees from the horizontal, and force C acts at the same angle from the vertical.
>
> ![[c81-035.webp|508]]
>
> Since the rod is frictionless, it cannot prevent the slider from moving vertically. Consequently, the slider will only be in equilibrium if the resultant of the three load forces is horizontal. Since a horizontal force has no y component, we can establish this equilibrium condition:
>
> This is a single equation with a single unknown, although it is not particularly easy to solve with algebra. One approach is described at socratic.org. An alternate approach is to use technology to graph the function y(x) = 2 + 2 sin x −3 cos x. The roots of this equation correspond to values of α which satisfy the equilibrium condition above. The root occurring closest to x = 0 will be the answer corresponding to our problem, in this case α = 22.62° which you can verify by plugging it back into the equilibrium equation. Note that -90° also satisfies this equation, but it is not the solution we are
>
> ![[c81-036.webp|508]]
>
> Note that this value is the resultant force, i.e. the net force applied to the slider by A, B, and C. However, the question asks for the reaction force, which is the force required for equilibrium. The reaction is equal and opposite to the resultant.
>
> The next example demonstrates how rotating the coordinate system can simplify the solution. In the first solution, the standard orientation of the x and y axes is chosen, and in the second the coordinate system is rotated to align with one of the unknowns, which enables the solution to be found without solving simultaneous equations.
>
> ![[c81-037.webp|508]]
>
> ![[c81-038.webp|508]]
>
> #### 3.4.6 Multi-Particle Equilibrium
>
> When two or more particles interact with each other there will always be common forces between them as a result of Newton’s Third Law, the action-reaction principle.
>
> Consider the two boxes with weights W1 and W2 connected to each other and the ceiling shown in the interactive diagram.
>
> ![[c81-039.webp|508]]
>
> *Figure 3.4.8 Two suspended weights*
>
> Position one shows the physical arrangement of the objects, position two shows their free-body diagrams, and position three shows simplified free-body diagrams where the objects are represented by points. The boxes were freed by replacing the cables with tension forces TA and TB.
>
> From the free-body diagrams you can see that cable B only supports the weight of the bottom box, while cable A and the ceiling support the combined weight. The tension TB is common to both diagrams. Recognizing the common force is the key to solving multi-particle equilibrium problems.
>
> ![[c81-040.webp|508]]
>
> Following the General Procedure we identify the particles as points A and B, and draw free-body diagrams of each. We label the rope tensions A, C, and D for the endpoints of the rope segments, and label the angles of the forces α, β, and ϕ. We will use the standard Cartesian coordinate system and use the scalar components method.
>
> ![[c81-041.webp|508]]
>
> ![[c81-042.webp|508]]
>
> With particle C solved, we can use the results to solve particle B. There are three unknowns remaining, tension A, magnitude P, and direction θ. Unfortunately, we still only have two available equilibrium equations. When you find yourself in this situation with more unknowns than equations, it generally means that you are missing something. In this case, it is the pulley. When a cable wraps around a frictionless pulley the tension doesn’t change. The missing information is that A = C. Knowing this, the magnitude and direction of force P can be determined.
>
> These are the magnitude and direction of vector P. If you wish, you can express P in terms of its scalar components. The negative signs on the components have been applied by hand since P points down and to the left.

## 3.5 3D Particle Equilibrium

> [!sec]- Read 3.5
> The world we live in has three dimensions. One and two-dimensional textbook problems have been useful for learning the principles of engineering mechanics, but to model real-world problems we will have to consider all three.
>
> Fortunately, all the principles you have learned so far still apply, but many students have diﬀiculty visualizing three-dimensional problems drawn on twodimensional paper and the mathematics becomes a bit harder. It is especially important to have good diagrams and keep your work neat and organized to avoid errors.
>
> #### 3.5.1 Three-Dimensional Coordinate Frame
>
> We need a coordinate frame for three dimensions, just as we did in two dimen- sions, so we add a third orthogonal axis z to our existing two-dimensional frame.
>
> For equilibrium of a particle, usually the origin of the coordinate frame is at the particle, the x axis is horizontal, and the y axis is vertical just as in a two-dimensional situation. The orientation of the z axis is determined by the right-hand rule. Using your right hand, put your palm at the origin and point your fingers along the positive x axis. Then curl your fingers towards the positive y axis. Your thumb will point in the direction of the positive z axis. For example, in the plane of the page with the positive x axis horizontal and to the right and the positive y axis vertical and upwards, the positive z axis will point towards you out of the page. Remember that the three axes are mutually perpendicular, i.e. each axis is perpendicular to both of the others. The right-hand rule is important in many aspects of engineering, so make sure that you understand how it works. Mistakes will lead to sign errors.
>
> ![[c81-043.webp|509]]
>
> *Figure 3.5.1 Point-and-curl right-hand rule technique.*
>
> #### 3.5.2 Free-Body Diagrams
>
> As we did before, we begin our analysis by drawing a free-body diagram that shows all forces and moments acting on the object of interest. Drawing a fbd in three dimensions can be diﬀicult. It is sometimes hard to see things in three dimensions when they are drawn on a two-dimensional sheet. Consequently, it is important to carefully label vectors and angles, but not to clutter up the diagram with too much and/or unnecessary information. When working in two dimensions, you only need one angle to determine the direction of the vector, but when working in three dimensions you need two or three angles.
>
> #### 3.5.3 Angles
>
> As stated above, when working in three dimensions you need three angles to determine the direction of the vector, namely, the angle with respect to the x axis, the angle with respect to the y axis and the angle with respect to the z axis. The three angles mentioned above are not necessarily located in any of the coordinate planes. Think of it this way — three points determine a plane, and in this case, the three points are: the origin, the tip of the vector, and a point on an axis. The plane made by those three points is not necessarily the xy, yz, or xz plane. It is most likely a “tilted” plane.
>
> As you learned in Subsection 2.4.2, one way to quantify the direction of a vector is with direction cosine angles. These direction cosine angles are measured from the positive x, y, and z axes and are often labeled θx, θy, and θz, respectively.
>
> As with two dimensions, angles can be determined from geometry — a distance vector going in the same direction as the force vector. This is the threedimensional equivalent of similar triangles that you used in the two-dimensional problems.
>
> ![[c81-044.webp|508]]
>
> *Figure 3.5.2 Direction Cosine Angles*
>
> If you know that the line of action of a force vector goes between two points, then you can use the distance vector that goes from one point to the other to determine the angles.
>
> Let’s suppose that the line of action goes through two points A and B, and the direction of the force is from A towards B. The first step in determining the three angles is to write the distance vector from point A towards point B. Let’s call this vector rAB. Starting at point A, you need to determine how to get to point B by moving in each of the three directions. Ask yourself: to get from point A to point B do I have to move in the x direction? If so, how far do I have to travel? This becomes the x component of the vector rAB namely rABx. Next, to get from point A to point B how far do I move in y direction? This distance is rABy. Finally, to get from point A to point B how far do I move in the z-direction? This distance is rABz.
>
> When writing these scalar components pay attention to which way you move along the axes. If you travel toward the positive end of an axis, the corresponding scalar component gets a positive sign. Travel towards the negative end results in a negative sign. The sign is important.
>
> Once you have determined the components of the distance vector rAB, you can determine the total distance from point A to B using the three-dimensional Pythagorean Theorem
>
> ![[c81-045.webp|371]]
>
> Lastly, the angles are determined by the direction cosines, namely
>
> ![[c81-046.webp|83]]
>
> ![[c81-047.webp|84]]
>
> ![[c81-048.webp|83]]
>
> Since the force vector has the same line of action as the distance vector, by the three-dimensional version of similar triangles,
>
> ![[c81-049.webp|66]]
>
> ![[c81-050.webp|67]]
>
> ![[c81-051.webp|65]]
>
> ![[c81-052.webp|406]]
>
> Now, that is a bit of math there, but the important things to remember are:
>
> - You can use three angles to determine the direction of a force in three dimensions.
>
> - You can use the geometry to get them from a distance vector that lies along the line of action of the force.
>
> The three direction cosine angles are not mutually independent. From (3.5.1) you can easily show that z = 1, (3.5.2)
>
> ![[c81-053.webp|141]]
>
> so if you know two direction cosine angles you can find the third from this relationship.
>
> #### 3.5.4 General Procedure
>
> The general procedure for solving three-dimensional particle equilibrium is essentially the same as for two-dimensional particle equilibrium using the components method. The major differences are that you must carefully find each vector component using the techniques from Section 2.4. The process follows the same five-step method for creating a free-body diagram, followed by steps to solve your equilibrium equations.
>
> Draw a Free-body Diagram:
>
> 1. Select and isolate the particle. The “free-body” in free-body diagram means that a concurrent force particle or connection must be isolated from the supports that are physically holding it in place. This means creating a separate free-body diagram from your problem sketch.
>
> 2. Establish a coordinate system. Draw a right-handed coordinate system to use as a reference for your equilibrium equations. Look ahead and select a coordinate system that minimizes the number of force components. This will simplify your vector algebra. The choice is technically arbitrary, but a good choice will simplify your calculations and reduce your effort.
>
> 3. Identify all loads. Add force vectors to your free-body diagram representing each applied load pushing or pulling the body, in addition to the body’s weight, if it is non-negligible. If a force vector has a known direction, draw it. If its direction is unknown, assume one, and your later algebra will check your assumption. Every vector should have a descriptive variable name and a clear arrowhead indicating its direction.
>
> 4. Identify all reactions. Reactions represent the resistance of the physical supports you cut away by isolating the body in step 1. All particle supports are some type of two-force members with tension or compression reaction forces. These reactions will all be concurrent with the body loads from Step 2. Label each reaction with a descriptive variable name and a clear arrowhead. Again, if a vector’s direction is unknown, just assume one.
>
> 5. Label the diagram. Verify that every dimension, angle, force, and moment is labeled with either a value or a symbolic name if the value is unknown. In our eyes, dimensioning is optional. Having the information needed for your calculations is helpful, but don’t clutter the diagram up with unneeded details. Your final free-body diagram should be a stand-alone presentation and is the basis of your equilibrium equations.
>
> Create and Solve Equilibrium Equations
>
> 1. Break vectors into components. Compute each force’s x, y, and z components using the tools outlined in Section 2.4. While the components in two-dimensional problems can often be found with right triangle trigonometry, three-dimensional problems often use unit vectors.
>
> 2. Write equilibrium equations. Now represent your free-body diagram as equilibrium equations. For a three-dimensional particle equilibrium problem, you can have up to three force equilibrium equations corresponding to a force balance in the three independent x, y, and z directions. Each equation should start with the governing equation, like ΣFx = 0.
>
> 3. Count knowns and unknowns. At this point, you should have at most three unknowns remaining. If you have over three, reread the problem and look for overlooked information.
>
> 4. Solve for unknowns. Use algebra to simplify the equilibrium equations and solve for unknowns. With multiple unknowns scattered across multiple equations, linear algebra may be more eﬀicient than substitution. Assume that all answers have units - unless you prove that they don’t. Finally, underline or box your answers.
>
> 5. Check your work. If you add the components of the forces, do they add to zero? Do the results seem reasonable given the situation? Have you included appropriate units?
>
> Now let’s see how that process looks on an example problem.
>
> ![[c81-054.webp|518]]
>
> ![[c81-055.webp|508]]
>
> ![[c81-056.webp|508]]
>
> Solving these equations simultaneously yields the answers we are seeking. One way to do this is to substitute equations (1) and (2) into (3) to eliminate A and C and solve the resulting equation for B.
>
> ![[c81-057.webp|508]]
>
> The skycam at Stanford University Stadium has a mass of 20 kg and is supported by three cables as shown. Assuming that it is currently in equilibrium, find the tension in each of the three supporting cables.
>
> ![[c81-058.webp|508]]
>
> **Solution** . In this situation, the directions of all four forces are specified by the angles in the free-body diagram, and the magnitude of the weight is known. The three unknowns are the magnitudes of forces A, B, and C.
>
> ![[c81-059.webp|508]]

## 3.6 Exercises (Ch. 3)

> [!sec]- Read 3.6
> ![[c81-060.webp|239]]
>
> ![[c81-061.webp|107]]

> [!pagefoot]
> [[81 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
