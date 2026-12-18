---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 188
page: "source"
field: "stats"
title: "188 Continuous Random Variables"
pdf_pages: [303, 346]
tags: ["oc/ch188", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 188"]]})
```

> [!tabs]
> **Source** [[188 Simple Notes|Simple]] [[188 Trainers|Trainers]] [[188 Derivations|Derivs]] [[188 Flashcards|Flashcards]] [[188 Practice Questions|Questions]] [[188 Exam Paper|Paper]] [[188 Definitions|Defs]] [[188 Equations|Eqns]] [[187 Source Notes|◀ 187]] [[189 Source Notes|189 ▶]]

# 188 · Continuous Random Variables

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 188, "strip": true})
```

> [!hero] Chapter 188 · Source Notes
> Verbatim text of OpenStax, *Introductory Statistics 2e* (Illowsky and Dean). CC BY 4.0. Access for free at openstax.org. Book pages 303–346 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 188, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 188})
```

> [!toc]- Contents · 11 sections
> [[#Introduction|Introduction]] [[#Chapter Objectives|Chapter Objectives]] [[#5.2 The Uniform Distribution|5.2]] [[#5.3 The Exponential Distribution|5.3]] [[#5.4 Continuous Distribution|5.4]] [[#Continuous Distribution Class Time:|Continuous Distribution Class Time:]] [[#Key Terms|Key Terms]] [[#Chapter Review|Chapter Review]] [[#Practice|Practice]] [[#Homework|Homework]] [[#References|References]]

## Introduction

> [!sec]- Read Introduction
> ![[c188-001.webp|720]]

## Chapter Objectives

> [!sec]- Read Chapter Objectives
> By the end of this chapter, the student should be able to:
>
> Recognize and understand continuous probability density functions in general. Recognize the uniform probability distribution and apply it appropriately. Recognize the exponential probability distribution and apply it appropriately.
>
> ![[c188-002.webp|153]]
>
> Continuous random variables have many applications. Baseball batting averages, IQ scores, the length of time a long distance telephone call lasts, the amount of money a person carries, the length of time a computer chip lasts, and SAT scores are just a few. The field of reliability depends on a variety of continuous random variables.
>
> ![[c188-003.webp|585]]
>
> The values of discrete and continuous random variables can be ambiguous. For example, if X is equal to the number of miles (to the nearest mile) you drive to work, then X is a discrete random variable. You count the miles. If X is the distance you drive to work, then you measure values of X and X is a continuous random variable. For a second example, if X is equal to the number of books in a backpack, then X is a discrete random variable. If X is the weight of a book, then X is a continuous random variable because weights are measured. How the random variable is defined is very important.
>
> #### Properties of Continuous Probability Distributions
>
> The graph of a continuous probability distribution is a curve. Probability is represented by area under the curve.
>
> The curve is called the probability density function (abbreviated as pdf). We use the symbol f(x) to represent the curve. f(x) is the function that corresponds to the graph; we use the density function f(x) to draw the graph of the probability distribution.
>
> **Area under the curve** is given by a different function called the cumulative distribution function (abbreviated as cdf). The cumulative distribution function is used to evaluate probability as area.
>
> - The outcomes are measured, not counted.
>
> - The entire area under the curve and above the x-axis is equal to one.
>
> - Probability is found for intervals of x values rather than for individual x values.
>
> - P(c < x < d) is the probability that the random variable X is in the interval between the values c and d. P(c < x < d) is the area under the curve, above the x-axis, to the right of c and the left of d.
>
> - P(x = c) = 0 The probability that x takes on any single individual value is zero. The area below the curve, above the x-axis, and between x = c and x = c has no width, and therefore no area (area = 0). Since the probability is equal to the area, the probability is also zero.
>
> - P(c < x < d) is the same as P(c ≤ x ≤ d) because probability is equal to area.
>
> We will find the area that represents probability by using geometry, formulas, technology, or probability tables. In general, calculus is needed to find the area under the curve for many probability density functions. When we use formulas to find the area in this textbook, the formulas were found by using the techniques of integral calculus. However, because most students taking this course have not studied calculus, we will not be using calculus in this textbook.
>
> There are many continuous probability distributions. When using a continuous probability distribution to model probability, the distribution used is selected to model and fit the particular situation in the best way.
>
> In this chapter and the next, we will study the uniform distribution, the exponential distribution, and the normal distribution. The following graphs illustrate these distributions.
>
> ![[c188-004.webp|295]]
>
> ![[c188-005.webp|551]]
>
> ![[c188-006.webp|574]]
>
> *Figure 5.4 The graph shows the Standard Normal Distribution with the area between x = 1 and x = 2 shaded to represent the probability that the value of the random variable X is in the interval between one and two. 5.1 Continuous Probability Functions*
>
> We begin by defining a continuous probability density function. We use the function notation f(x). Intermediate algebra may have been your first formal introduction to functions. In the study of probability, the functions we study are special. We define the function f(x) so that the area between it and the x-axis is equal to a probability. Since the maximum probability is one, the maximum area is also one. For continuous probability distributions, PROBABILITY = AREA.
>
> ![[c188-007.webp|82]]
>
> Consider the function f(x) = for 0 ≤ x ≤ 20. x = a real number. The graph of f(x) = is a horizontal line. However, since
>
> 0 ≤ x ≤ 20, f(x) is restricted to the portion between x = 0 and x = 20, inclusive.
>
> ![[c188-008.webp|283]]
>
> f(x) = for 0 ≤ x ≤ 20.
>
> The graph of f(x) = is a horizontal line segment when 0 ≤ x ≤ 20.
>
> The area between f(x) = where 0 ≤ x ≤ 20 and the x-axis is the area of a rectangle with base = 20 and height = .
>
> ![[c188-009.webp|280]]
>
> Suppose we want to find the area between f(x) = and the x-axis where 0 < x < 2.
>
> ![[c188-010.webp|585]]
>
> The area corresponds to a probability. The probability that x is between zero and two is 0.1, which can be written mathematically as P(0 < x < 2) = P(x < 2) = 0.1.
>
> Suppose we want to find the area between f(x) = and the x-axis where 4 < x < 15.
>
> ![[c188-011.webp|281]]
>
> ![[c188-012.webp|199]]
>
> The area corresponds to the probability P(4 < x < 15) = 0.55.
>
> Suppose we want to find P(x = 15). On an x-y graph, x = 15 is a vertical line. A vertical line has no width (or zero width). Therefore, P(x = 15) = (base)(height) = (0) = 0
>
> ![[c188-013.webp|281]]
>
> P(X ≤ x), which can also be written as P(X < x) for continuous distributions, is called the cumulative distribution function or CDF. Notice the "less than or equal to" symbol. We can also use the CDF to calculate P(X > x). The CDF gives "area to the left" and P(X > x) gives "area to the right." We calculate P(X > x) for continuous distributions as follows: P(X > x) = 1 – P (X < x).
>
> ![[c188-014.webp|274]]
>
> Label the graph with f(x) and x. Scale the x and y axes with the maximum x and y values. f(x) = , 0 ≤ x ≤ 20.
>
> To calculate the probability that x is between two values, look at the following graph. Shade the region between x = 2.3 and x = 12.7. Then calculate the shaded area of a rectangle.
>
> ![[c188-015.webp|274]]
>
> ![[c188-016.webp|314]]
>
> ![[c188-017.webp|585]]

## 5.2 The Uniform Distribution

> [!sec]- Read 5.2
> The uniform distribution is a continuous probability distribution and is concerned with events that are equally likely to occur. When working out problems that have a uniform distribution, be careful to note if the data is inclusive or exclusive of endpoints.
>
> ![[c188-018.webp|82]]
>
> The data in Table 5.1 are 55 smiling times, in seconds, of an eight-week-old baby.
>
> ![[c188-019.webp|404]]
>
> The sample mean = 11.65 and the sample standard deviation = 6.08.
>
> We will assume that the smiling times, in seconds, follow a uniform distribution between zero and 23 seconds, inclusive. This means that any smiling time from zero to and including 23 seconds is equally likely. The histogram that could be constructed from the sample is an empirical distribution that closely matches the theoretical uniform distribution.
>
> Let X = length, in seconds, of an eight-week-old baby's smile.
>
> The notation for the uniform distribution is
>
> X ~ U(a, b) where a = the lowest value of x and b = the highest value of x.
>
> The probability density function is f(x) = for a ≤ x ≤ b.
>
> For this example, x ~ U(0, 23) and f(x) = for 0 ≤ X ≤ 23.
>
> Formulas for the theoretical mean and standard deviation are
>
> ![[c188-020.webp|131]]
>
> For this problem, the theoretical mean and standard deviation are μ = = 11.50 seconds and σ = = 6.64 seconds.
>
> ![[c188-021.webp|54]]
>
> Notice that the theoretical mean and standard deviation are close to the sample mean and standard deviation in this example.
>
> ![[c188-022.webp|585]]
>
> The data that follow record the total weight, to the nearest pound, of fish caught by passengers on 35 different charter fishing boats on one summer day. The sample mean = 7.9 and the sample standard deviation = 4.33. The data follow a uniform distribution where all values between and including zero and 14 are equally likely. State the values of a and b. Write the distribution in proper notation, and calculate the theoretical mean and standard deviation.
>
> ![[c188-023.webp|82]]
>
> **Problem** a. Refer to Example 5.2. What is the probability that a randomly chosen eight-week-old baby smiles between two and 18 seconds?
>
> ![[c188-024.webp|271]]
>
> P(2 < x < 18) = (base)(height) = (18 – 2) = .
>
> **Problem** b. Find the 90th percentile for an eight-week-old baby's smiling time.
>
> **Solution** b. Ninety percent of the smiling times fall below the 90th percentile, k, so P(x < k) = 0.90.
>
> ![[c188-025.webp|106]]
>
> ![[c188-026.webp|278]]
>
> **Problem** c. Find the probability that a random eight-week-old baby smiles more than 12 seconds KNOWING that the baby smiles MORE THAN EIGHT SECONDS.
>
> **Solution** c. This probability question is a conditional. You are asked to find the probability that an eight-week-old baby smiles more than 12 seconds when you already know the baby has smiled for more than eight seconds.
>
> Find P(x > 12|x > 8) There are two ways to do the problem. For the first way, use the fact that this is a conditional and changes the sample space. The graph illustrates the new sample space. You already know the baby smiled more than eight seconds.
>
> ![[c188-027.webp|319]]
>
> **Write a new** f(x): f(x) = = for 8 < x < 23
>
> P(x > 12|x > 8) = (23 − 12) =
>
> **For the second way** , use the conditional formula from Probability Topics with the original distribution X ~ U (0, 23):
>
> For this problem, A is (x > 12) and B is (x > 8).
>
> ![[c188-028.webp|194]]
>
> So, P(x > 12|x > 8) =
>
> ![[c188-029.webp|424]]
>
> ![[c188-030.webp|585]]
>
> ![[c188-031.webp|82]]
>
> The amount of time, in minutes, that a person must wait for a bus is uniformly distributed between zero and 15 minutes, inclusive.
>
> **Problem** a. What is the probability that a person waits fewer than 12.5 minutes?
>
> b. On the average, how long must a person wait? Find the mean, μ, and the standard deviation, σ.
>
> c. Ninety percent of the time, the time a person must wait falls below what value?
>
> ![[c188-032.webp|585]]
>
> **Solution** a. Let X = the number of minutes a person must wait for a bus. a = 0 and b = 15. X ~ U(0, 15). Write the probability density function. f (x) = = for 0 ≤ x ≤ 15.
>
> Find P (x < 12.5). Draw a graph.
>
> The probability a person waits less than 12.5 minutes is 0.8333.
>
> ![[c188-033.webp|279]]
>
> b. μ = = = 7.5. On the average, a person must wait 7.5 minutes.
>
> ![[c188-034.webp|113]]
>
> σ = = 4.3. The Standard deviation is 4.3 minutes.
>
> c. Find the 90th percentile. Draw a graph. Let k = the 90th percentile.
>
> k is sometimes called a critical value.
>
> The 90th percentile is 13.5 minutes. Ninety percent of the time, a person must wait at most 13.5 minutes.
>
> ![[c188-035.webp|283]]
>
> ![[c188-036.webp|585]]
>
> c. Find the mean and the standard deviation. d. What is the probability that the duration of games for a team for a single season is between 480 and 500 hours? e. What is the 65th percentile for the duration of games for a team in a single season?
>
> ![[c188-037.webp|82]]
>
> Suppose the time it takes a nine-year old to eat a donut is between 0.5 and 4 minutes, inclusive. Let X = the time, in minutes, it takes a nine-year old child to eat a donut. Then X ~ U (0.5, 4).
>
> **Problem** a. The probability that a randomly selected nine-year old child eats a donut in at least two minutes is \_\_\_\_\_\_\_.
>
> b. Find the probability that a different nine-year old child eats a donut in more than two minutes given that the child has already been eating the donut for more than 1.5 minutes.
>
> The second question has a conditional probability. You are asked to find the probability that a nine-year old child eats a donut in more than two minutes given that the child has already been eating the donut for more than 1.5 minutes. Solve the problem two different ways (see Example 5.3). You must reduce the sample space. First way: Since you know the child has already been eating the donut for more than 1.5 minutes, you are no longer starting at a = 0.5 minutes. Your starting point is 1.5 minutes.
>
> Write a new f(x):
>
> f(x) = = for 1.5 ≤ x ≤ 4.
>
> Find P(x > 2|x > 1.5). Draw a graph.
>
> ![[c188-038.webp|273]]
>
> P(x > 2|x > 1.5) = (base)(new height) = (4 − 2)
>
> **Solution** a. 0.5714
>
> The probability that a nine-year old child eats a donut in more than two minutes given that the child has already been eating the donut for more than 1.5 minutes is .
>
> **Second way:** Draw the original graph for X ~ U (0.5, 4). Use the conditional formula
>
> ![[c188-039.webp|227]]
>
> P(x > 2|x > 1.5) =
>
> ![[c188-040.webp|585]]
>
> Suppose the time it takes a student to finish a quiz is uniformly distributed between six and 15 minutes, inclusive. Let X = the time, in minutes, it takes a student to finish a quiz. Then X ~ U (6, 15).
>
> Find the probability that a randomly selected student needs at least eight minutes to complete the quiz. Then find the probability that a different student needs at least eight minutes to finish the quiz given that she has already taken more than seven minutes.
>
> ![[c188-041.webp|82]]
>
> Ace Heating and Air Conditioning Service finds that the amount of time a repair tech needs to fix a furnace is uniformly distributed between 1.5 and four hours. Let x = the time needed to fix a furnace. Then x ~ U (1.5, 4).
>
> **Problem** a. Find the probability that a randomly selected furnace repair requires more than two hours. b. Find the probability that a randomly selected furnace repair requires less than three hours.
>
> c. Find the 30th percentile of furnace repair times. d. The longest 25% of furnace repair times take at least how long? (In other words: find the minimum time for the longest 25% of repair times.) What percentile does this represent? e. Find the mean and standard deviation a. To find f(x): f (x) = = so f(x) = 0.4
>
> P(x > 2) = (base)(height) = (4 – 2)(0.4) = 0.8 b. P(x < 3) = (base)(height) = (3 – 1.5)(0.4) = 0.6
>
> ![[c188-042.webp|547]]
>
> The graph of the rectangle showing the entire distribution would remain the same. However the graph should be shaded between x = 1.5 and x = 3. Note that the shaded area starts at x = 1.5 rather than at x = 0; since X ~ U (1.5, 4), x can not be less than 1.5.
>
> ![[c188-043.webp|288]]
>
> ![[c188-044.webp|549]]
>
> *Figure 5.20 Uniform Distribution between 1.5 and 4 with an area of 0.30 shaded to the left, representing the shortest 30% of repair times.*
>
> P (x < k) = 0.30 P(x < k) = (base)(height) = (k – 1.5)(0.4) 0.3 = (k – 1.5) (0.4); Solve to find k: 0.75 = k – 1.5, obtained by dividing both sides by 0.4 k = 2.25 , obtained by adding 1.5 to both sides The 30th percentile of repair times is 2.25 hours. 30% of repair times are 2.25 hours or less.
>
> ![[c188-045.webp|569]]
>
> P(x > k) = 0.25 P(x > k) = (base)(height) = (4 – k)(0.4) 0.25 = (4 – k)(0.4); Solve for k: 0.625 = 4 − k, obtained by dividing both sides by 0.4 −3.375 = −k, obtained by subtracting four from both sides: k = 3.375 The longest 25% of furnace repairs take at least 3.375 hours (3.375 hours or longer). Note: Since 25% of repair times are 3.375 hours or longer, that means that 75% of repair times are 3.375 hours or less. 3.375 hours is the 75th percentile of furnace repair times.
>
> ![[c188-046.webp|259]]
>
> ![[c188-047.webp|585]]
>
> The amount of time a service technician needs to change the oil in a car is uniformly distributed between 11 and 21 minutes. Let X = the time needed to change the oil on a car.

## 5.3 The Exponential Distribution

> [!sec]- Read 5.3
> The exponential distribution is often concerned with the amount of time until some specific event occurs. For example, the amount of time (beginning now) until an earthquake occurs has an exponential distribution. Other examples include the length, in minutes, of long distance business telephone calls, and the amount of time, in months, a car battery lasts. It can be shown, too, that the value of the change that you have in your pocket or purse approximately follows an exponential distribution.
>
> Values for an exponential random variable occur in the following way. There are fewer large values and more small values. For example, the amount of money customers spend in one trip to the supermarket follows an exponential distribution. There are more people who spend small amounts of money and fewer people who spend large amounts of money.
>
> Exponential distributions are commonly used in calculations of product reliability, or the length of time a product lasts.
>
> ![[c188-048.webp|82]]
>
> Let X = amount of time (in minutes) a postal clerk spends with their customer. The time is known to have an exponential distribution with the average amount of time equal to four minutes.
>
> X is a continuous random variable since time is measured. It is given that μ = 4 minutes. To do any calculations, you must know m, the decay parameter.
>
> . Therefore,
>
> The standard deviation, σ, is the same as the mean. μ = σ
>
> The distribution notation is X ~ Exp(m). Therefore, X ~ Exp(0.25).
>
> The probability density function is f(x) = me-mx. The number e = 2.71828182846... It is a number that is used often in mathematics. Scientific calculators have the key "ex." If you enter one for x, the calculator will display the value e.
>
> The curve is:
>
> f(x) = 0.25e–0.25x where x is at least zero and m = 0.25.
>
> For example, f(5) = 0.25e(-0.25)(5) = 0.072. The value 0.072 is the height of the curve when x = 5. In Example 5.8 below, you will learn how to find probabilities using the decay parameter.
>
> The graph is as follows:
>
> ![[c188-049.webp|284]]
>
> Notice the graph is a declining curve. When x = 0, f(x) = 0.25e(−0.25)(0) = (0.25)(1) = 0.25 = m. The maximum value on the y-axis is m.
>
> ![[c188-050.webp|585]]
>
> The amount of time spouses shop for anniversary cards can be modeled by an exponential distribution with the average amount of time equal to eight minutes. Write the distribution, state the probability density function, and graph the distribution.
>
> ![[c188-051.webp|82]]
>
> **Problem** a. Using the information in Example 5.7, find the probability that a clerk spends four to five minutes with a randomly selected customer.
>
> **Solution** a. Find P(4 < x < 5). The cumulative distribution function (CDF) gives the area to the left. P(x < x) = 1 – e–mx
>
> P(x < 5) = 1 – e(−0.25)(5) = 0.7135 and P(x < 4) = 1 – e(–0.25)(4) = 0.6321
>
> ![[c188-052.webp|278]]
>
> ![[c188-053.webp|585]]
>
> The probability that a postal clerk spends four to five minutes with a randomly selected customer is P(4 < x < 5) = P(x < 5) – P(x < 4) = 0.7135 − 0.6321 = 0.0814.
>
> ![[c188-054.webp|585]]
>
> **Problem** b. Half of all customers are finished within how long? (Find the 50th percentile)
>
> **Solution** b. Find the 50th percentile.
>
> ![[c188-055.webp|278]]
>
> P(x < k) = 0.50, k = 2.8 minutes (calculator or computer)
>
> Half of all customers are finished within 2.8 minutes.
>
> You can also do the calculation as follows:
>
> P(x < k) = 0.50 and P(x < k) = 1 –e–0.25k
>
> Therefore, 0.50 = 1 − e−0.25k and e−0.25k = 1 − 0.50 = 0.5
>
> Take natural logs: ln(e–0.25k) = ln(0.50). So, –0.25k = ln(0.50)
>
> Solve for k: minutes. The calculator simplifies the calculation for percentile k. See the following two
>
> ![[c188-056.webp|585]]
>
> ![[c188-057.webp|585]]
>
> **Problem** c. Which is larger, the mean or the median?
>
> **Solution** c. From part b, the median or 50th percentile is 2.8 minutes. The theoretical mean is four minutes. The mean is larger.
>
> ![[c188-058.webp|585]]
>
> The number of days ahead travelers purchase their airline tickets can be modeled by an exponential distribution with the average amount of time equal to 15 days. Find the probability that a traveler will purchase a ticket fewer than ten days in advance. How many days do half of all travelers wait?
>
> ![[c188-059.webp|585]]
>
> Have each class member count the change they have in their pocket or purse. Your instructor will record the amounts in dollars and cents. Construct a histogram of the data taken by the class. Use five intervals. Draw a smooth curve through the bars. The graph should look approximately exponential. Then calculate the mean.
>
> Draw the appropriate exponential graph. You should label the x– and y–axes, the decay rate, and the mean. Shade the area that represents the probability that one student has less than \$.40 in their pocket or purse. (Shade P(x < 0.40)).
>
> ![[c188-060.webp|82]]
>
> On the average, a certain computer part lasts ten years. The length of time the computer part lasts is exponentially distributed.
>
> **Problem** a. What is the probability that a computer part lasts more than 7 years?
>
> **Solution** a. Let x = the amount of time (in years) a computer part lasts. μ = 10 so
>
> Find P(x > 7). Draw the graph. P(x > 7) = 1 – P(x < 7).
>
> Since P(X < x) = 1 –e–mx then P(X > x) = 1 –(1 –e–mx) = e-mx
>
> P(x > 7) = e(–0.1)(7) = 0.4966. The probability that a computer part lasts more than seven years is 0.4966.
>
> ![[c188-061.webp|585]]
>
> ![[c188-062.webp|271]]
>
> **Problem** b. On the average, how long would five computer parts last if they are used one after another?
>
> **Solution** b. On the average, one computer part lasts ten years. Therefore, five computer parts, if they are used one right after the other would last, on the average, (5)(10) = 50 years.
>
> **Problem** c. Eighty percent of computer parts last at most how long?
>
> **Solution** c. Find the 80th percentile. Draw the graph. Let k = the 80th percentile.
>
> ![[c188-063.webp|271]]
>
> Solve for k: years
>
> Eighty percent of the computer parts last at most 16.1 years.
>
> ![[c188-064.webp|585]]
>
> **Problem** d. What is the probability that a computer part lasts between nine and 11 years?
>
> **Solution** d. Find P(9 < x < 11). Draw the graph.
>
> ![[c188-065.webp|271]]
>
> P(9 < x < 11) = P(x < 11) – P(x < 9) = (1 – e(–0.1)(11)) – (1 – e(–0.1)(9)) = 0.6671 – 0.5934 = 0.0737. The probability that a computer part lasts between nine and 11 years is 0.0737.
>
> ![[c188-066.webp|585]]
>
> ![[c188-067.webp|585]]
>
> On average, a pair of running shoes can last 18 months if used every day. The length of time running shoes last is exponentially distributed. What is the probability that a pair of running shoes last more than 15 months? On average, how long would six pairs of running shoes last if they are used one after the other? Eighty percent of running shoes last at most how long if used every day?
>
> ![[c188-068.webp|88]]
>
> Suppose that the length of a phone call, in minutes, is an exponential random variable with decay parameter . If another person arrives at a public telephone just before you, find the probability that you will have to wait more than five minutes. Let X = the length of a phone call, in minutes.
>
> **Problem** What is m, μ, and σ? The probability that you must wait more than five minutes is \_\_\_\_\_\_\_ .
>
> ![[c188-069.webp|63]]
>
> P(x > 5) = 0.6592
>
> ![[c188-070.webp|585]]
>
> ![[c188-071.webp|585]]
>
> ![[c188-072.webp|88]]
>
> The time spent waiting between events is often modeled using the exponential distribution. For example, suppose that an average of 30 customers per hour arrive at a store and the time between arrivals is exponentially distributed.
>
> **Problem** a. On average, how many minutes elapse between two successive arrivals? b. When the store first opens, how long on average does it take for three customers to arrive?
>
> c. After a customer arrives, find the probability that it takes less than one minute for the next customer to arrive. d. After a customer arrives, find the probability that it takes more than five minutes for the next customer to arrive. e. Seventy percent of the customers arrive within how many minutes of the previous customer?
>
> f. Is an exponential distribution reasonable for this situation?
>
> **Solution** a. Since we expect 30 customers to arrive per hour (60 minutes), we expect on average one customer to arrive every two minutes on average. b. Since one customer arrives every two minutes on average, it will take six minutes on average for three customers to arrive. c. Let X = the time between arrivals, in minutes. By part a, μ = 2, so m = = 0.5.
>
> Therefore, X ∼ Exp(0.5). The cumulative distribution function is P(X < x) = 1 – e(-0.5)(x). Therefore P(X < 1) = 1 – e(–0.5)(1) ≈ 0.3935.
>
> ![[c188-073.webp|562]]
>
> ![[c188-074.webp|271]]
>
> d. P(X > 5) = 1 – P(X < 5) = 1 – (1 – e(-0.50)(5)) = e–2.5 ≈ 0.0821.
>
> ![[c188-075.webp|281]]
>
> ![[c188-076.webp|562]]
>
> e. We want to solve 0.70 = P(X < x) for x.
>
> Substituting in the cumulative distribution function gives 0.70 = 1 – e–0.5x, so that e–0.5x = 0.30. Converting this to logarithmic form gives –0.5x = ln(0.30), or minutes.
>
> Thus, seventy percent of customers arrive within 2.41 minutes of the previous customer.
>
> You are finding the 70th percentile k so you can use the formula k = k = minutes f. This model assumes that a single customer arrives at a time, which may not be reasonable since people might shop in groups, leading to several customers arriving at the same time. It also assumes that the flow of customers does not change throughout the day, which is not valid if some times of the day are busier than others.
>
> ![[c188-077.webp|271]]
>
> ![[c188-078.webp|585]]
>
> Suppose that on a certain stretch of highway, cars pass at an average rate of five cars per minute. Assume that the duration of time between successive cars follows the exponential distribution.
>
> a. On average, how many seconds elapse between two successive cars? b. After a car passes by, how long on average will it take for another seven cars to pass by?
>
> c. Find the probability that after a car passes by, the next car will pass within the next 20 seconds. d. Find the probability that after a car passes by, the next car will not pass for at least another 15 seconds.
>
> #### Memorylessness of the Exponential Distribution
>
> In Example 5.7 recall that the amount of time between customers is exponentially distributed with a mean of two minutes (X ~ Exp (0.5)). Suppose that five minutes have elapsed since the last customer arrived. Since an unusually long amount of time has now elapsed, it would seem to be more likely for a customer to arrive within the next minute. With the exponential distribution, this is not the case–the additional time spent waiting for the next customer does not depend on how much time has already elapsed since the last customer. This is referred to as the memoryless property. Specifically, the memoryless property says that
>
> P (X > r + t | X > r) = P (X > t) for all r ≥ 0 and t ≥ 0
>
> For example, if five minutes have elapsed since the last customer arrived, then the probability that more than one minute will elapse before the next customer arrives is computed by using r = 5 and t = 1 in the foregoing equation.
>
> P(X > 5 + 1 | X > 5) = P(X > 1) = ≈ 0.6065.
>
> This is the same probability as that of waiting more than one minute for a customer to arrive after the previous arrival.
>
> The exponential distribution is often used to model the longevity of an electrical or mechanical device. In Example 5.9, the lifetime of a certain computer part has the exponential distribution with a mean of ten years (X ~ Exp(0.1)). The memoryless property says that knowledge of what has occurred in the past has no effect on future probabilities. In this case it means that an old part is not any more likely to break down at any particular time than a brand new part. In other words, the part stays as good as new until it suddenly breaks. For example, if the part has already lasted ten years, then the probability that it lasts another seven years is P(X > 17|X > 10) = P(X > 7) = 0.4966.
>
> ![[c188-079.webp|88]]
>
> Refer to Example 5.7 where the time a postal clerk spends with a customer has an exponential distribution with a mean of four minutes. Suppose a customer has spent four minutes with a postal clerk. What is the probability that the customer will spend at least an additional three minutes with the postal clerk?
>
> The decay parameter of X is m = = 0.25, so X ∼ Exp(0.25).
>
> The cumulative distribution function is P(X < x) = 1 – e–0.25x.
>
> We want to find P(X > 7|X > 4). The memoryless property says that P(X > 7|X > 4) = P (X > 3), so we just need to find the probability that a customer spends more than three minutes with a postal clerk.
>
> This is P(X > 3) = 1 – P (X < 3) = 1 – (1 – e–0.25⋅3) = e–0.75 ≈ 0.4724.
>
> ![[c188-080.webp|278]]
>
> ![[c188-081.webp|585]]
>
> ![[c188-082.webp|585]]
>
> Suppose that the longevity of a light bulb is exponential with a mean lifetime of eight years. If a bulb has already lasted 12 years, find the probability that it will last a total of over 19 years.
>
> #### Relationship between the Poisson and the Exponential Distribution
>
> There is an interesting relationship between the exponential distribution and the Poisson distribution. Suppose that the time that elapses between two successive events follows the exponential distribution with a mean of μ units of time. Also assume that these times are independent, meaning that the time between events is not affected by the times between previous events. If these assumptions hold, then the number of events per unit time follows a Poisson distribution with mean λ = 1/μ. Recall from the chapter on Discrete Random Variables that if X has the Poisson distribution with mean λ, then . Conversely, if the number of events per unit time follows a Poisson distribution, then the amount of time between events follows the exponential distribution. (k! = k\*(k–1\*)(k–2)\*(k–3)\*…3\*2\*1)
>
> ![[c188-083.webp|585]]
>
> ![[c188-084.webp|88]]
>
> At a police station in a large city, calls come in at an average rate of four calls per minute. Assume that the time that elapses from one call to the next has the exponential distribution. Take note that we are concerned only with the rate at which calls come in, and we are ignoring the time spent on the phone. We must also assume that the times spent between calls are independent. This means that a particularly long delay between two calls does not mean that there will be a shorter waiting period for the next call. We may then deduce that the total number of calls received during a time period has the Poisson distribution.
>
> **Problem** a. Find the average time between two successive calls. b. Find the probability that after a call is received, the next call occurs in less than ten seconds.
>
> c. Find the probability that exactly five calls occur within a minute. d. Find the probability that less than five calls occur within a minute. e. Find the probability that more than 40 calls occur in an eight-minute period.
>
> a. On average there are four calls occur per minute, so 15 seconds, or = 0.25 minutes occur between successive calls on average. b. Let T = time elapsed between calls. From part a, μ = 0.25, so m = = 4. Thus, T ∼ Exp(4).
>
> The cumulative distribution function is P(T < t) = 1 – e–4t. The probability that the next call occurs in less than ten seconds (ten seconds = 1/6 minute) is
>
> ![[c188-085.webp|180]]
>
> ![[c188-086.webp|437]]
>
> c. Let X = the number of calls per minute. As previously stated, the number of calls per minute has a Poisson distribution, with a mean of four calls per minute.
>
> ![[c188-087.webp|562]]
>
> d. Keep in mind that X must be a whole number, so P(X < 5) = P(X ≤ 4).
>
> To compute this, we could take P(X = 0) + P(X = 1) + P(X = 2) + P(X = 3) + P(X = 4). Using technology, we see that P(X ≤ 4) = 0.6288.
>
> ![[c188-088.webp|562]]
>
> e. Let Y = the number of calls that occur during an eight minute period.
>
> Since there is an average of four calls per minute, there is an average of (8)(4) = 32 calls during each eight minute period. Hence, Y ∼ Poisson(32). Therefore, P(Y > 40) = 1 – P (Y ≤ 40) = 1 – 0.9294 = 0.0707.
>
> ![[c188-089.webp|562]]
>
> ![[c188-090.webp|585]]
>
> a. Calculate the probability that there are at most 2 accidents occur in any given week. b. What is the probability that there is at least two weeks between any 2 accidents?

## 5.4 Continuous Distribution

> [!sec]- Read 5.4
> ![[c188-091.webp|720]]
>
> #### Stats Lab

## Continuous Distribution Class Time:

> [!sec]- Read Continuous Distribution Class Time:
> Student Learning Outcomes
>
> - The student will compare and contrast empirical data from a random number generator with the uniform distribution.
>
> **Collect the Data** Use a random number generator to generate 50 values between zero and one (inclusive). List them in Table 5.3. Round the numbers to four decimal places or set the calculator MODE to four places.
>
> 1. Complete the table.
>
> ![[c188-092.webp|81]]
>
> 2. Calculate the following: a. \_\_\_\_\_\_\_ b. s = \_\_\_\_\_\_\_ c. first quartile = \_\_\_\_\_\_\_ d. third quartile = \_\_\_\_\_\_\_ e. median = \_\_\_\_\_\_\_
>
> Organize the Data
>
> 1. Construct a histogram of the empirical data. Make eight bars.
>
> ![[c188-093.webp|376]]
>
> 2. Construct a histogram of the empirical data. Make five bars.
>
> ![[c188-094.webp|376]]
>
> Describe the Data
>
> 1. In two to three complete sentences, describe the shape of each graph. (Keep it simple. Does the graph go straight across, does it have a V shape, does it have a hump in the middle or at either end, and so on. One way to help you determine a shape is to draw a smooth curve roughly through the top of the bars.)
>
> 2. Describe how changing the number of bars might change the shape.
>
> Theoretical Distribution
>
> 1. In words, X = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_. 2. The theoretical distribution of X is X ~ U(0,1). 3. In theory, based upon the distribution X ~ U(0,1), complete the following. a. μ = \_\_\_\_\_\_ b. σ = \_\_\_\_\_\_ c. first quartile = \_\_\_\_\_\_ d. third quartile = \_\_\_\_\_\_ e. median = \_\_\_\_\_\_\_\_\_\_
>
> 4. Are the empirical values (the data) in the section titled Collect the Data close to the corresponding theoretical values? Why or why not?
>
> Plot the Data
>
> 1. Construct a box plot of the data. Be sure to use a ruler to scale accurately and draw straight edges. 2. Do you notice any potential outliers? If so, which values are they? Either way, justify your answer numerically. (Recall that any DATA that are less than Q1 – 1.5(IQR) or more than Q3 + 1.5(IQR) are potential outliers. IQR means interquartile range.)
>
> Compare the Data
>
> 1. For each of the following parts, use a complete sentence to comment on how the value obtained from the data compares to the theoretical value you expected from the distribution in the section titled Theoretical Distribution.
>
> a. minimum value: \_\_\_\_\_\_\_ b. first quartile: \_\_\_\_\_\_\_ c. median: \_\_\_\_\_\_\_ d. third quartile: \_\_\_\_\_\_\_ e. maximum value: \_\_\_\_\_\_\_ f. width of IQR: \_\_\_\_\_\_\_ g. overall shape: \_\_\_\_\_\_\_
>
> 2. Based on your comments in the section titled Collect the Data, how does the box plot fit or not fit what you would expect of the distribution in the section titled Theoretical Distribution?
>
> Discussion Question
>
> 1. Suppose that the number of values generated was 500, not 50. How would that affect what you would expect the empirical data to be and the shape of its graph to look like?
>
> ![[c188-095.webp|46]]

## Key Terms

> [!sec]- Read Key Terms
> **Conditional Probability** the likelihood that an event will occur given that another event has already occurred. decay parameter The decay parameter describes the rate at which probabilities decay to zero for increasing values of x. It is the value m in the probability density function f(x) = me(-mx) of an exponential random variable. It is also equal to m = , where μ is the mean of the random variable.
>
> **Exponential Distribution** a continuous random variable (RV) that appears when we are interested in the intervals of time between some random events, for example, the length of time between emergency arrivals at a hospital; the notation is X ~ Exp(m). The mean is μ = and the standard deviation is σ = . The probability density function is f(x)
>
> = me−mx, x ≥ 0 and the cumulative distribution function is P(X ≤ x) = 1 − e−mx. memoryless property For an exponential random variable X, the memoryless property is the statement that knowledge of what has occurred in the past has no effect on future probabilities. This means that the probability that X exceeds x + k, given that it has exceeded x, is the same as the probability that X would exceed k if we had no knowledge about it. In symbols we say that P(X > x + k|X > x) = P(X > k). Poisson distribution If there is a known average of λ events occurring per unit time, and these events are independent of each other, then the number of events X occurring in one unit of time has the Poisson distribution. The probability of k events occurring in one unit time is equal to .
>
> **Uniform Distribution** a continuous random variable (RV) that has equally likely outcomes over the domain, a < x < b.
>
> ![[c188-096.webp|65]]
>
> Notation: X ~ U(a,b). The mean is μ = and the standard deviation is . The probability density function is f(x) = for a < x < b or a ≤ x ≤ b. The cumulative distribution is P(X ≤ x) = .

## Chapter Review

> [!sec]- Read Chapter Review
> #### 5.1 Continuous Probability Functions
>
> The probability density function (pdf) is used to describe probabilities for continuous random variables. The area under the density curve between two points corresponds to the probability that the variable falls between those two values. In other words, the area under the density curve between points a and b is equal to P(a < x < b). The cumulative distribution function (cdf) gives the probability as an area. If X is a continuous random variable, the probability density function (pdf), f(x), is used to draw the graph of the probability distribution. The total area under the graph of f(x) is one. The area under the graph of f(x) and between values a and b gives the probability P(a < x < b).
>
> ![[c188-097.webp|431]]
>
> The cumulative distribution function (cdf) of X is defined by P (X ≤ x). It is a function of x that gives the probability that the random variable is less than or equal to x.
>
> #### 5.2 The Uniform Distribution
>
> If X has a uniform distribution where a < x < b or a ≤ x ≤ b, then X takes on values between a and b (may include a and b). All values x are equally likely. We write X ∼ U(a, b). The mean of X is . The standard deviation of X is
>
> ![[c188-098.webp|78]]
>
> . The probability density function of X is for a ≤ x ≤ b. The cumulative distribution function of X is P(X ≤ x) = . X is continuous.
>
> ![[c188-099.webp|46]]
>
> ![[c188-100.webp|286]]
>
> The probability P(c < X < d) may be found by computing the area under f(x), between c and d. Since the corresponding area is a rectangle, the area may be found simply by multiplying the width and the height.
>
> #### 5.3 The Exponential Distribution
>
> ![[c188-101.webp|71]]
>
> If X has an exponential distribution with mean μ, then the decay parameter is m = , and we write X ∼ Exp(m) where x ≥ 0 and m > 0 . The probability density function of X is f(x) = me-mx (or equivalently . The cumulative distribution function of X is P(X ≤ x) = 1 – e–mx.
>
> The exponential distribution has the memoryless property, which says that future probabilities do not depend on any past information. Mathematically, it says that P(X > x + k|X > x) = P(X > k).
>
> If T represents the waiting time between events, and if T ∼ Exp(λ), then the number of events X per unit time follows the
>
> Poisson distribution with mean λ. The probability density function of X is . This may be computed using a TI-83, 83+, 84, 84+ calculator with the command poissonpdf(λ, k). The cumulative distribution function P(X ≤ k) may be computed using the TI-83, 83+,84, 84+ calculator with the command poissoncdf(λ, k). Formula Review
>
> Uniform: X ~ U(a, b) where a < x < b
>
> ![[c188-102.webp|136]]
>
> #### 5.1 Continuous Probability Functions
>
> - pdf: for a ≤ x ≤ b
>
> - cdf: P(X ≤ x) =
>
> Probability density function (pdf) f(x):
>
> - mean µ =
>
> - f(x) ≥ 0
>
> - The total area under the curve f(x) is one.
>
> - standard deviation σ
>
> - P(c < X < d) = (d – c)
>
> Cumulative distribution function (cdf): P(X ≤ x)
>
> #### 5.3 The Exponential Distribution
>
> #### 5.2 The Uniform Distribution
>
> Exponential: X ~ Exp(m) where m = the decay parameter
>
> X = a real number between a and b (in some instances, X can take on the values a and b). a = smallest X; b = largest X
>
> - pdf: f(x) = me(–mx) where x ≥ 0 and m > 0
>
> - cdf: P(X ≤ x) = 1 – e(–mx)
>
> - mean µ =
>
> X ~ U (a, b)
>
> - standard deviation σ = µ
>
> The mean is
>
> - percentile k: k =
>
> ![[c188-103.webp|151]]
>
> - Additionally ◦ P(X > x) = e(–mx)
>
> The standard deviation is
>
> ◦ P(a < X < b) = e(–ma) – e(–mb)
>
> **Probability density function:** for
>
> - Memoryless Property: P(X > x + k|X > x) = P (X > k)
>
> **Area to the Left of x:** P(X < x) = (x – a)
>
> - Poisson probability: with mean λ
>
> **Area to the Right of x:** P(X > x) = (b – x)
>
> - k! = k\*(k-1)\*(k-2)\*(k-3)\*…3\*2\*1
>
> **Area Between c and d:** P(c < x < d) = (base)(height) = (d – c)

## Practice

> [!sec]- Read Practice
> #### 5.1 Continuous Probability Functions
>
> **1** . Which type of distribution does the graph illustrate?
>
> ![[c188-104.webp|46]]
>
> ![[c188-105.webp|275]]
>
> **2** . Which type of distribution does the graph illustrate?
>
> ![[c188-106.webp|254]]
>
> **3** . Which type of distribution does the graph illustrate?
>
> ![[c188-107.webp|270]]
>
> **4** . What does the shaded area represent? P(\_\_\_< x < \_\_\_)
>
> ![[c188-108.webp|274]]
>
> **5** . What does the shaded area represent? P(\_\_\_< x < \_\_\_)
>
> ![[c188-109.webp|46]]
>
> ![[c188-110.webp|254]]
>
> **6** . For a continuous probablity distribution, 0 ≤ x ≤ 15. What is P(x > 15)?
>
> **7** . What is the area under f(x) if the function is a continuous probability density function?
>
> **8** . For a continuous probability distribution, 0 ≤ x ≤ 10. What is P(x = 7)?
>
> **9** . A continuous probability function is restricted to the portion between x = 0 and 7. What is P(x = 10)?
>
> **10** . f(x) for a continuous probability function is , and the function is restricted to 0 ≤ x ≤ 5. What is P(x < 0)?
>
> **11** . f(x), a continuous probability function, is equal to , and the function is restricted to 0 ≤ x ≤ 12. What is P (0 < x
>
> **12** . Find the probability that x falls in the shaded area.
>
> ![[c188-111.webp|276]]
>
> **13** . Find the probability that x falls in the shaded area.
>
> ![[c188-112.webp|276]]
>
> **14** . Find the probability that x falls in the shaded area.
>
> ![[c188-113.webp|46]]
>
> ![[c188-114.webp|281]]
>
> **15** . f(x), a continuous probability function, is equal to and the function is restricted to 1 ≤ x ≤ 4. Describe
>
> #### 5.2 The Uniform Distribution
>
> Use the following information to answer the next ten questions. The data that follow are the square footage (in 1,000 feet squared) of 28 homes.
>
> ![[c188-115.webp|215]]
>
> The sample mean = 2.50 and the sample standard deviation = 0.8302.
>
> The distribution can be written as X ~ U(1.5, 4.5).
>
> **16** . What type of distribution is this?
>
> **17** . In this distribution, outcomes are equally likely. What does this mean?
>
> **18** . What is the height of f(x) for the continuous probability distribution?
>
> **19** . What are the constraints for the values of x?
>
> **20** . Graph P(2 < x < 3).
>
> **21** . What is P(2 < x < 3)?
>
> **22** . What is P(x < 3.5| x < 4)?
>
> **23** . What is P(x = 1.5)?
>
> **24** . What is the 90th percentile of square footage for homes?
>
> **25** . Find the probability that a randomly selected home has more than 3,000 square feet given that you already know the house has more than 2,000 square feet.
>
> Use the following information to answer the next eight exercises. A distribution is given as X ~ U(0, 12).
>
> **26** . What is a? What does it represent?
>
> **27** . What is b? What does it represent?
>
> **28** . What is the probability density function?
>
> **29** . What is the theoretical mean?
>
> ![[c188-116.webp|46]]
>
> **30** . What is the theoretical standard deviation?
>
> **31** . Draw the graph of the distribution for P(x > 9).
>
> **32** . Find P(x > 9).
>
> **33** . Find the 40th percentile.
>
> Use the following information to answer the next eleven exercises. The age of cars in the staff parking lot of a suburban college is uniformly distributed from six months (0.5 years) to 9.5 years.
>
> **34** . What is being measured here?
>
> **35** . In words, define the random variable X.
>
> **36** . Are the data discrete or continuous?
>
> **37** . The interval of values for x is \_\_\_\_\_\_.
>
> **38** . The distribution for X is \_\_\_\_\_\_.
>
> **39** . Write the probability density function.
>
> **40** . Graph the probability distribution. a. Sketch the graph of the probability distribution.
>
> ![[c188-117.webp|376]]
>
> b. Identify the following values:
>
> i. Lowest value for : \_\_\_\_\_\_\_ ii. Highest value for : \_\_\_\_\_\_\_ iii. Height of the rectangle: \_\_\_\_\_\_\_ iv. Label for x-axis (words): \_\_\_\_\_\_\_ v. Label for y-axis (words): \_\_\_\_\_\_\_
>
> **41** . Find the average age of the cars in the lot.
>
> **42** . Find the probability that a randomly chosen car in the lot was less than four years old. a. Sketch the graph, and shade the area of interest.
>
> ![[c188-118.webp|46]]
>
> ![[c188-119.webp|376]]
>
> b. Find the probability. P(x < 4) = \_\_\_\_\_\_\_
>
> **43** . Considering only the cars less than 7.5 years old, find the probability that a randomly chosen car in the lot was less than four years old.
>
> a. Sketch the graph, shade the area of interest.
>
> ![[c188-120.webp|376]]
>
> b. Find the probability. P(x < 4|x < 7.5) = \_\_\_\_\_\_\_
>
> **44** . What has changed in the previous two problems that made the solutions different?
>
> **45** . Find the third quartile of ages of cars in the lot. This means you will have to find the value such that , or 75%, of the cars are at most (less than or equal to) that age.
>
> a. Sketch the graph, and shade the area of interest.
>
> ![[c188-121.webp|376]]
>
> b. Find the value k such that P(x < k) = 0.75.
>
> ![[c188-122.webp|46]]
>
> c. The third quartile is \_\_\_\_\_\_\_
>
> #### 5.3 The Exponential Distribution
>
> Use the following information to answer the next ten exercises. A customer service representative must spend different amounts of time with each customer to resolve various concerns. The amount of time spent with each customer can be modeled by the following distribution: X ~ Exp(0.2)
>
> **46** . What type of distribution is this?
>
> **47** . Are outcomes equally likely in this distribution? Why or why not?
>
> **48** . What is m? What does it represent?
>
> **49** . What is the mean?
>
> **50** . What is the standard deviation?
>
> **51** . State the probability density function.
>
> **52** . Graph the distribution.
>
> **53** . Find P(2 < x < 10).
>
> **54** . Find P(x > 6).
>
> **55** . Find the 70th percentile.
>
> Use the following information to answer the next seven exercises. A distribution is given as X ~ Exp(0.75).
>
> **56** . What is m?
>
> **57** . What is the probability density function?
>
> **58** . What is the cumulative distribution function?
>
> **59** . Draw the distribution.
>
> **60** . Find P(x < 4).
>
> **61** . Find the 30th percentile.
>
> **62** . Find the median.
>
> **63** . Which is larger, the mean or the median?
>
> Use the following information to answer the next 16 exercises. Carbon-14 is a radioactive element with a half-life of about 5,730 years. Carbon-14 is said to decay exponentially. The decay rate is 0.000121. We start with one gram of carbon-14. We are interested in the time (years) it takes to decay carbon-14.
>
> **64** . What is being measured here?
>
> **65** . Are the data discrete or continuous?
>
> **66** . In words, define the random variable X.
>
> **67** . What is the decay rate (m)?
>
> **68** . The distribution for X is \_\_\_\_\_\_.
>
> **69** . Find the amount (percent of one gram) of carbon-14 lasting less than 5,730 years. This means, find P(x < 5,730). a. Sketch the graph, and shade the area of interest.
>
> ![[c188-123.webp|46]]
>
> ![[c188-124.webp|376]]
>
> b. Find the probability. P(x < 5,730) = \_\_\_\_\_\_\_\_\_\_
>
> **70** . Find the percentage of carbon-14 lasting longer than 10,000 years. a. Sketch the graph, and shade the area of interest.
>
> ![[c188-125.webp|376]]
>
> b. Find the probability. P(x > 10,000) = \_\_\_\_\_\_\_\_
>
> **71** . Thirty percent (30%) of carbon-14 will decay within how many years? a. Sketch the graph, and shade the area of interest.
>
> ![[c188-126.webp|376]]
>
> b. Find the value k such that P(x < k) = 0.30.
>
> ![[c188-127.webp|46]]

## Homework

> [!sec]- Read Homework
> #### 5.1 Continuous Probability Functions
>
> For each probability and percentile problem, draw the picture.
>
> **72** . Consider the following experiment. You are one of 100 people enlisted to take part in a study to determine the percent of nurses in America with an R.N. (registered nurse) degree. You ask nurses if they have an R.N. degree. The nurses answer “yes” or “no.” You then calculate the percentage of nurses with an R.N. degree. You give that percentage to your supervisor.
>
> a. What part of the experiment will yield discrete data? b. What part of the experiment will yield continuous data?
>
> **73** . When age is rounded to the nearest year, do the data stay continuous, or do they become discrete? Why?
>
> #### 5.2 The Uniform Distribution
>
> For each probability and percentile problem, draw the picture.
>
> **74** . Births are approximately uniformly distributed throughout the year. They can be said to follow a uniform distribution from 0 to 52 (spread of 52 weeks).
>
> a. X ~ \_\_\_\_\_\_\_\_\_ b. Graph the probability distribution.
>
> c. f(x) = \_\_\_\_\_\_\_\_\_ d. μ = \_\_\_\_\_\_\_\_\_ e. σ = \_\_\_\_\_\_\_\_\_ f. Find the probability that a person is born at the exact moment week 19 ends. That is, find P(x = 19) = \_\_\_\_\_\_\_\_\_ g. P(2 < x < 31) = \_\_\_\_\_\_\_\_\_ h. Find the probability that a person is born after week 40.
>
> i. P(12 < x|x < 28) = \_\_\_\_\_\_\_\_\_ j. Find the 70th percentile. k. Find the minimum for the upper quarter.
>
> **75** . A random number generator picks a number from one to nine in a uniform manner. a. X ~ \_\_\_\_\_\_\_\_\_ b. Graph the probability distribution.
>
> c. f(x) = \_\_\_\_\_\_\_\_\_ d. μ = \_\_\_\_\_\_\_\_\_ e. σ = \_\_\_\_\_\_\_\_\_ f. P(3.5 < x < 7.25) = \_\_\_\_\_\_\_\_\_ g. P(x > 5.67) h. P(x > 5|x > 3) = \_\_\_\_\_\_\_\_\_ i. Find the 90th percentile.
>
> **76** . According to a study by Dr. John McDougall of his live-in weight loss program, the people who follow his program lose between six and 15 pounds a month until they approach trim body weight. Let’s suppose that the weight loss is uniformly distributed. We are interested in the weight loss of a randomly selected individual following the program for one month.
>
> a. Define the random variable. X = \_\_\_\_\_\_\_\_\_ b. X ~ \_\_\_\_\_\_\_\_\_ c. Graph the probability distribution. d. f(x) = \_\_\_\_\_\_\_\_\_ e. μ = \_\_\_\_\_\_\_\_\_ f. σ = \_\_\_\_\_\_\_\_\_ g. Find the probability that the individual lost more than ten pounds in a month. h. Suppose it is known that the individual lost more than ten pounds in a month. Find the probability that he lost less than 12 pounds in the month. i. P(7 < x < 13|x > 9) = \_\_\_\_\_\_\_\_\_\_. State this in a probability question, similarly to parts g and h, draw the picture, and find the probability.
>
> **77** . A subway train arrives every eight minutes during rush hour. We are interested in the length of time a commuter must wait for a train to arrive. The time follows a uniform distribution.
>
> ![[c188-128.webp|46]]
>
> a. Define the random variable. X = \_\_\_\_\_\_\_ b. X ~ \_\_\_\_\_\_\_ c. Graph the probability distribution. d. f(x) = \_\_\_\_\_\_\_ e. μ = \_\_\_\_\_\_\_ f. σ = \_\_\_\_\_\_\_ g. Find the probability that the commuter waits less than one minute. h. Find the probability that the commuter waits between three and four minutes.
>
> i. Sixty percent of commuters wait more than how long for the train? State this in a probability question, similarly to parts g and h, draw the picture, and find the probability.
>
> **78** . The age of a first grader on September 1 at Garden Elementary School is uniformly distributed from 5.8 to 6.8 years. We randomly select one first grader from the class.
>
> a. Define the random variable. X = \_\_\_\_\_\_\_\_\_ b. X ~ \_\_\_\_\_\_\_\_\_ c. Graph the probability distribution. d. f(x) = \_\_\_\_\_\_\_\_\_ e. μ = \_\_\_\_\_\_\_\_\_ f. σ = \_\_\_\_\_\_\_\_\_ g. Find the probability that she is over 6.5 years old. h. Find the probability that she is between four and six years old.
>
> i. Find the 70th percentile for the age of first graders on September 1 at Garden Elementary School.
>
> Use the following information to answer the next three exercises. The Sky Train from the terminal to the rental–car and long–term parking center is supposed to arrive every eight minutes. The waiting times for the train are known to follow a uniform distribution.
>
> **79** . What is the average waiting time (in minutes)? a. zero b. two
>
> **80** . Find the 30th percentile for the waiting times (in minutes). a. two b. 2.4
>
> **81** . The probability of waiting more than seven minutes given a person has waited more than four minutes is? a. 0.125 b. 0.25
>
> **82** . The time (in minutes) until the next bus departs a major bus depot follows a distribution with f(x) = where x goes from 25 to 45 minutes.
>
> a. Define the random variable. X = \_\_\_\_\_\_\_\_ b. X ~ \_\_\_\_\_\_\_\_ c. Graph the probability distribution. d. The distribution is \_\_\_\_\_\_\_\_\_\_\_\_\_\_ (name of distribution). It is \_\_\_\_\_\_\_\_\_\_\_\_\_ (discrete or continuous). e. μ = \_\_\_\_\_\_\_\_ f. σ = \_\_\_\_\_\_\_\_ g. Find the probability that the time is at most 30 minutes. Sketch and label a graph of the distribution. Shade the area of interest. Write the answer in a probability statement. h. Find the probability that the time is between 30 and 40 minutes. Sketch and label a graph of the distribution.
>
> Shade the area of interest. Write the answer in a probability statement.
>
> ![[c188-129.webp|46]]
>
> i. P(25 < x < 55) = \_\_\_\_\_\_\_\_\_. State this in a probability statement, similarly to parts g and h, draw the picture, and find the probability. j. Find the 90th percentile. This means that 90% of the time, the time is less than \_\_\_\_\_ minutes. k. Find the 75th percentile. In a complete sentence, state what this means. (See part j.)
>
> l. Find the probability that the time is more than 40 minutes given (or knowing that) it is at least 30 minutes.
>
> **83** . Suppose that the value of a stock varies each day from \$16 to \$25 with a uniform distribution. a. Find the probability that the value of the stock is more than \$19. b. Find the probability that the value of the stock is between \$19 and \$22.
>
> c. Find the upper quartile - 25% of all days the stock is above what value? Draw the graph. d. Given that the stock is greater than \$18, find the probability that the stock is more than \$21.
>
> **84** . A fireworks show is designed so that the time between fireworks is between one and five seconds, and follows a uniform distribution.
>
> a. Find the average time between fireworks. b. Find probability that the time between fireworks is greater than four seconds.
>
> **85** . The number of miles driven by a truck driver falls between 300 and 700, and follows a uniform distribution. a. Find the probability that the truck driver goes more than 650 miles in a day. b. Find the probability that the truck drivers goes between 400 and 650 miles in a day.
>
> c. At least how many miles does the truck driver travel on the furthest 10% of days?
>
> #### 5.3 The Exponential Distribution
>
> **86** . Suppose that the length of phone calls, measured in minutes, is known to have an exponential distribution with the average length of a call equal to eight minutes.
>
> a. Define the random variable. X = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_. b. Is X continuous or discrete?
>
> c. X ~ \_\_\_\_\_\_\_\_ d. μ = \_\_\_\_\_\_\_\_ e. σ = \_\_\_\_\_\_\_\_ f. Draw a graph of the probability distribution. Label the axes. g. Find the probability that a phone call lasts less than nine minutes. h. Find the probability that a phone call lasts more than nine minutes.
>
> i. Find the probability that a phone call lasts between seven and nine minutes. j. If 25 phone calls are made one after another, on average, what would you expect the total to be? Why?
>
> **87** . Suppose that the useful life of a particular car battery, measured in months, decays with parameter 0.025. We are interested in the life of the battery.
>
> a. Define the random variable. X = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_. b. Is X continuous or discrete?
>
> c. X ~ \_\_\_\_\_\_\_\_ d. On average, how long would you expect one car battery to last? e. On average, how long would you expect nine car batteries to last, if they are used one after another?
>
> f. Find the probability that a car battery lasts more than 36 months. g. Seventy percent of the batteries last at least how long?
>
> **88** . At one point in time, the percent of persons (ages five and older) in each state who speak a language at home other than English is approximately exponentially distributed with a mean of 9.848. Suppose we randomly pick a state.
>
> a. Define the random variable. X = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_. b. Is X continuous or discrete?
>
> c. X ~ \_\_\_\_\_\_\_\_ d. μ = \_\_\_\_\_\_\_\_ e. σ = \_\_\_\_\_\_\_\_ f. Draw a graph of the probability distribution. Label the axes. g. Find the probability that the percent is less than 12. h. Find the probability that the percent is between eight and 14.
>
> ![[c188-130.webp|46]]
>
> i. The percent of all individuals living in the United States who speak a language at home other than English is
>
> 13.8. i. Why is this number different from 9.848%? ii. What would make this number higher than 9.848%?
>
> **89** . The time (in years) after reaching age 60 that it takes an individual to retire is approximately exponentially distributed with a mean of about five years. Suppose we randomly pick one retired individual. We are interested in the time after age 60 to retirement.
>
> a. Define the random variable. X = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_. b. Is X continuous or discrete?
>
> c. X ~ = \_\_\_\_\_\_\_\_ d. μ = \_\_\_\_\_\_\_\_ e. σ = \_\_\_\_\_\_\_\_ f. Draw a graph of the probability distribution. Label the axes. g. Find the probability that the person retired after age 70. h. Do more people retire before age 65 or after age 65?
>
> i. In a room of 1,000 people over age 80, how many do you expect will NOT have retired yet?
>
> **90** . The cost of all maintenance for a car during its first year is approximately exponentially distributed with a mean of \$150.
>
> a. Define the random variable. X = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_. b. X ~ = \_\_\_\_\_\_\_\_ c. μ = \_\_\_\_\_\_\_\_ d. σ = \_\_\_\_\_\_\_\_ e. Draw a graph of the probability distribution. Label the axes.
>
> f. Find the probability that a car required over \$300 for maintenance during its first year.
>
> Use the following information to answer the next three exercises. The average lifetime of a certain new smartphone is three years. The manufacturer will replace any smartphone failing within two years of the date of purchase. The lifetime of these smartphones is known to follow an exponential distribution.
>
> **91** . The decay rate is: a. 0.3333 b. 0.5000
>
> **92** . What is the probability that a smartphone will fail within two years of the date of purchase? a. 0.8647 b. 0.4866 c. 0.2212 d. 0.9997
>
> **93** . What is the median lifetime of these phones (in years)? a. 0.1941 b. 1.3863 c. 2.0794 d. 5.5452
>
> **94** . Let X ~ Exp(0.1). a. decay rate = \_\_\_\_\_\_\_\_ b. μ = \_\_\_\_\_\_\_\_ c. Graph the probability distribution function. d. On the graph, shade the area corresponding to P(x < 6) and find the probability. e. Sketch a new graph, shade the area corresponding to P(3 < x < 6) and find the probability.
>
> f. Sketch a new graph, shade the area corresponding to P(x < 7) and find the probability. g. Sketch a new graph, shade the area corresponding to the 40th percentile and find the value.
>
> ![[c188-131.webp|46]]
>
> h. Find the average value of x.
>
> **95** . Suppose that the longevity of a light bulb is exponential with a mean lifetime of eight years. a. Find the probability that a light bulb lasts less than one year. b. Find the probability that a light bulb lasts between six and ten years.
>
> c. Seventy percent of all light bulbs last at least how long? d. A company decides to offer a warranty to give refunds to light bulbs whose lifetime is among the lowest two percent of all bulbs. To the nearest month, what should be the cutoff lifetime for the warranty to take place? e. If a light bulb has lasted seven years, what is the probability that it fails within the 8th year.
>
> **96** . At a 911 call center, calls come in at an average rate of one call every two minutes. Assume that the time that elapses from one call to the next has the exponential distribution.
>
> a. On average, how much time occurs between five consecutive calls? b. Find the probability that after a call is received, it takes more than three minutes for the next call to occur.
>
> c. Ninety-percent of all calls occur within how many minutes of the previous call? d. Suppose that two minutes have elapsed since the last call. Find the probability that the next call will occur within the next minute. e. Find the probability that less than 20 calls occur within an hour.
>
> **97** . In major league baseball, a no-hitter is a game in which a pitcher, or pitchers, doesn't give up any hits throughout the game. No-hitters occur at a rate of about three per season. Assume that the duration of time between nohitters is exponential.
>
> a. What is the probability that an entire season elapses with a single no-hitter? b. If an entire season elapses without any no-hitters, what is the probability that there are no no-hitters in the following season? c. What is the probability that there are more than 3 no-hitters in a single season?
>
> **98** . During the years 1998–2012, a total of 29 earthquakes of magnitude greater than 6.5 have occurred in Papua New Guinea. Assume that the time spent waiting between earthquakes is exponential.
>
> a. What is the probability that the next earthquake occurs within the next three months? b. Given that six months has passed without an earthquake in Papua New Guinea, what is the probability that the next three months will be free of earthquakes? c. What is the probability of zero earthquakes occurring in 2014? d. What is the probability that at least two earthquakes will occur in 2014?
>
> **99** . According to the American Red Cross, about one out of nine people in the U.S. have Type B positive blood. Suppose the blood types of people arriving at a blood drive are independent. In this case, the number of Type B positive blood types that arrive roughly follows the Poisson distribution.
>
> a. If 100 people arrive, how many on average would be expected to have Type B positive blood? b. What is the probability that over 10 people out of these 100 have type B positive blood?
>
> c. What is the probability that more than 20 people arrive before a person with type B positive blood is found?
>
> **100** . A web site experiences traffic during normal working hours at a rate of 12 visits per hour. Assume that the duration between visits has the exponential distribution.
>
> a. Find the probability that the duration between two successive visits to the web site is more than ten minutes. b. The top 25% of durations between visits are at least how long?
>
> c. Suppose that 20 minutes have passed since the last visit to the web site. What is the probability that the next visit will occur within the next 5 minutes? d. Find the probability that less than 7 visits occur within a one-hour period.
>
> **101** . At an urgent care facility, patients arrive at an average rate of one patient every seven minutes. Assume that the duration between arrivals is exponentially distributed.
>
> a. Find the probability that the time between two successive visits to the urgent care facility is less than 2 minutes. b. Find the probability that the time between two successive visits to the urgent care facility is more than 15 minutes. c. If 10 minutes have passed since the last arrival, what is the probability that the next person will arrive within the next five minutes?
>
> ![[c188-132.webp|46]]
>
> d. Find the probability that more than eight patients arrive during a half-hour period.

## References

> [!sec]- Read References
> #### 5.2 The Uniform Distribution
>
> McDougall, John A. The McDougall Program for Maximum Weight Loss. Plume, 1995.
>
> #### 5.3 The Exponential Distribution
>
> Data from the United States Census Bureau.
>
> Data from World Earthquakes, 2013. Available online at http://www.world-earthquakes.com/ (accessed June 11, 2013).
>
> “No-hitter.” Baseball-Reference.com, 2013. Available online at http://www.baseball-reference.com/bullpen/No-hitter
>
> (accessed June 11, 2013).
>
> Zhou, Rick. “Exponential Distribution lecture slides.” Available online at www.public.iastate.edu/~riczw/stat330s11/ lecture/lec13.pdf (accessed June 11, 2013). Solutions
>
> **1** . Uniform Distribution
>
> **3** . Normal Distribution
>
> **5** . P(6 < x < 7)
>
> **13** . 0.625
>
> **15** . The probability is equal to the area from x = to x = 4 above the x-axis and up to f(x) = .
>
> **17** . It means that the value of x is just as likely to be any number between 1.5 and 4.5.
>
> **19** . 1.5 ≤ x ≤ 4.5
>
> **21** . 0.3333
>
> **27** . b is 12, and it represents the highest value of x.
>
> ![[c188-133.webp|46]]
>
> ![[c188-134.webp|274]]
>
> **35** . X = The age (in years) of cars in the staff parking lot
>
> **37** . 0.5 to 9.5
>
> **39** . f(x) = where x is between 0.5 and 9.5, inclusive.
>
> **43** . a. Answers may vary. b.
>
> **45** . a. Answers may vary. b. k = 7.25
>
> **47** . No, outcomes are not equally likely. In this distribution, more people require a little bit of time, and fewer people require a lot of time, so it is more likely that someone will require less time.
>
> **51** . f(x) = 0.2e-0.2x
>
> **53** . 0.5350
>
> **57** . f(x) = 0.75e-0.75x
>
> ![[c188-135.webp|284]]
>
> **61** . 0.4756
>
> ![[c188-136.webp|46]]
>
> **63** . The mean is larger. The mean is , which is greater than 0.9242.
>
> **65** . continuous
>
> **67** . m = 0.000121
>
> **69** . a. Answers may vary. b. P(x < 5,730) = 0.5001
>
> **71** . a. Answers may vary. b. k = 2947.73
>
> **73** . Age is a measurement, regardless of the accuracy used.
>
> **75** . a. X ~ U(1, 9) b. Answers may vary.
>
> ![[c188-137.webp|63]]
>
> c. where
>
> **77** . a. X represents the length of time a commuter must wait for a train to arrive on the Red Line. b. X ~ U(0, 8)
>
> c. Graph the probability distribution. d. where
>
> ![[c188-138.webp|63]]
>
> ![[c188-139.webp|318]]
>
> **83** . a. The probability density function of X is .
>
> P(X > 19) = (25 – 19) = = .
>
> b. P(19 < X < 22) = (22 – 19) = = .
>
> ![[c188-140.webp|46]]
>
> ![[c188-141.webp|291]]
>
> c. The area must be 0.25, and 0.25 = (width) , so width = (0.25)(9) = 2.25. Thus, the value is 25 – 2.25 = 22.75.
>
> d. This is a conditional probability question. P(x > 21| x > 18). You can do this two ways:
>
> ◦ Draw the graph where a is now 18 and b is still 25. The height is =
>
> ![[c188-142.webp|109]]
>
> So, P(x > 21|x > 18) = (25 – 21) = 4/7.
>
> ◦ Use the formula: P(x > 21|x > 18) =
>
> = = = .
>
> ![[c188-143.webp|126]]
>
> **85** . a. P(X > 650) = = 0.125 b. P(400 < X < 650) = = 0.625 c. 0.10 = , so width = 400(0.10) = 40. Since 700 – 40 = 660, the drivers travel at least 660 miles on the furthest 10% of days.
>
> **87** . a. X = the useful life of a particular car battery, measured in months. b. X is continuous.
>
> c. X ~ Exp(0.025) d. 40 months e. 360 months f. 0.4066 g. 14.27
>
> **89** . a. X = the time (in years) after reaching age 60 that it takes an individual to retire b. X is continuous.
>
> c. X ~ Exp f. Answers may vary. g. 0.1353 h. before
>
> **95** . Let T = the life time of a light bulb.
>
> The decay parameter is m = 1/8, and T ∼ Exp(1/8). The cumulative distribution function is a. Therefore, P(T < 1) = 1 – e ≈ 0.1175.
>
> b. We want to find P(6 < t < 10).
>
> To do this, P(6 < t < 10) – P(t < 6)
>
> ![[c188-144.webp|147]]
>
> ≈ 0.7135 – 0.5276 = 0.1859
>
> ![[c188-145.webp|46]]
>
> ![[c188-146.webp|276]]
>
> ![[c188-147.webp|366]]
>
> c. We want to find 0.70
>
> Or use t = .
>
> *Figure 5.57*
>
> d. We want to find 0.02 = P(T < t) = 1 – e .
>
> Solving for t, e = 0.98, so = ln(0.98), and t = –8ln(0.98) ≈ 0.1616 years, or roughly two months.
>
> The warranty should cover light bulbs that last less than 2 months.
>
> ![[c188-148.webp|141]]
>
> Or use = 0.1616.
>
> e. We must find P(T < 8|T > 7).
>
> Notice that by the rule of complement events, P(T < 8|T > 7) = 1 – P(T > 8|T > 7). By the memoryless property (P(X > r + t|X > r) = P(X > t)).
>
> ![[c188-149.webp|147]]
>
> So P(T > 8|T > 7) = P(T > 1) =
>
> Therefore, P(T < 8|T > 7) = 1 – 0.8825 = 0.1175.
>
> **97** . Let X = the number of no-hitters throughout a season. Since the duration of time between no-hitters is exponential, the number of no-hitters per season is Poisson with mean λ = 3.
>
> ![[c188-150.webp|563]]
>
> ![[c188-151.webp|46]]
>
> a. The desired probability is P(T > 1) = 1 – P(T < 1) = 1 – (1 – e–3) = e–3 ≈ 0.0498. b. Let T = duration of time between no-hitters. We find P(T > 2|T > 1), and by the memoryless property this is simply P(T > 1), which we found to be 0.0498 in part a. c. Let X = the number of no-hitters is a season. Assume that X is Poisson with mean λ = 3. Then P(X > 3) = 1 – P(X ≤
>
> 3) = 0.3528.
>
> **99** . a. = 11.11 b. P(X > 10) = 1 – P(X ≤ 10) = 1 – Poissoncdf(11.11, 10) ≈ 0.5532.
>
> c. The number of people with Type B positive blood encountered roughly follows the Poisson distribution, so the number of people X who arrive between successive Type B positive arrivals is roughly exponential with mean μ
>
> ![[c188-152.webp|563]]
>
> **101** . Let T = duration (in minutes) between successive visits. Since patients arrive at a rate of one patient every seven minutes, μ = 7 and the decay constant is m = . The cdf is P(T < t) = a. P(T < 2) = 1 - ≈ 0.2485.
>
> ![[c188-153.webp|281]]
>
> b. P(T > 15) = .
>
> c. P(T > 15|T > 10) = P(T > 5) = .
>
> d. Let X = # of patients arriving during a half-hour period. Then X has the Poisson distribution with a mean of ,
>
> X ∼ Poisson . Find P(X > 8) = 1 – P(X ≤ 8) ≈ 0.0311.

> [!pagefoot]
> [[188 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
