---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 79
page: "source"
field: "statics"
title: "79 Introduction to Statics"
pdf_pages: [13, 29]
tags: ["oc/ch79", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 79"]]})
```

> [!tabs]
> **Source** [[79 Simple Notes|Simple]] [[79 Trainers|Trainers]] [[79 Derivations|Derivs]] [[79 Flashcards|Flashcards]] [[79 Practice Questions|Questions]] [[79 Exam Paper|Paper]] [[79 Definitions|Defs]] [[79 Equations|Eqns]] [[78 Source Notes|◀ 78]] [[80 Source Notes|80 ▶]]

# 79 · Introduction to Statics

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 79, "strip": true})
```

> [!hero] Chapter 79 · Source Notes
> Verbatim text of D. Baker and W. Haynes, *Engineering Statics: Open and Interactive*. CC BY-NC-SA 4.0. Book pages 13–29 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 79, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 79})
```

> [!toc]- Contents · 5 sections
> [[#Introduction|Introduction]] [[#1.1 Newton’s Laws of Motion|1.1]] [[#1.2 Units|1.2]] [[#1.3 Forces|1.3]] [[#1.4 Problem Solving|1.4]]

## Introduction

> [!sec]- Read Introduction
> Engineering Statics is the gateway into engineering mechanics, which is the application of Newtonian physics to design and analyze objects, systems, and structures with respect to motion, deformation, and failure. In addition to learning the subject itself, you will also develop skills in the art and practice of problem solving and mathematical modeling, skills that will benefit you throughout your engineering career.
>
> The subject is called “statics” because it is concerned with particles and rigid bodies that are in equilibrium, and these will usually be stationary, i.e. static.
>
> The chapters in this book are:
>
> Introduction to Statics— an overview of statics and an introduction to units and problem solving.
>
> Forces and Other Vectors— basic principles and mathematical operations on force and position vectors.
>
> Equilibrium of Particles— an introduction to equilibrium and problem solving.
>
> Moments and Static Equivalence— the rotational tendency of forces, and simplification of force systems.
>
> Rigid Body Equilibrium— balance of forces and moments for single rigid bodies.
>
> Equilibrium of Structures— balance of forces and moments on interconnected systems of rigid bodies.
>
> Centroids and Centers of Gravity— an important geometric property of shapes and rigid bodies.
>
> Internal Forces— forces and moments within beams and other rigid bodies.
>
> Friction— equilibrium of bodies subject to friction.
>
> Moments of Inertia— an important property of geometric shapes used in many applications.
>
> Your statics course may not cover all of these topics, or may move through them in a different order.
>
> Below are two examples of the types of problems you’ll learn to solve in statics. Notice that each can be described with a picture and problem statement, a free-body diagram, and equations of equilibrium.
>
> **Equilibrium of a particle:** A 140 lb person walks across a slackline stretched between two trees. If angles α and θ are known, find the tension in each end of the slackline.
>
> y Person’s point of contact to slackline:
>
> ![[c79-001.webp|158]]
>
> ![[c79-002.webp|129]]
>
> ![[c79-003.webp|170]]
>
> **Equilibrium of a rigid body:** Given the interaction forces at point C on the upper arm of the excavator, find the internal axial force, shear force, and bending moment at point D.
>
> F Section cut FBD:
>
> ![[c79-004.webp|158]]
>
> ![[c79-005.webp|164]]
>
> ![[c79-006.webp|182]]
>
> The knowledge and skills gained in Statics will be used in your other engineering courses, in particular in Dynamics, Mechanics of Solids (also called Strength or Mechanics of Materials), and in Fluid Mechanics. Statics will be a foundation of your engineering career.
>
> ![[c79-007.webp|508]]
>
> *Figure 1.0.1 Map of how Statics builds upon the prerequisites of Calculus and Physics and then informs the later courses of Mechanics of Solids and Dynamics.*

## 1.1 Newton’s Laws of Motion

> [!sec]- Read 1.1
> ![[c79-008.webp|508]]
>
> The English scientist Sir Isaac Newton laid the foundation of mechanics in 1687 with his three laws of motion, which describe the relationship between forces, objects, and motion. Motion can be categorized into two types:
>
> **Translation** — where a body changes position without changing its orientation in space, and
>
> **Rotation** — where a body spins about an axis fixed in space, without changing its average position.
>
> Some moving bodies purely translate, others purely rotate, and many do both. Conveniently, we can separate translation and rotation and analyze them individually using independent equations.
>
> Newton’s three laws and their implications for to translation and rotation are described below.
>
> #### 1.1.1 Newton’s 1st Law
>
> Newton’s first law states that an object will remain at rest or in uniform motion in a straight line unless acted upon by an external force.
>
> This law, also sometimes called the “law of inertia,” tells us that bodies maintain their current velocity unless a net force is applied to change it. In other words, an object at rest it will remain at rest and a moving object will hold its current speed and direction unless an unbalanced force causes a velocity change. Remember that velocity is a vector quantity that includes both speed and direction, so an unbalanced force may cause an object to speed up, slow down, or change direction.
>
> ![[c79-009.webp|245]]
>
> ![[c79-010.webp|245]]
>
> *Figure 1.1.1 This rock, likely a glacial erratic dropped here in the last ice age, is at rest with zero velocity and will remain at rest until an unbalanced force (like a crane or another ice age) causes*
>
> *Figure 1.1.2 In deep space, where friction and gravitational forces are negligible, an object moves with constant velocity; near a celestial body gravitational attraction continuously changes its velocity.*
>
> Newton’s first law also applies to angular velocities, however instead of force, the relevant quantity which causes an object to rotate is called a torque by physicists, but usually called a moment by engineers. A moment, as you will learn in Chapter 4, is the rotational tendency of a force. Just as a force will cause a change in linear velocity, a moment will cause a change in angular velocity. This can be seen in things like tops, flywheels, stationary bikes, and other objects that spin on an axis when a moment is applied, but eventually stop because of the opposite moment produced by friction.
>
> In the absence of friction this top would spin forever, but the small frictional moment exerted at the point of contact with the table will eventually bring it to a stop.
>
> ![[c79-011.webp|245]]
>
> ![[c79-012.webp|244]]
>
> *Figure 1.1.3 A spinning top demonstrates rotary motion.*
>
> #### 1.1.2 Newton’s 2nd Law
>
> Newton’s second law is usually succinctly stated with the familiar equation
>
> F = ma (1.1.1)
>
> where F is net force, m is mass, and a is acceleration.
>
> You will notice that the force and the acceleration are in bold face. This means these are vector quantities, having both a magnitude and a direction. Mass on the other hand is a scalar quantity, which has only a magnitude. This equation indicates that a force will cause an object to accelerate in the direction of the net force, and the magnitude of the acceleration will be proportional to the net force but inversely proportional to the mass of the object.
>
> When studying Statics we are only concerned with bodies which are not accelerating which simplifies things considerably. When an object is not accelerating a = 0, which implies that it is either at rest or moving with a constant velocity. With this restriction Newton’s Second Law for translation simplifies to
>
> ΣF = 0 (1.1.2)
>
> where ΣF is read as “the sum of the forces” and used to indicate the net force acting on the object.
>
> Newton’s second law for rotational motions is similar
>
> M = Iα. (1.1.3)
>
> This equation states that a net moment M acting on an object will cause an angular acceleration α proportional to the net moment and inversely proportional to I, a quantity known as the mass moment of inertia. Mass moment of inertia for rotational acceleration is analogous to ordinary mass for linear acceleration. We will have more to say about the moment of inertia in Chapter 10.
>
> Again, we see that the net moment and angular acceleration are vectors, quantities with magnitude and direction. The mass moment of inertia, on the other hand, is a scalar quantity and has only a magnitude. Also, since Statics deals only with objects which are not accelerating α = 0, they will always be at rest or rotating with constant angular velocity. With this restriction Newton’s second law implies that the net moment on all static objects is zero.
>
> ΣM = 0 (1.1.4)
>
> #### 1.1.3 Newton’s 3rd Law
>
> Newton’s Third Law states
>
> For every action, there is an equal and opposite reaction.
>
> The actions and reactions Newton is referring to are forces. Forces occur whenever one object interacts with another, either directly like a push or pull, or indirectly like magnetic or gravitational attraction. Any force acting on one body is always paired with another equal-and-opposite force acting on some other body.
>
> ![[c79-013.webp|508]]
>
> *Figure 1.1.4 The earth exerts a gravitational force on the moon, and the moon exerts an equal and opposite force on the earth.*
>
> These equal-and-opposite pairs can be confusing, particularly when there are multiple interacting bodies. To clarify, we always begin solving statics problems by drawing a free-body diagram— a sketch where we isolate a body or system of interest and identify the forces acting on it, while ignoring any forces exerted by it on interacting bodies.
>
> Consider the situation in Figure 1.1.5. Diagram (a) shows a book resting on a table supported by the floor. The weights of the book and table are placed at their centers of gravity. To solve for the forces on the legs of the table, we use the free-body diagram in (b) which treats the book and the table as a single system and replaces the floor with the forces of the floor on the table. In diagram (c) the book and table are treated as independent objects. By separating them, the equal-and-opposite interaction forces of the book on the table and the table on the book are exposed.
>
> ![[c79-014.webp|508]]
>
> *Figure 1.1.5 Free-body diagrams are used to isolate objects and identify relevant forces and moments.*
>
> This will be discussed further in Chapter 3 and Chapter 5.

## 1.2 Units

> [!sec]- Read 1.2
> ![[c79-015.webp|508]]
>
> Engineering quantities consist of a numeric value and an associated unit (like 150 kg, 9.81 m/s2, or 17 ft). The values by themselves (150, 9.81, or 17) are just numbers, but the units give the numbers context. When discussing a quantity, you must always include the associated unit. The exceptions to this rule are unitless quantities, which are typically ratios where the units all cancel out.
>
> Related units are defined as a coherent unit system. All unit systems are based on seven base units, the important ones for Statics being mass, length, and time. These base units combine to form all other measurement units. For example:
>
> - Acceleration is defined as length [L] divided by time [t] squared, so has
>
> - Force is the product of mass and acceleration, as defined by Newton’s second law, so the units of force are F = [mL/t2].
>
> #### 1.2.1 Unit Systems
>
> Multiple unit systems are generally used in engineering practice in the United States, including the SI and British Gravitational systems. A third, the English Engineering system, is commonly only used in Physics applications.
>
> The SI system, abbreviated from the French Système International (d’unités) is the modern form of the metric system. The SI system is used for most international engineering and increasingly used in the U.S. in fields like science, medicine, electronics, and the military.
>
> In the SI system, the unit of force is the newton, abbreviated N, and the unit of mass is the kilogram, abbreviated kg. The base unit of time, used by all systems, is the second, abbreviated s. Prefixes are added to unit names are used to specify the base-10 multiple of the original unit. One newton is equal to 1 kg · m/s2 because 1 N of force applied to 1 kg of mass causes the mass to accelerate at a rate of 1 m/s2.
>
> The other unit systems, British Gravitational and English Engineering, fall under the general name of “Imperial units,” given their broad use in the British Empire. The British Gravitational system uses the foot, abbreviated ft, as the base unit of distance, the second for time, and the slug for mass. Force is expressed in the unit of pound-force, abbreviated lbf, or lb for short. One pound-force will accelerate a mass of one slug at 1 ft/s2, so 1 lbf = 1 slug · ft/s2. On earth, a 1 slug mass weighs 32.174 lbf.
>
> The English Engineering system also uses foot as the base unit of distance and second for time, but, unlike the British Gravitational system, uses poundmass as the base unit of mass, where
>
> 32.174 lbm = 1 slug = 14.6 kg.
>
> While gravitational acceleration remains the same between the British Gravitational and English Engineering systems, a conversion factor is required to maintain unit consistency.
>
> ![[c79-016.webp|244]]
>
> The perceived advantage of the English Engineering system is that on Earth, a mass of 1 lbm weighs 1 lbf. However, this numerical equivalence often causes confusion, given the required gravitational conversion factor mentioned in the previous paragraph and the simple fact that mass and weight are different. Mass describes how much matter an object contains, while weight is a force — the effect of gravity on a mass.
>
> Therefore, the U.S. engineering community primarily embraces the British Gravitational system but avoids the mass unit of slugs, instead stating material amounts as weight in pounds-force, or for brevity, pounds.
>
> Table 1.2.1 shows the standard units of weight, mass, length, time, and gravitational acceleration in three unit systems.
>
> ![[c79-017.webp|508]]
>
> **Force or Mass?** The confusion caused by U.S. engineering students learning about the pounds-mass + pounds-force system in Physics, closely followed by adopting a slugs + pounds-force system in Statics, often leads students to ask “Is this pound a mass or force?” to which Statics faculty commonly respond “All pounds are forces in Statics.”
>
> Dr. Dan Baker created a clever song to help students remember that in Statics pounds always means pounds-force. Here’s a link to the song Pounds are a Force at Suno.com.
>
> Our world is engineering, let’s get it right, Pounds are a force, not mass in our sight. We measure with care, we never confuse,
>
> Pounds-mass is a unit that we never use.
>
> [chorus] Pounds are force, feel their weight, That is what Engineers calculate. SI uses Kilograms for mass, Newtons for force, But in the U.S. we are different of course.
>
> Gravity pulls, and we feel the strain, Newtons and pounds, they make it plain. Kilograms and slugs, they are the masses, The amount of material across our classes.
>
> [chorus] Pounds are force, feel their weight, That is what Engineers calculate. SI uses Kilograms for mass, Newtons for force, But in the U.S. we are different of course.
>
> From meters to feet, we can convert, 9.81 meters is simply 32.2 feet, that’s certain. So don’t ask: do we multiply or divide? Just write W = mg, and then decide.
>
> [chorus] Pounds are force, feel their weight, That is what Engineers calculate. SI uses Kilograms for mass, Newtons for force, But in the U.S. we are different of course.
>
> So when you measure, know your course, In engineering, pounds are force. Leave pounds mass back in the dust, In the US Customary System we trust.
>
> By Dan Baker, with lyrics assistance from ChatGPT and music composed by Suno.com.
>
> #### 1.2.2 Units within Newton’s 2nd Law
>
> Given that Newton’s 2nd Law, ΣF = ma, is one of the foundational equations in engineering mechanics and the most basic equation relating mass and weight, let’s examine its use in more detail. First we need to relate ΣF = ma to weight, mass, and gravity. Consider an object in free fall. The only vertical force on the body is its weight W; thus, the object’s mass m is accelerated by gravity g. Therefore, we can tranform Newton’s 2nd Law ΣF = ma to W = mg.
>
> The scalar version, W = mg, also serves as the conversion equation among weight, mass, and gravity. You likely know this relationship for problems using the SI system. Hence, if you are given a 100 kg object here on earth and are asked to find the weight, you compute:
>
> W = mg W = 100 kg (9.81 m/s2) W = 981 N
>
> The confusion often starts when students in the United States are asked to find the mass of a known-weight object. Let’s say you are asked to find the mass of a 100 lb object. Given the U.S. engineering convention that all pounds are force, the lb unit listed in the problem is pounds-force. Here’s the root of the confusion: SI problems give an object’s mass, while U.S. problems give an object’s weight. Life would be easier if this was not the case, but never fear — we can use W = mg to solve the problem. This time we will solve for m instead of W.
>
> 100 lb = m 32.2 ft/s2
>
> ![[c79-018.webp|93]]
>
> Next we will investigate the values of the gravitational acceleration constant in SI and the British Gravitational system. As both measure the acceleration of an object toward the Earth, it should make sense that they are equivalent:
>
> ![[c79-019.webp|237]]
>
> As shown in this unit conversion, always make sure to multiply terms by the correct ratios to get your desired units. In this case we multipled by (3.28 ft/1 m) with meters in the bottom so it cancels out with the meters in the top of 9.81 m/s2. Here are two examples to test your understanding of the relationships among weight, mass, and gravity.
>
> ![[c79-020.webp|508]]
>
> ![[c79-021.webp|508]]
>
> #### 1.2.3 Avoiding Common Unit Errors
>
> Awareness of units will help you prevent errors in your engineering calculations. You should always:
>
> - Pay attention to the units of every quantity in the problem. Forces should have force units, distances should have distance units, etc.
>
> - Use the unit system given in the problem statement and ensure any constants used agree with the units of the other terms. For example, g = 9.81 m/s2 should only be used when the rest of the problem is in SI units, matching the units of m and s.
>
> - Avoid unit conversions when possible. If you must, convert given values to a consistent set of units and stick with them.
>
> - Ensure unit consistency in your calculations. You can only add or subtract quantities with the same units. When multiplying or dividing quantities with units, apply the same operation to the units. Finally, the units on both sides of an equation must match.
>
> - Develop a sense of the magnitudes of the units and consider your answers for reasonableness. On Earth, the four commonly used masses and weights, from smallest to largest, are roughly equivalent to:
>
> Newton = 1 apple, pound-force = box of butter, kilogram = a pineapple, and slug = a medium dog (like a Corgi).
>
> - Assume every answer in Statics, and engineering in general, has units. A few answers will be dimensionless, but not many.
>
> Understanding the relationship between weight, mass, and gravitational acceleration is essential for solving Statics problems. Always identify whether weight or mass is given and use W = mg with the correct gravitational acceleration. This intentional process will help you confidently work across both SI and U.S. unit systems.

## 1.3 Forces

> [!sec]- Read 1.3
> ![[c79-022.webp|508]]
>
> A force is simply a linear push or pull, yet forces come from a variety of sources and occur in many different situations. As such we need a specialized vocabulary to talk about them. We are also interested in forces that cause rotation, and we have special terms to describe these too.
>
> Some terms used to describe forces are given below; others will be defined as needed later in the book.
>
> **Point Forces** , also called concentrated forces, are forces that act at a single point. Examples are the push you give to open a door, the thrust of a rocket engine, or the pull a the chain suspending a wrecking ball. Point forces are actually an idealization, because real forces always act over an area and not at a mathematical point. However, point forces are the easiest type to deal with computationally so we will usually represent other types of forces as equivalent concentrated forces.
>
> **Distributed forces** are forces that are spread out over a line, area or volume. Water pressure on the side of a swimming pool and the weight of snow on a roof are examples of forces distributed over an area. Distributed forces are represented graphically by an array of force vectors.
>
> **Body forces** are distributed forces acting over the volume of a body. The most common body force is the body’s weight, but there are others including buoyancy and forces caused by electric and magnetic fields. Weight and buoyancy will be the only body forces we consider in this book.
>
> In many situations, body forces are small in comparison to the other forces acting on the object, and as such may be neglected. In practice, the decision to neglect forces must be made on the basis of sound engineering judgment; however, in this course you should consider the weight in your analysis if the problem statement provides enough information to determine it, otherwise you may ignore it.
>
> **Loads** are the forces which an object must support in order to perform its function. Loads can be either static or dynamic, however only static loads will be considered here. Forces which hold a loaded object in equilibrium or hold parts of an object together are not considered loads.
>
> **Reaction forces** or simply reactions are the forces and moments which hold or constrain an object or mechanical system in equilibrium. They are called the reactions because they react when other forces on the system change. If the load on a system increases, the reaction forces will automatically increase in response to maintain equilibrium. Reaction forces are introduced in Chapter 3 and reaction moments are introduced in Chapter 5.
>
> **Interaction forces** are forces that exist between rigid bodies. They are defined by Newton’s 3nd Law as being equal and opposite. Interaction forces become important in Chapter 6 when working with multi-body structures.
>
> **Internal forces** are forces and moments that exist within the material of a rigid body that resist the external loads to keep the rigid body from breaking. We model these internal loads as an axial force, a shear force, and a bending moment. Internal forces will be discussed in Chapter 8.
>
> The figure below illustrates multiple of these force types using a heavy crate being pulled by a rope across a rough surface.
>
> ![[c79-023.webp|533]]
>
> *Figure 1.3.1 Forces on a crate being pulled across a rough surface.*
>
> The pull of the rope and the weight of the crate are loads. The rope applies a force at a single point, so is a concentrated force. The force of the ground holding the crate in equilibrium is a reaction force. This force can be divided into two components: a tangential friction component which acts parallel to the ground and resists the pull of the cable, and a normal component which acts perpendicular to the bottom surface and supports the crate’s weight. The normal and tangential components are distributed forces since they act over the bottom surface area. The weight is also a distributed force, but one that acts over the entire crate so it’s considered a body force. For computational simplicity we usually model all these distributed forces as equivalent concentrated forces. This process is discussed in Chapter 7.

## 1.4 Problem Solving

> [!sec]- Read 1.4
> ![[c79-024.webp|508]]
>
> Statics may be the first course you take where you are required to decide on your own how to approach a problem. Unlike your previous Physics courses, you can’t just memorize a formula and plug-and-chug to get an answer; there are often multiple ways to solve a problem, not all of them equally easy, so before you begin you need a plan or strategy. This seems to cause a lot of students diﬀiculty.
>
> The ways to think about forces, moments and equilibrium, and the mathematics used to manipulate them are like tools in your toolbox. Solving statics problems requires acquiring, choosing, and using these tools. Some problems can be solved with a single tool, while others require multiple tools. Sometimes one tool is a better choice, sometimes another. You need familiarity and practice to get skilled using your tools. As your skills and understanding improve, it gets easier to recognize the most eﬀicient way to get a job done.
>
> Struggling statics students often say things like:
>
> “I don’t know where to start the problem.”
>
> “It looks so easy when you do it.”
>
> “If I only knew which equation to apply, I could solve the problem.”
>
> These statements indicate that the students think they know how to use their tools, but are skipping the planning step. They jump right to writing equations and solving for things without making much progress towards the answer, or they start solving the problem using a reasonable approach but abandon it in mid-stream to try something else. They get lost, confused and give up.
>
> Choosing a strategy gets easier with experience. Unfortunately, the way you get that experience is to solve problems. If you think that this is a chicken and egg problem, you are correct. Here are some suggestions which will help you become a better problem-solver.
>
> - Hone your math skills, in the areas of algebra, trigonometry, and calculus. These are complimentary tools to solve engineering problems, but only help after you get the problem set up.
>
> - Build your understanding of the terminology. If you do not understand the words in the problem statement, then you will have diﬀiculty setting up your equations to solve the problem.
>
> - Every engineering equation comes with assumptions. Learn these assumptions so you can decide whether a specific equation is valid within the context of a problem.
>
> - Work through, or at least set up, lots of problems. Start with simple ones to build your skills.
>
> - Start by viewing examples or videos, but progress to working problems on your own. Seeing someone else’s solution will make you overconfident that you can do the same thing. The only way you’ll know is to try on your own.
>
> - Solve problems using multiple approaches. Confirm that alternate approaches produce the same results and try to understand why one method was easier than the other.
>
> - Draw neat, clear, labeled diagrams.
>
> - When you get frustrated, you have just found something new to learn. Don’t get stuck for more than 15-20 minutes. Work to identify what is confusing you and find informative resources or ask questions.
>
> The majority of the topics in this book focus on equilibrium. The remaining topics are either preparing you for solving equilibrium problems or setting you up with skills that you will use in later classes. For equilibrium problems, the problem-solving steps are:
>
> 1. Read and understand the problem.
>
> 2. Identify what you are asked to find and what is given.
>
> 3. Stop, think, and decide on an strategy.
>
> 4. Draw a free-body diagram with all the required elements:
>
> (a) An isolated body or group of bodies
>
> (b) All applied loads
>
> (c) All reactions from supports
>
> (d) An axis system
>
> (e) Labeled vectors
>
> 5. Write equations of equilibrium based on the free-body diagram.
>
> 6. Check if the number of equations equals the number of unknowns. If it doesn’t, you are missing something. You may need additional free-body diagrams or other relationships.
>
> 7. Solve for unknowns, then evaluate the reasonableness of your answer(s) magnitude, units, and sign/direction.
>
> Using these steps does not guarantee that you will get the right solution, but it will help you be critical and conscious of your chosen strategies. This reflection will help you learn more quickly and increase the odds that you choose the right tool for the job.

> [!pagefoot]
> [[79 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
