---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 80
page: "source"
field: "statics"
title: "80 Forces and Other Vectors"
pdf_pages: [30, 81]
tags: ["oc/ch80", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 80"]]})
```

> [!tabs]
> **Source** [[80 Simple Notes|Simple]] [[80 Trainers|Trainers]] [[80 Derivations|Derivs]] [[80 Flashcards|Flashcards]] [[80 Practice Questions|Questions]] [[80 Exam Paper|Paper]] [[80 Definitions|Defs]] [[80 Equations|Eqns]] [[79 Source Notes|◀ 79]] [[81 Source Notes|81 ▶]]

# 80 · Forces and Other Vectors

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 80, "strip": true})
```

> [!hero] Chapter 80 · Source Notes
> Verbatim text of D. Baker and W. Haynes, *Engineering Statics: Open and Interactive*. CC BY-NC-SA 4.0. Book pages 30–81 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 80, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 80})
```

> [!toc]- Contents · 11 sections
> [[#Introduction|Introduction]] [[#2.1 Vectors|2.1]] [[#Vectors|Vectors]] [[#2.2 One-Dimensional Vectors|2.2]] [[#2.3 2D Coordinate Systems & Vectors|2.3]] [[#2.4 3D Coordinate Systems & Vectors|2.4]] [[#2.5 Unit Vectors|2.5]] [[#2.6 Vector Addition|2.6]] [[#2.7 Dot Products|2.7]] [[#2.8 Cross Products|2.8]] [[#2.9 Exercises (Ch. 2)|2.9]]

## Introduction

> [!sec]- Read Introduction
> To progress to the later topics of static equilibrium, structures, and friction, you will need to first build a robust set of basic vector analysis skills. These skills include:
>
> - Understanding the basic terminology around vectors.
>
> - Computing vector components from the various ways that vector magnitude and direction can be defined.
>
> - Extracting vector direction in the form of a unit vector.
>
> - Adding and subtracting vectors.
>
> - Finding the parallel projections of vectors with dot projects.
>
> - Computing cross products to find the rotational tendency of forces.
>
> This chapter will help you build this skillset. You may notice that many of the tools in this chapter are also covered in your Calculus III course. Use this overlap to your advantage to dial in your computational skills in calculus, while learning about the application of the math tools here in statics.

## 2.1 Vectors

> [!sec]- Read 2.1
> ![[c80-001.webp|508]]
>
> ![[c80-002.webp|508]]
>
> Before you can solve statics problems, you will need to understand the basic physical quantities used in Statics: scalars and vectors.
>
> **Scalars** are physical quantities that have no associated direction and can be described by a positive or negative number, or even zero. Scalar quantities follow the usual laws of algebra, and most scalar quantities have units. Mass, time, temperature, and length are all scalars.

## Vectors

> [!sec]- Read Vectors
> represent physical quantities that have magnitude and direction. Vectors are identified by a symbolic name which will be typeset in bold like r or F to indicate its vector nature. The primary vector quantity you will encounter in statics will be force, but moment and position are also important vectors. Computations involving vectors must always consider the directionality of each term and follow the rules of vector algebra as described in this chapter.
>
> You can visualize a vector as an arrow pointing in a particular direction. The tip is the pointed end and the tail the trailing end. The tip and tail of a vector define a line of action. A line of action can be thought of as an invisible string along which a vector can slide. Sliding a vector along its line of action does not change its magnitude or its direction. Sliding a vector can be a handy way to simplify vector problems.
>
> ![[c80-003.webp|508]]
>
> *Figure 2.1.1 Vector Definitions*
>
> The standard notation for a vector uses the vector’s name in bold font, or an arrow or bar above the vector’s name. All three of these notations mean the same thing.
>
> F =⃗F = ¯F = a vector named F
>
> Most printed works including this book will use the bold symbol to indicate vectors, but for handwritten work, you and your instructor will use the bar or arrow notation.
>
> Force vectors acting on physical objects have a point of application, which is the point where the force is applied. Other vectors, such as moment vectors, are free vectors, which means that the point of application is not significant. Free vectors can be moved freely to any location as long as the magnitude and direction are maintained.
>
> The vector’s magnitude is a positive real number including units which describes the ‘strength’ or ‘intensity’ of the vector. Graphically a vector’s magnitude is represented by the length of its vector arrow, and symbolically by enclosing the vector’s symbol with vertical bars. This is the same notation as for the absolute value of a number. The absolute value of a number and the magnitude of a vector can both be thought of as a distance from the origin, so the notation is appropriate. By convention the magnitude of a vector is also indicated by the same letter as the vector, but in non-bold font.
>
> F = |F| = the magnitude of vector F
>
> By itself, a vector’s magnitude is a scalar quantity, but it makes no sense to speak of a vector with a negative magnitude so vector magnitudes are always positive or zero. Multiplying a vector by -1 produces a vector with the same magnitude but pointing in the opposite direction.
>
> Vector directions are described with respect to a coordinate system. A coordinate system is an arbitrary reference system used to establish the origin and the primary directions. Distances are usually measured from the origin, and directions from a primary or reference direction. You are probably familiar with the Cartesian coordinate system with mutually perpendicular x, y and z axes and the origin at their intersection point.
>
> Another way of describing a vector’s direction is to specify its orientation and sense. Orientation is the angle the vector’s line of action makes with a specified reference direction, and sense defines the direction the vector points along its line of action. A vector with a positive sense points towards the positive end of the reference axis and vice-versa. A vector representing an object’s weight has a vertical reference direction and a downward sense or negative sense, for example.
>
> A third way to represent a vector is with a unit vector multiplied by a scalar component. Unit vectors (which we’ll learn about in Section 2.5) are vectors with a magnitude of one (unitless), and scalar components are signed values with units. Together, they fully define a vector quantity; the unit vector specifies the direction of its line of action, and the scalar component specifies its magnitude and sense. The scalar component “scales” the unit vector.
>
> Be careful not to confuse scalar components, which can be positive or negative, with vector magnitudes, which are always positive.
>
> Vectors are either constant or vary as a function of time, position, or something else. For example, if a force varies with time according to the function F(t) = (10 N/s)t, where t is the time in seconds, then the force will be 0 N at t = 0 s and increase by 10 N each second thereafter.

## 2.2 One-Dimensional Vectors

> [!sec]- Read 2.2
> ![[c80-004.webp|508]]
>
> The simplest vector calculations involve one-dimensional vectors. With onedimensional vectors, vector arithmetic is the same as ordinary arithmetic.
>
> By definition, one-dimensional vectors all act along a single line. The line they share is called the line of action, but note that vectors that act along a line may point towards either end.
>
> If we place a coordinate axis along the line of action and give vectors that point towards the positive end positive values equal to their magnitudes, and give vectors that point the other way negative values, then the vectors add, subtract and multiply by constants just like ordinary numbers along the number line. The resulting sign indicates the direction of the result. Note that, by convention, the labeled end of an axis is the positive end.
>
> #### 2.2.1 Vector Addition
>
> Adding multiple vectors together finds the resultant vector. Resultant vectors can be thought of as the sum of or combination of two or more vectors.
>
> To find the resultant vector R of two one-dimensional vectors A and B you can use the tip-to-tail technique in Figure 2.1.1 below. In the tip-to-tail technique, you slide vector B until its tail is at the tip of A, and the vector from the tail of A to the tip of B is the resultant R. Note that vector addition is commutative: the resultant R is the same whether you add A to B or B to A.
>
> ![[c80-005.webp|508]]
>
> *Figure 2.2.1 One Dimensional Vector Addition*
>
> #### 2.2.2 Vector Subtraction
>
> The easiest way to handle vector subtraction is to add the negative of the vector you are subtracting to the other vector. In this way, you can still use the tip-totail technique after flipping the vector you are subtracting.
>
> A −B = A + (−B) (2.2.1)
>
> ![[c80-006.webp|508]]
>
> #### 2.2.3 Vector Multiplication by a Scalar
>
> Multiplying or dividing a vector by a scalar changes the vector’s magnitude but maintains its original line of action. In other words, multiplying a vector by a scalar ”scales” the vector.
>
> One common transformation is to find the negative of a vector. To find the negative of vector A, we multiply it by -1; in equation form
>
> Spatially, the effect of multiplying a vector by −1, is to reverse it end for end. The magnitude and line of action stay the same, but the sense reverses, so now the arrowhead points in the opposite direction. When multiplying vector components by −1, simply flip the +/- sign of each term to flip the direction of the vector.

## 2.3 2D Coordinate Systems & Vectors

> [!sec]- Read 2.3
> ![[c80-007.webp|508]]
>
> ![[c80-008.webp|508]]
>
> A coordinate system provides a reference frame to describe a system we want to analyze. Although there are many different coordinate systems that can be used, selecting an appropriate one will make a problem easier to solve.
>
> In statics, we use orthogonal coordinate systems, where orthogonal means “perpendicular.” The advantage of orthogonal coordinate systems is that the coordinate directions are all perpendicular and, therefore, independent. The intersection of the coordinate axes is called the origin, and measurements are made from there. Both points and vectors are described with a set of numbers called the coordinates. For points in space, the coordinates specify the distance you must travel in each of the coordinate directions to get from the origin to the point in question. Together, the coordinates can be thought of as specifying a position vector, a vector from the origin directly to the point. The position vector gives the magnitude and direction needed to travel directly from the origin to the point.
>
> In the case of force vectors, the coordinates are the scalar components of the force in each of the coordinate directions. These components locate the tip of the vector and they can be interpreted as the fraction of the total force which acts in each of the coordinate directions.
>
> Three coordinate directions are needed to map our real three-dimensional world but in this section we will start with two, simpler, two-dimensional orthogonal systems: rectangular and polar coordinates, and the tools to convert from one to the other.
>
> #### 2.3.1 Rectangular Coordinates
>
> The most important coordinate system is the Cartesian system, which was named after the French mathematician René Descartes. In two dimensions the coordinate axes are straight lines rotated 90° apart named x, and y.
>
> In most cases, the x axis is horizontal and points to the right, and the y axis points vertically upward, however, we are free to rotate or translate this entire coordinate system if we like. It is usually mathematically advantageous to establish the origin at a convenient point to make measurements from, and to align one of the coordinate axes with a major feature of the problem.
>
> Points are specified as an ordered pair of coordinate values separated by a comma and enclosed in parentheses, P = (x, y).
>
> ![[c80-009.webp|508]]
>
> *Figure 2.3.1 Cartesian Coordinate System*
>
> Similarly, forces and other vectors will be specified with an ordered pair of scalar components enclosed by angle brackets,
>
> #### 2.3.2 Polar Coordinates
>
> The polar coordinate system is an alternate orthogonal system which is useful in some situations. In this system, a point is specified by its distance r from the origin, and an angle θ measured counter-clockwise from a reference direction – usually the positive x axis. Polar coordinates are useful if we know more about distances and angles from a central point. Examples of systems that would use polar coordinates would be tower cranes to build skyscrapers, robotic arm motion, and radar systems.
>
> In this text, points in polar coordinates will be specified as an ordered pair of values separated by a semicolon and enclosed in parentheses
>
> ![[c80-010.webp|508]]
>
> *Figure 2.3.2 Polar Coordinate System*
>
> #### 2.3.3 Coordinate Transformation
>
> You should be able to translate points from one coordinate system to the other whenever necessary. The relation between (x, y) coordinates and (r; θ) coordinates are illustrated in the diagram and right-triangle trigonometry is all that is needed to convert from one representation to the other.
>
> Luckily, it is quite easy to translate points between the rectangular (x, y) and polar (r; θ) coordinate systems using right-triangle trigonometry. As you move point P around the figure below, you can see how the two coordinate types are related.
>
> ![[c80-011.webp|508]]
>
> *Figure 2.3.3 Coordinate Transformation*
>
> **Rectangular To Polar for points (Given:** x and, y).
>
> ![[c80-012.webp|93]]
>
> x2 + y2 (2.3.1)
>
> P = (r ; θ) (2.3.3)
>
> ![[c80-013.webp|508]]
>
> Take care when using the inverse tangent function on your calculator. Calculator angles are always in the first or fourth quadrant, and you may need to add or subtract 180° to the calculator angle to locate the point in the correct quadrant.
>
> **Polar to Rectangular for points (Given:** r and, θ).
>
> x = r cos θ (2.3.4) y = r sin θ (2.3.5) P = (x, y) (2.3.6)
>
> **Rectangular To Polar for forces (Given: rectangular components).** If you are working with forces rather than distances, the process is exactly the same but triangle is labeled differently. The hypotenuse of the triangle is the magnitude of the vector, and sides of the right triangle are the scalar components of the force, so for vector A y (2.3.7)
>
> ![[c80-014.webp|110]]
>
> A = (A ; θ) (2.3.9)
>
> Polar to Rectangular for forces (Given: magnitude and direction).
>
> Ax = A cos θ (2.3.10) Ay = A sin θ (2.3.11) A = ⟨Ax, Ay⟩= A⟨cos θ, sin θ⟩ (2.3.12)
>
> ![[c80-015.webp|508]]
>
> You must be careful here and use some common sense. The −30◦angle your calculator gives you in this problem is incorrect because point P is in the second quadrant, but your calculator doesn’t know this. It can’t tell whether the argument of tan−1(−0.577) is negative because the x was negative or because the y was negative, so it must make an assumption and in this case it is wrong.
>
> ![[c80-016.webp|508]]
>
> The arctan function on calculators will always return values in the first and fourth quadrant. If, by inspection of the x and the y coordinates, you see that the point is in the second or third quadrant, you must add or subtract 180◦to the calculator’s answer. So in this problem, θ is really −30◦+ 180◦. After making this adjustment, the location of P in polar coordinates is:
>
> **Solution 2** . Most scientific calculators include handy polar-torectangular and rectangular-to-polar functions that can save you time and help you avoid errors. Perhaps you should google your calculator model to find out if yours does and learn how to use it?
>
> **Solution 1** . Given: The magnitude of force F = 200 N, and from the diagram we see that the direction of F is 30◦counter-clockwise from the negative x axis. Letting θ = 30◦we can find the components of F with right triangle trigonometry.
>
> Since the force points down and to the left into the third quadrant, these values are actually negative, and the signs must be applied manually. After making this adjustment, the location of F expressed in rectangular
>
> ![[c80-017.webp|508]]
>
> **Solution 2** . If you would prefer not to apply the negative signs by hand, you can convert the 30◦to an angle measured from the positive x axis and let your calculator takes care of the signs. You may use either θ = 30◦± 180◦. For θ = −150◦
>
> Although this approach is mathematically correct, experience has shown that it can lead to errors and we recommend that when you work with right triangles, use angles between zero and 90◦, and apply signs manually as required by the physical situation.

## 2.4 3D Coordinate Systems & Vectors

> [!sec]- Read 2.4
> ![[c80-018.webp|508]]
>
> In this section we will discuss four methods to specify points and vectors in three-dimensional space.
>
> The most commonly used method is an extension of two-dimensional rectangular coordinates to three-dimensions. Alternately, points and vectors in three dimensions can be specified in terms of direction cosines, or using spherical or cylindrical coordinate systems. These will be discussed in the following sections.
>
> You will often need to convert from one representation to another. Good visualization skills are helpful here.
>
> #### 2.4.1 Rectangular Coordinates
>
> We can extend the two-dimensional Cartesian coordinate system into three di- mensions easily by adding a z axis perpendicular to the two-dimensional Cartesian plane. The notation is similar to the notation used for two-dimensional vectors. Points and forces are expressed as ordered triples of rectangular coordinates following the same notation used previously.
>
> For nearly all three-dimensional problems, you will need the rectangular x, y, and z locations of points in space and components of vectors before proceeding with the computations. If you are given the components upfront, then you are set to move forward, but otherwise, you will need to transform one coordinate system into rectangular coordinates.
>
> ![[c80-019.webp|508]]
>
> *Figure 2.4.1 Three-Dimensional Rectangular Coordinates*
>
> ![[c80-020.webp|508]]
>
> The answers to the questions above, like so many in life, are ”It depends.” If you are simply summing the forces of a system, you typically can select any perpendicular axes you wish, but for systems involving any cross-product relationships (like the rotational moments you’ll learn about in Chapter 4), we need to use a standard orientation. In mathematics and engineering, the default is a right-handed coordinate system, where the coordinate axes are oriented according to the right-hand rule shown in the figure.
>
> To apply the right-hand rule, orient your thumb and first two fingers at right angles to each other and align them with three coordinate axes. Starting with your thumb, name the axes in alphabetical order x-y-z. In mathematical terms, when we cross the x-axis into the y-axis, we need to get the direction of the z-axis.
>
> *Figure 2.4.3 Right-handed coordinate system.*
>
> #### 2.4.2 Direction Cosine Angles
>
> The direction of a vector in two-dimensional systems could be expressed clearly with a single angle measured from a reference axis, but adding an additional dimension means that one angle is no longer enough.
>
> One way to define the direction of a three-dimensional vector is by using direction cosine angles, also commonly known as coordinate direction angles. The direction cosine angles are the angles between the positive x, y, and z axes to a given vector and are traditionally named θx, θy, and θz. Threedimensional vectors, components, and angles are often diﬀicult to visualize because they do not commonly lie in the Cartesian planes.
>
> ![[c80-021.webp|508]]
>
> *Figure 2.4.4 Direction Cosine Angles*
>
> We can relate the components of a vector to its direction cosine angles using the following equations.
>
> ![[c80-022.webp|346]]
>
> |A| (2.4.1)
>
> These cosine relationships come from the red, green, and blue right triangles shown in Figure 2.4.4, where the side adjacent to each angle is the component and the hypotenuse is the full vector. Note that the component in the numerator of each direction cosine equation is positive or negative as defined by the coordinate system, and the vector magnitude in the denominator is always positive.
>
> From these equations, we can conclude that:
>
> - Direction cosines are signed value between -1 and 1.
>
> - Direction cosine angles must always be between 0◦and 180◦or
>
> - Any direction cosine angle greater than 90◦indicates a negative component along that respective axis. Spatially this is because all direction cosine angles are measured from the positive side of each axis. Mathematically this is because the cosine of any angle between 90 and 180 degrees is numerically negative.
>
> ![[c80-023.webp|508]]
>
> ![[c80-024.webp|508]]
>
> Since the direction cosine angles are measured from the positive x, y, and z axes, the negative component of Fy means that θy > 90◦, while both θx and θz are less than 90◦as their components are positive.
>
> #### 2.4.3 Spherical Coordinates
>
> In spherical coordinates, points are specified with these three coordinates
>
> - r, the radial distance from the origin to the point in space. This can also be thought of as the magnitude of a position vector r pointing from the origin to the point in space.
>
> - θ, the azimuthal angle, measured counter-clockwise from the positive x axis to the projection of the vector onto the xy plane, and
>
> - ϕ, the polar angle from the z axis to the vector.
>
> Other vectors are specified similarly by using the magnitude of the vector to define the radius of the sphere in appropriate units.
>
> ![[c80-025.webp|508]]
>
> *Figure 2.4.6 Spherical Coordinate System*
>
> When the two given spherical angles are defined in the manner shown here, the rectangular components of the vector A = (A ; θ ; ϕ) are found thus:
>
> A′ = A sin ϕ (2.4.2) Az = A cos ϕ (2.4.3) Ax = A′ cos θ = A sin ϕ cos θ (2.4.4) Ay = A′ sin θ = A sin ϕ sin θ (2.4.5)
>
> Reflect on the equations above. Can you think through the process of how they were derived? The generalized steps are as follows. First, draw an accurate sketch of the given information and define the right triangles related to both θ and ϕ. Then use trig identities on the right triangle involving the vector, the z axis and angle ϕ to find Az, and A′, the projection of A onto the xy plane. Finally, use trig identities on the right triangle involving vector A′ and θ to find the remaining components of A.
>
> ![[c80-026.webp|508]]
>
> **Solution** . To represent F in spherical coordinates, we must find the radial distance r, the azimuthal angle θ, and the polar angle ϕ. Coordinate r is simply the magnitude of force F. Since the three components of F are perpendicular, we can apply the Pythagorean Theorem to find it.
>
> Azimuthal angle θ measures the angle between the x axis and the projection of F onto the xy plane, Fzy. Using a right triangle with sides Fx, Fy, and Fxy, we can find θ using the inverse tangent of the ratio of the opposite to adjacent sides.
>
> ![[c80-027.webp|508]]
>
> This angle is negative because it is measured clockwise from the positive x axis, opposite the standard CCW direction. The polar angle ϕ is measured down from the +z axis to the vector F. We can find it using a right triangle with sides F, Fz, and Fxy. Note that ϕ is the same as the direction cosine angle θz.
>
> Also notice that the azimuthal angle θ is smaller than the direction cosine angle θx, since θ is in the xy plane, but θx is a 3D angle from the x axis to the vector F.
>
> #### 2.4.4 Cylindrical Coordinates
>
> The cylindrical coordinate system is seldom used in statics, however, it is useful in certain geometries. Cylindrical coordinates extend two-dimensional polar coordinates by adding a z coordinate indicating the distance above or below the xy plane.
>
> Points and vectors are specified with these three cylindrical coordinates.
>
> - r, the radius of the cylinder. This is the distance from the origin to the projection of the tip of the vector onto the xy plane, or equivalently the magnitude of the component of the vector in the x-y plane.
>
> - θ, the azimuthal angle, measured counter-clockwise from the positive x axis to the projection of the vector onto the xy plane
>
> - z, the vertical height of the vector tip, or equivalently the magnitude of the z component.
>
> ![[c80-028.webp|508]]
>
> *Figure 2.4.9 Cylindrical Coordinate System*
>
> Unfortunately, not all problems give the angles θ and ϕ as defined here; so you will need to find them from the given angles in other situations.
>
> You can use the interactive diagram in this section to practice visualizing and finding the components of a vector in all of these coordinate systems. You should be able to find the x, y, and z coordinates given direction angles, spherical or cylindrical coordinates, and vice-versa.
>
> ![[c80-029.webp|508]]
>
> **Solution** . To represent F in cylindrical coordinates, we must find the radial distance, r, the azimuthal angle, θ, and the axial coordinate, z. In cylindrical coordinates, r is the radius of the cylinder rather than the radius of the enclosing sphere. r is the projection of F onto the xy plane, Fxy, and can be found by applying the Pythagorean Theorem to the x and y components of F.
>
> The azimuthal angle θ is the same in both cylindrical and spherical coordinates. It measures the angle between the x axis and the projection of F onto the xy plane. θ can be found using a right triangle in the xy plane with sides Fx and Fy.
>
> ![[c80-030.webp|508]]

## 2.5 Unit Vectors

> [!sec]- Read 2.5
> ![[c80-031.webp|508]]
>
> A unit vector is a vector with a magnitude of one and no units. As such, a unit vector represents a pure direction. By convention, a unit vector is indicated by a hat over a vector symbol. This may sound like a new concept, but it’s a simple one, directly related to the unit circle, the Pythagorean Theorem, and the definitions of sine and cosine.
>
> #### 2.5.1 Cartesian Unit Vectors
>
> A unit vector can point in any direction, but because they occur so frequently the unit vectors in each of the three Cartesian coordinate directions are given their own symbols, which are:
>
> - i, for the unit vector pointing in the x direction,
>
> - j, for the unit vector pointing in the y direction, and
>
> - k, for the unit vector pointing in the z direction..
>
> ![[c80-032.webp|508]]
>
> *Figure 2.5.1 Unit Vector Interactive*
>
> Applying the Pythagorean Theorem to the triangle gives the equation for a unit circle cos2 θ + sin2 θ = 12
>
> No matter what angle a unit vector makes with the x axis, cos θ and sin θ are its scalar components. This relation assumes that the angle θ is measured from the x axis, if it is measured from the y axis the sine and cosine functions reverse, with sin θ defining the horizontal component and the cos θ defining the vertical component.
>
> The x and y components of a point on the unit circle are also the scalar components of ˆF, so
>
> ![[c80-033.webp|77]]
>
> =⇒ˆF = ⟨cos θ, sin θ⟩.
>
> ![[c80-034.webp|636]]
>
> #### 2.5.2 Relation between Vectors and Unit Vectors
>
> that amount. For example, when a unit vector pointing to the right is multiplied by 100 N the result is a 100 N vector pointing to the right. When a unit vector pointing up is multiplied by −50 N, the negative magnitude flips the direction of the unit vector and the result is a 50 N vector pointing down.
>
> To emphasize that unit vectors are pure direction, recall that vectors consist of both a magnitude and direction, so when we divide a vector by its own magnitude we are just left with direction.
>
> *Figure 2.5.2 Unit Vectors*
>
> ![[c80-035.webp|508]]
>
> #### 2.5.3 Force Vectors from Position Vectors
>
> Unit vectors are generally the best approach when working with forces and distances in three dimensions.
>
> For example, when the locations of two points on the line of action of a force are known, the unit vector of the line of action can be found and used to determine the components of the force acting along that line. This can be accomplished as follows, where A and B are points on the line of action.
>
> 1. Use the problem geometry to find AB, the displacement vector from point A to point B.
>
> You can either subtract the coordinates of the starting point A from the coordinates of the destination point B, or, write the displacements directly by noting the change in the x, y, and z coordinates when moving from A to B.
>
> ![[c80-036.webp|316]]
>
> ![[c80-037.webp|200]]
>
> The result is the same with either method.
>
> 2. Find the distance between point A and point B using the Pythagorean Theorem. This distance is also the magnitude of AB or |AB|.
>
> ![[c80-038.webp|237]]
>
> 3. Find d AB, the unit vector from A to B, by dividing vector AB by its magnitude. This is a unitless vector with a magnitude of 1 which points from A to B.
>
> ![[c80-039.webp|164]]
>
> 4. Finally, multiply the magnitude of the force by the unit vector d AB to get force FAB.
>
> ![[c80-040.webp|197]]
>
> The interactive below can be used to visualize the displacement vector and its unit vector, and practice this procedure.
>
> ![[c80-041.webp|508]]
>
> *Figure 2.5.4 Unit Vectors in Space*
>
> ![[c80-042.webp|508]]
>
> Given the properties of unit vectors, there are some conceptual checks you can make after computing unit vector components which can prevent subsequent errors.
>
> - The signs of unit vector components need to match the signs of the original position vector. A unit vector has the same line of action and sense as the position vector but is scaled down to one unit in magnitude.
>
> - Components of a unit vector must be between -1 and 1. If the magnitude of a unit vector is one, then it is impossible for it to have rectangular components larger than one.
>
> #### 2.5.4 Unit Vectors and Direction Cosines
>
> If you look closely at the right side of equation (2.4.1), you will see that each equation consists of a component divided by the total vector magnitude. These are the same equations just used to find unit vectors. Thus, the cosine of each direction cosine angle collectively also computes the components of the unit vector; hence we can write an equation for ˆA, i.e. , the unit vector along A.
>
> ˆA = cos θx i + cos θy j + cos θz k
>
> Combining the Pythagorean Theorem with our knowledge of unit vectors and direction cosine angles gives this result: if you know two of the three direction cosine angles you can manipulate the following equation to find the third.
>
> cos2 θx + cos2 θy + cos2 θz = 1 (2.5.3)

## 2.6 Vector Addition

> [!sec]- Read 2.6
> ![[c80-043.webp|508]]
>
> ![[c80-044.webp|636]]
>
> In this section we will look at several different methods of vector addition. Vectors being added together are called the components, and the sum of the components is called the resultant vector.
>
> These different methods are tools for your statics toolbox. They give you multiple different ways to think about vector addition and to approach a problem. Your goal should be to learn to use them all and to identify which approach will be the easiest to use in a given situation.
>
> #### 2.6.1 Triangle Rule of Vector Addition
>
> All methods of vector addition are ultimately based on the tip-to-tail method discussed in a one-dimensional context in Subsection 2.2.1. There are two ways to draw or visualize adding vectors in two or three dimensions, the Triangle Rule and Parallelogram Rule. Both are equivalent.
>
> Place both vectors’ tails at the origin, then complete a parallelogram with lines parallel to each vector through the tip of the other. The resultant is equal to the diagonal from the tails to the opposite corner.
>
> The interactive below shows two forces A and B pulling on a particle at the origin, and the appropriate diagram for the triangle or parallelogram rule. Both approaches produce the same resultant force R as expected.
>
> *Figure 2.6.1 Vector Addition Methods*
>
> #### 2.6.2 Graphical Vector Addition
>
> Graphical vector addition involves drawing a scaled diagram using either the parallelogram or triangle rule, and then measuring the magnitudes and directions from the diagram. Graphical solutions work well enough for two-dimensional problems where all the vectors live in the same plane and can be drawn on a sheet of paper, but are not very useful for three-dimensional problems unless you use technology.
>
> If you carefully draw the triangle accurately to scale and use a protractor and ruler you can measure the magnitude and direction of the resultant. However, your answer will only be as precise as your diagram and your ability to read your tools. If you use technology such as GeoGebra or a CAD program to make the diagram, your answer will be precise. The interactive in Figure 2.6.1 may be useful for this.
>
> Even though the graphical approach has limitations, it is worth your attention because it provides a good way to visualize the effects of multiple forces, to quickly estimate ballpark answers, and to visualize the diagrams you need to use alternate methods to follow.
>
> #### 2.6.3 Trigonometric Vector Addition
>
> You can get a precise answer from the triangle or parallelogram rule by
>
> 1. drawing a quick diagram using either rule,
>
> 2. identifying three known sides or angles,
>
> 3. using trigonometry to solve for the unknown sides and angles.
>
> The trigonometric tools you will need are found in Appendix B. Using triangle-based geometry to solve vector problems is a quick and powerful tool, but includes the following limitations:
>
> - There are only three sides in a triangle; thus vectors can only be added two at a time. If you need to add three or more vectors using this method, you must add the first two, then add the third to that sum and so on.
>
> - If you fail to draw the correct vector triangle or identify the known sides and angles, you will not find the correct answer.
>
> - The trigonometric functions produce scalar values. You can use them to find the magnitudes the angles between vectors, but the results are not, by themselves, vectors.
>
> When you need to find the resultant of more than two vectors, it is generally best to use the algebraic methods described below.
>
> #### 2.6.4 Orthogonal Components
>
> Any arbitrary two-dimensional vector F can be broken into two component vectors which are the sides of a parallelogram having F as its diagonal. The process of finding components of a vector in particular directions is called vector resolution. While a vector can be resolved into components in any two directions, it’s generally most useful to resolve them into rectangular or orthogonal components, where the parallelogram is a rectangle and the components are perpendicular.
>
> There are an infinite number of possible rectangles to choose from, so each vector has an infinite number of sets of orthogonal components. However, the most important set occurs when the sides of the rectangle are parallel to the x and y axes. These orthogonal components are given x and y subscripts indicate that they’re aligned with the coordinate axes. For vector F,
>
> F = Fx + Fy = Fx i + Fy j, (2.6.1)
>
> where Fx and Fy are the scalar components of F. The advantage of this choice of components is that vector calculations can be replaced with ordinary algebric calculation on scalar values for each orthogonal direction.
>
> Alternately, you may rotate the coordinate system to any other convenient angle, and find the components in the directions of the rotated coordinate axes x′ and y′. In either case, the vector is the sum of the rectangular components
>
> F = Fx + Fy = Fx′ + Fy′. (2.6.2)
>
> The interactive below can help you visualize the relationship between a vector and its components in both the x-y and x′-y′ directions.
>
> ![[c80-045.webp|534]]
>
> *Figure 2.6.2 Orthogonal Components*
>
> #### 2.6.5 Algebraic Addition of Components
>
> While the parallelogram rule and the graphical and trigonometric methods are useful tools for visualizing and finding the sum of two vectors, they are not particularly suited for adding more than two vectors or working in three dimensions.
>
> Consider vector R which is the sum of several vectors A, B, C and perhaps more. Vectors A, B and C are the components of R, and the R is the resultant of A,B and C.
>
> It is easy enough to say that R = A + B + C, but how can we calculate R? You could draw the vectors arranged tip-to-tail and then use the triangle rule to add the first two components, then use it again to add the third component to that sum, and so forth until all the components have been added. The final sum is the resultant, R. The process gets progressively more tedious the more components there are to sum.
>
> This section introduces an alternate method to add multiple vectors which is straightforward, eﬀicient and robust. This is called algebraic method, because the vector addition is replaced with a process of algebraic addition of scalar components. The algebraic technique works equally well for two and threedimensional vectors, and for summing any number of vectors.
>
> To find the sum of multiple vectors using the algebraic method:
>
> 1. Find the scalar components of each component vector in the x and y directions using the P to R procedure described in Subsection 2.3.3.
>
> 2. Algebraically sum the scalar components in each coordinate direction. The scalar components will be positive if they point right or up, negative if they point left or down. These sums are the scalar components of the resultant.
>
> 3. Resolve the resultant’s components to find the magnitude and direction of the resultant vector using the R to P procedure described in Subsection 2.3.3.
>
> The resultant FR is the simply the algebraic sum of the components in each coordinate direction.
>
> FR = ΣFx i + ΣFy j + ΣFz k or in bracket notation
>
> This process is illustrated in the following interactive diagram and in the next example.
>
> ![[c80-046.webp|508]]
>
> *Figure 2.6.3 Vector addition by summing rectangular components.*
>
> Vector A = 200 N∠45◦counter-clockwise from the x axis, and vector B = 300 N∠70◦counter-clockwise from the y axis. Find the resultant R = A + B by addition of scalar components.
>
> Use the given information to draw a sketch of the situation. By imagining or sketching the parallelogram rule, it should be apparent that the resultant vector points up and to the left.
>
> This answer indicates that the resultant points down and to the left, which is odd because the parallelogram rule shows that the resultant should point up and to the left. This occurs because the calculator always returns angles in the first or fourth quadrant for tan−1. To get the actual direction of the resultant, add 180◦to the calculator result.
>
> ![[c80-047.webp|508]]
>
> The process for adding three-dimensional vectors is exactly the same, except that the z component is included as well. This interactive allows you to input the three-dimensional vector components of forces A and B and view the resultant force R which is the sum of A and B.
>
> ![[c80-048.webp|508]]
>
> *Figure 2.6.5 Vector Addition in Three Dimensions*
>
> #### 2.6.6 Vector Subtraction
>
> Like one-dimensional vector subtraction, the easiest way to handle two-dimensional vector subtraction is by taking the negative of a vector followed by vector addition. Multiplying a vector by -1 preserves its magnitude but flips its direction, which has the effect of changing the sign of the scalar components.
>
> A −B = A + (−B)
>
> After negating the second vector you can choose any technique you prefer for vector addition.

## 2.7 Dot Products

> [!sec]- Read 2.7
> ![[c80-049.webp|508]]
>
> ![[c80-050.webp|508]]
>
> Unlike ordinary algebra where there is only one way to multiply numbers, there are two distinct vector multiplication operations: dot product and the cross product. Alternately, the first is referred to as the scalar product because its result is a scalar, and the second as the vector product because its result is a vector. The dot product and its applications will be discussed in this section and the cross product in the next.
>
> #### 2.7.1 Calculation of the Dot product
>
> For two vectors A = ⟨Ax, Ay, Az⟩and B = ⟨Bx, By, Bz⟩, the dot product multiplication is computed by summing the products of the components.
>
> It can be shown that an alternate, equivalent method to compute the dot product is
>
> A · B = |A||B| cos θ = A B cos θ (2.7.2)
>
> where θ in the equation is the angle between the two vectors and |A| and |B| are the magnitudes of A and B.
>
> We can conclude from the second equation that the dot product of two perpendicular vectors is zero, because cos 90◦= 0, and that the dot product of two parallel vectors equals the product of their magnitudes.
>
> When dotting unit vectors that have a magnitude of one, the dot products of a unit vector with itself is one and the dot product two perpendicular unit vectors is zero, so for i, j, and k we have i · i = 1 j · i = 0 k · i = 0 i · j = 0 j · j = 1 k · j = 0 i · k = 0 j · k = 0 k · k = 1
>
> Dot products are commutative, associative and distributive:
>
> 1. Commutative. The order does not matter.
>
> A · B = B · A (2.7.3)
>
> 2. Associative. It does not matter whether you multiply a scalar value C by the final dot product, or either of the individual vectors, you will still get the same answer.
>
> C (A · B) = (C A) · B = A · (C B) (2.7.4)
>
> 3. Distributive. If you are dotting one vector A with the sum of two more (B+C), you can either add B+C first, or dot A by both and add the final
>
> A · (B + C) = (A · B) + (A · C) (2.7.5)
>
> Dot products can be used to compute the magnitude of a vector, determine the angle between two vectors, and find the rectangular component or projection of a vector in a specified direction. These applications will be discussed in the following sections.
>
> #### 2.7.2 Magnitude of a Vector
>
> Dot products can be used to find vector magnitudes. When a vector is dotted with itself using (2.7.1), the result is the square of the magnitude of the vector. (Recall that |A| and A are alternate notations for the magnitude of vector A.)
>
> A · A = |A|2 = A2. (2.7.6)
>
> The proof is trivial. By the definition of the dot product (2.7.1) and the Pythagorean theorem:
>
> ![[c80-051.webp|141]]
>
> Taking the square root of each side gives the magnitude of A
>
> A · A = A = |A|. (2.7.7)
>
> The result is similar for three-dimensional vectors.
>
> ![[c80-052.webp|508]]
>
> ![[c80-053.webp|508]]
>
> #### 2.7.3 Angle between Two Vectors
>
> A second application of the dot product is to find the angle between two vectors. Equation (2.7.2) provides the procedure.
>
> ![[c80-054.webp|122]]
>
> |A||B| (2.7.8)
>
> ![[c80-055.webp|508]]
>
> ![[c80-056.webp|508]]
>
> ![[c80-057.webp|508]]
>
> #### 2.7.4 Vector Projection
>
> The dot product is used to find the projection of one vector onto another. You can think of a projection of B on A as a vector the length of the shadow of B on the line of action of A when the sun is directly above A. More precisely, the projection of B onto A produces the rectangular component of B in the direction parallel to A. This is one side of a rectangle aligned with A, having B as its diagonal.
>
> This is illustrated in Figure 2.7.4, where u is the projection of B onto A, or alternately u is the rectangular component of B in the direction of A.
>
> In this text we will use the symbols
>
> - projA B to mean the vector projection of B on A
>
> - | projA B| to mean the magnitude of the vector projection, a positive or zero-valued scalar, and
>
> - ∥projA B∥to mean the scalar projection. This value represents the component of B in the A direction, and can have a positive, zero, or negative value.
>
> As we have mentioned before, the magnitude of a vector is its length and is always positive or zero, while a scalar component is a signed value that can be positive or negative. When a scalar component is multiplied by a unit vector the result is a vector in that direction when the scalar component is positive, or 180◦opposite when the scalar component is negative.
>
> ![[c80-058.webp|508]]
>
> *Figure 2.7.4 Vector projection in two dimensions.*
>
> The interactive shows that the projection is the adjacent side of a right triangle with B as the hypotenuse. From the definition of the dot product (2.7.2)
>
> A · B = A(B cos θ) = A ∥projA B∥, (2.7.9)
>
> where B cos θ is the scalar component of the projection. So, the dot product of A and B gives us the projection of B onto A times the magnitude of A. This value will be positive when θ < 90◦, negative when θ > 90◦, and zero when the vectors are perpendicular because of the properties of the cosine function.
>
> So, to find the scalar value of the projection of B onto A we divide by the magnitude of A.
>
> ∥projA B∥= A · B
>
> ![[c80-059.webp|55]]
>
> A · B = ˆA · B (2.7.10)
>
> ![[c80-060.webp|86]]
>
> A is the unit vector in the direction of A. If you want the vector projection of B onto A, as opposed to the scalar projection we just found, multiply the scalar projection by the unit vector ˆA.
>
> ![[c80-061.webp|50]]
>
> projA B = ∥projA B∥ˆA =
>
> ˆA (2.7.11)
>
> Similarly, the vector projection of A onto B is projB A = ∥projB A∥ˆB =
>
> ![[c80-062.webp|50]]
>
> ˆB (2.7.12)
>
> The spatial interpretation of the results the scalar projection ∥projA B∥is
>
> - Positive values mean that A and B are generally in the same direction.
>
> - Negative values mean that A and B are generally in opposite directions.
>
> - Zero means that A and B are perpendicular.
>
> - Magnitude smaller than B This is the most common answer. This means that the vectors are neither parallel nor perpendicular.
>
> - Magnitude equal to B means that the vectors point in the same direction, and all of B acts in the direction of A.
>
> - Magnitude larger than B This answer is impossible. Check your algebra; you might have forgotten to divide by the magnitude of A.
>
> ![[c80-063.webp|508]]
>
> *Figure 2.7.5 Vector projections in three dimensions.*
>
> #### 2.7.5 Perpendicular Components
>
> The final application of dot products is to find the component of one vector perpendicular to another.
>
> ![[c80-064.webp|512]]
>
> To find the component of B perpendicular to A, first find the vector projection of B on A, then subtract that from B. What remains is the perpendicular component.
>
> *Figure 2.7.6 Perpendicular and parallel components of B.*
>
> A cable pulls with tension T = ⟨−50, 80, 40⟩N on a 0.4 m long anchor AB embedded in a concrete wall. The anchor lies in the xy plane at an angle α = 30◦from the x axis.
>
> ![[c80-065.webp|508]]
>
> **Solution** . When you know the magnitudes and angle between two vectors, it is easiest to use the second dot product equation (2.7.2), but in this case it will be easier to find the components of AB and use (2.7.1).
>
> ![[c80-066.webp|508]]
>
> **Solution 1** . Recall from Subsection 2.7.4 that the scalar projection is the scalar component of one vector in the direction of another, in other words, how much of one vector is parallel to another. This is one of the most direct and practical applications of the dot product.
>
> ![[c80-067.webp|508]]
>
> **Solution** . The vector projection is the scalar projection value multiplied by a unit direction vector to turn it a vector. So we multiply the scalar projection with the unit vector of d AB to compute the vector projection of T onto AB.
>
> **Solution** . Recall that a two-dimensional vector can be represented by the sum of two perpendicular components. In the same way, a right triangle can be represented by a vector along the hypotenuse equal to the sum of the two right-triangle sides.
>
> Thus, any vector can be divided into two vectors parallel and perpendicular to another line. The vector projection projAB T, from Part (d), is the portion of T parallel to AB. So the sum of T can be expressed as the parallel and perpendicular terms:
>
> ![[c80-068.webp|508]]

## 2.8 Cross Products

> [!sec]- Read 2.8
> ![[c80-069.webp|508]]
>
> The vector cross product is a multipliation operation applied to two vectors which produces a third mutually perpendicular vector as a result. It’s sometimes called the vector product to emphasize this and to distinguish it from the dot product which produces a scalar result. The × symbol is used to indicate this operation.
>
> Cross products are used in mechanics to find the moment of a force about a point.
>
> ![[c80-070.webp|508]]
>
> *Figure 2.8.1 Direction of a cross product.*
>
> The cross product is a vector multiplication process defined by
>
> A × B = A B sin θ ˆu. (2.8.1)
>
> The result is a vector mutually perpendicular to both with a sense determined by the right-hand rule. If A and B are in the xy plane, this is
>
> The operation is not commutative, in fact reversing the order introduces a negative sign.
>
> A × B = −B × A.
>
> The magnitude of the cross product is the product of the perpendicular component of A with the magnitude of B,. This is the area of the parallelogram formed by vectors A and B. The magnitude of the cross product is zero if A and B are parallel, and it is maximum when they are perpendicular. The magnitude of the cross product of two perpendicular unit vectors is one.
>
> Notice that the cross product equation are similar to the dot product, except that sin is used rather than cos and the product includes a unit vector ˆu making the result a vector. This unit vector ˆu is simple to find in a two-dimensional problem as it will always be perpendicular to the page, but for three-dimensional cross products a vector determinant is used, as discussed in Subsection 2.8.3.
>
> #### 2.8.1 Direction of the Vector Cross Product
>
> The direction of a cross product is determined by the right-hand rule. There are two ways to apply the right-hand rule, the three-finger method, and the point-and-curl method. You don’t need both, but you will need to master at least one to find the direction of cross products.
>
> The three-finger method uses the fact that your extended index finger, middle finger, and thumb are all roughly mutually perpendicular. If you align your index finger with the first vector and your middle finger with the second, then your thumb will point in the direction of the cross product. Alternately, if you align your thumb with the first vector and your index finger with the second, your middle finger will point in the direction of the cross-product.
>
> ![[c80-071.webp|508]]
>
> *Figure 2.8.2 Right-hand rule using three fingers.*
>
> The point-and-curl method involves placing your right hand flat with your fingertips pointing in the direction of the the first vector. Then rotate your hand until the second vector is can curl your fingers around your thumb. In this position, your thumb defines the direction of the cross product.
>
> ![[c80-072.webp|508]]
>
> *Figure 2.8.3 Right-hand rule using the point-and-curl technique.*
>
> #### 2.8.2 Cross Product of Unit Vectors
>
> The Figure 2.8.4(a) demonstrates how you apply these techniques to find the cross product of i×j. Assuming the x axis points right and the y axis points up, the cross product points in the positive z direction. Recalling that the magnitude of the cross product of two peperpedicular unit vectors is one, we conclude that
>
> ![[c80-073.webp|510]]
>
> *Figure 2.8.4 Crossing i into j to get k.*
>
> Similarly, the cross products of the other pairs of vectors are:
>
> i × i = 0 i × j = k i × k = −j j × i = −k j × j = 0 j × k = i k × i = j k × j = −i k × k = 0
>
> ![[c80-074.webp|179]]
>
> ![[c80-075.webp|305]]
>
> An alternate way to remember this is to use the cross-product circle shown. For example when you cross i with j you are going in the positive (counter-clockwise) direction around the blue inner circle and thus the answer is +k. But when you cross j into i you go in the negative (clockwise) direction around the circle and thus get a −k. Remember that the order of cross products matter. If you put the vectors in the wrong order you will introduce a sign error. Figure 2.8.5 Unit vector cross product circle.
>
> If you have any negative unit vectors it is easiest to pull out the negative signs before you take the cross product, like the following.
>
> −j × i = (−1) (j × i) = (−1)(−k) = +k
>
> #### 2.8.3 Cross Product of Arbitrary Vectors
>
> The cross product of two arbitrary three-dimensional vectors can be calculated by evaluating the determinant of this 3 × 3 matrix.
>
> ![[c80-076.webp|140]]
>
> Here, the first row contains the unit vectors, the second row contains the components of A, and the third row, the components of B. The determinant of this 3 × 3 matrix is evaluated using the method of cofactors, as follows k. (2.8.4)
>
> ![[c80-077.webp|298]]
>
> Each term contains a 2 × 2 determinant which is evaluated with the formula
>
> = ad −bc. (2.8.5)
>
> After simplifying, the resulting formula for a three-dimensional cross product is
>
> In practice, the easiest way to remember this equation is to use the augmented determinant below, where the first two columns have been copied and placed after the determinant. The cross product is then calculated by adding the product of the red diagonals and subtracting the product of blue diagonals. The result is identical to (2.8.6).
>
> ![[c80-078.webp|508]]
>
> *Figure 2.8.6 Augmented determinant*
>
> In two dimensions, vectors A and B have no z components, so (2.8.6) reduces to
>
> ![[c80-079.webp|392]]
>
> This equation produces the same result as equation (2.8.1) and you may use it if it is more convenient.
>
> ![[c80-080.webp|508]]
>
> The direction of the cross product is determined by applying the righthand rule. With the right hand, rotating A towards B we find that our thumb points into the xy plane, so the direction of ˆu is −k.
>
> ![[c80-081.webp|508]]
>
> **Solution 2** . In this solution we will use (2.8.7). First, establish a coordinate system with the origin P and with the x axis aligned with A, then find the rectangular components and apply the cross product equation.
>
> ![[c80-082.webp|508]]
>
> Find the cross product of A = ⟨2, 4, −1⟩m and B = ⟨10, 25, 20⟩N. Here, we are crossing a distance A and with a force B. This calculation is equivalent to finding the moment about a point P caused by force B acting distance A from P. You will learn about moments in Chapter 4.
>
> **Solution 1** . To solve, set up the augmented determinant and evaluate it by adding the left-to-right diagonals and subtracting the right-to-left diagonals using equation (2.8.6).
>
> Thus, the force B creates a three-dimensional rotational moment equal to ⟨105, −50, 10⟩N·m. Solution 2. Calculating three-dimensional cross products by hand is tedious and error-prone. Whenever you can, you should use technology to do the grunt work for you and focus on the meaning of the results. In this solution, we will use an embedded Sage calculator to calculate the cross product. This same calculator can be used to do other problems.
>
> ![[c80-083.webp|508]]
>
> . A and B are defined in the first two lines, and A.cross\_product(B) is the expression to be evaluated. Click Evaluate to see the result. You’ll have to work out the correct units for yourself.

## 2.9 Exercises (Ch. 2)

> [!sec]- Read 2.9
> ![[c80-084.webp|239]]
>
> ![[c80-085.webp|107]]

> [!pagefoot]
> [[80 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
