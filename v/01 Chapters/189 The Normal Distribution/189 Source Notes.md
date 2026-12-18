---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 189
page: "source"
field: "stats"
title: "189 The Normal Distribution"
pdf_pages: [347, 376]
tags: ["oc/ch189", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 189"]]})
```

> [!tabs]
> **Source** [[189 Simple Notes|Simple]] [[189 Trainers|Trainers]] [[189 Derivations|Derivs]] [[189 Flashcards|Flashcards]] [[189 Practice Questions|Questions]] [[189 Exam Paper|Paper]] [[189 Definitions|Defs]] [[189 Equations|Eqns]] [[188 Source Notes|◀ 188]] [[190 Source Notes|190 ▶]]

# 189 · The Normal Distribution

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 189, "strip": true})
```

> [!hero] Chapter 189 · Source Notes
> Verbatim text of OpenStax, *Introductory Statistics 2e* (Illowsky and Dean). CC BY 4.0. Access for free at openstax.org. Book pages 347–376 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 189, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 189})
```

> [!toc]- Contents · 12 sections
> [[#Introduction|Introduction]] [[#Chapter Objectives|Chapter Objectives]] [[#6.1 The Standard Normal Distribution|6.1]] [[#6.2 Using the Normal Distribution|6.2]] [[#6.3 Normal Distribution (Lap Times)|6.3]] [[#Normal Distribution (Lap Times) Class Time:|Normal Distribution (Lap Times) Class …]] [[#6.4 Normal Distribution (Pinkie Length)|6.4]] [[#Normal Distribution (Pinkie Length) Class Time:|Normal Distribution (Pinkie Length) Cl…]] [[#Key Terms|Key Terms]] [[#Practice|Practice]] [[#Homework|Homework]] [[#References|References]]

## Introduction

> [!sec]- Read Introduction
> ![[c189-001.webp|720]]

## Chapter Objectives

> [!sec]- Read Chapter Objectives
> By the end of this chapter, the student should be able to:
>
> Recognize the normal probability distribution and apply it appropriately. Recognize the standard normal probability distribution and apply it appropriately. Compare normal probabilities by converting to the standard normal distribution.
>
> ![[c189-002.webp|153]]
>
> The normal, a continuous distribution, is the most important of all the distributions. It is widely used and even more widely abused. Its graph is bell-shaped. You see the bell curve in almost all disciplines. Some of these include psychology, business, economics, the sciences, nursing, and, of course, mathematics. Some of your instructors may use the normal distribution to help determine your grade. Most IQ scores are normally distributed. Often real-estate prices fit a normal distribution. The normal distribution is extremely important, but it cannot be applied to everything in the real world.
>
> In this chapter, you will study the normal distribution, the standard normal distribution, and applications associated with them.
>
> The normal distribution has two parameters (two numerical descriptive measures): the mean (μ) and the standard deviation (σ). If X is a quantity to be measured that has a normal distribution with mean (μ) and standard deviation (σ), we designate this by writing
>
> ![[c189-003.webp|270]]
>
> The probability density function is a rather complicated mathematical function. Do not memorize it. It is not necessary.
>
> ![[c189-004.webp|137]]
>
> The cumulative distribution function is P(X < x). It is calculated either by a calculator or a computer, or it is looked up in a table. Technology has made the tables virtually obsolete. For that reason, as well as the fact that there are various table formats, we are not including table instructions.
>
> The curve is symmetric about a vertical line drawn through the mean, μ. In theory, the mean is the same as the median, because the graph is symmetric about μ. As the notation indicates, the normal distribution depends only on the mean and the standard deviation. Since the area under the curve must equal one, a change in the standard deviation, σ, causes a change in the shape of the curve; the curve becomes fatter or skinnier depending on σ. A change in μ causes the graph to shift to the left or right. This means there are an infinite number of normal probability distributions. One of special interest is called the standard normal distribution.
>
> ![[c189-005.webp|585]]
>
> Your instructor will record the heights of both men and women in your class, separately. Draw histograms of your data. Then draw a smooth curve through each histogram. Is each curve somewhat bell-shaped? Do you think that if you had recorded 200 data values for men and 200 for women that the curves would look bell-shaped? Calculate the mean for each data set. Write the means on the x-axis of the appropriate graph below the peak. Shade the approximate area that represents the probability that one randomly chosen male is taller than 72 inches. Shade the approximate area that represents the probability that one randomly chosen female is shorter than 60 inches. If the total area under each curve is one, does either probability appear to be more than 0.5?

## 6.1 The Standard Normal Distribution

> [!sec]- Read 6.1
> The standard normal distribution is a normal distribution of standardized values called z-scores. A z-score is measured in units of the standard deviation. For example, if the mean of a normal distribution is five and the standard deviation is two, the value 11 is three standard deviations above (or to the right of) the mean. The calculation is as follows:
>
> x = μ + (z)(σ) = 5 + (3)(2) = 11
>
> The z-score is three.
>
> The mean for the standard normal distribution is zero, and the standard deviation is one. The transformation z = produces the distribution Z ~ N(0, 1). The value x in the given equation comes from a normal distribution with mean μ and standard deviation σ.
>
> #### Z-Scores
>
> If X is a normally distributed random variable and X ~ N(μ, σ), then the z-score is:
>
> ![[c189-006.webp|50]]
>
> The z-score tells you how many standard deviations the value x is above (to the right of) or below (to the left of) the mean, μ. Values of x that are larger than the mean have positive z-scores, and values of x that are smaller than the mean have negative z-scores. If x equals the mean, then x has a z-score of zero.
>
> ![[c189-007.webp|82]]
>
> Suppose X ~ N(5, 6). This says that X is a normally distributed random variable with mean μ = 5 and standard deviation σ = 6. Suppose x = 17. Then:
>
> ![[c189-008.webp|111]]
>
> This means that x = 17 is two standard deviations (2σ) above or to the right of the mean μ = 5.
>
> Notice that: 5 + (2)(6) = 17 (The pattern is μ + zσ = x)
>
> Now suppose x = 1. Then: z = = = –0.67 (rounded to two decimal places)
>
> This means that x = 1 is 0.67 standard deviations (–0.67σ) below or to the left of the mean μ = 5. Notice that: 5 + (–0.67)(6) is approximately equal to one (This has the pattern μ + (–0.67)σ = 1)
>
> Summarizing, when z is positive, x is above or to the right of μ and when z is negative, x is to the left of or below μ. Or, when z is positive, x is greater than μ, and when z is negative x is less than μ.
>
> ![[c189-009.webp|585]]
>
> ![[c189-010.webp|82]]
>
> Some doctors believe that a person can lose five pounds, on the average, in a month by reducing their fat intake and by exercising consistently. Suppose weight loss has a normal distribution. Let X = the amount of weight lost (in pounds) by a person in a month. Use a standard deviation of two pounds. X ~ N(5, 2). Fill in the blanks.
>
> **Problem** a. Suppose a person lost ten pounds in a month. The z-score when x = 10 pounds is z = 2.5 (verify). This z-score tells you that x = 10 is \_\_\_\_\_\_\_\_ standard deviations to the \_\_\_\_\_\_\_\_ (right or left) of the mean \_\_\_\_\_ (What is the mean?).
>
> **Solution** a. This z-score tells you that x = 10 is 2.5 standard deviations to the right of the mean five.
>
> **Problem** b. Suppose a person gained three pounds (a negative weight loss). Then z = \_\_\_\_\_\_\_\_\_\_. This z-score tells you that x = –3 is \_\_\_\_\_\_\_\_ standard deviations to the \_\_\_\_\_\_\_\_\_\_ (right or left) of the mean.
>
> **Solution** b. z = –4. This z-score tells you that x = –3 is four standard deviations to the left of the mean.
>
> **Problem** c. Suppose the random variables X and Y have the following normal distributions: X ~ N(5, 6) and Y ~ N(2, 1). If x = 17, then z = 2. (This was previously shown.) If y = 4, what is z?
>
> ![[c189-011.webp|77]]
>
> c. z = = = 2 where µ = 2 and σ = 1.
>
> The z-score for y = 4 is z = 2. This means that four is z = 2 standard deviations to the right of the mean. Therefore, x = 17 and y = 4 are both two (of their own) standard deviations to the right of their respective means.
>
> **The z-score allows us to compare data that are scaled differently.** To understand the concept, suppose X ~ N(5, 6) represents weight gains for one group of people who are trying to gain weight in a six week period and Y ~ N(2, 1) measures the same weight gain for a second group of people. A negative weight gain would be a weight loss. Since x = 17 and y = 4 are each two standard deviations to the right of their means, they represent the same, standardized weight gain relative to their means.
>
> ![[c189-012.webp|585]]
>
> ![[c189-013.webp|585]]
>
> Jerome averages 16 points a game with a standard deviation of four points. X ~ N(16,4). Suppose Jerome scores ten points in a game. The z–score when x = 10 is –1.5. This score tells you that x = 10 is \_\_\_\_\_ standard deviations to the \_\_\_\_\_\_(right or left) of the mean\_\_\_\_\_\_(What is the mean?).
>
> **The Empirical Rule** If X is a random variable and has a normal distribution with mean µ and standard deviation σ, then the Empirical Rule states the following:
>
> - About 68% of the x values lie between –1σ and +1σ of the mean µ (within one standard deviation of the mean).
>
> - About 95% of the x values lie between –2σ and +2σ of the mean µ (within two standard deviations of the mean).
>
> - About 99.7% of the x values lie between –3σ and +3σ of the mean µ (within three standard deviations of the mean). Notice that almost all the x values lie within three standard deviations of the mean.
>
> - The z-scores for +1σ and –1σ are +1 and –1, respectively.
>
> - The z-scores for +2σ and –2σ are +2 and –2, respectively.
>
> - The z-scores for +3σ and –3σ are +3 and –3 respectively.
>
> The empirical rule is also known as the 68-95-99.7 rule.
>
> ![[c189-014.webp|264]]
>
> ![[c189-015.webp|82]]
>
> The mean height of 15 to 18-year-old males from Chile from 2009 to 2010 was 170 cm with a standard deviation of 6.28 cm. Male heights are known to follow a normal distribution. Let X = the height of a 15 to 18-year-old male from Chile in 2009 to 2010. Then X ~ N(170, 6.28).
>
> **Problem** a. Suppose a 15 to 18-year-old male from Chile was 168 cm tall from 2009 to 2010. The z-score when x = 168 cm is z = \_\_\_\_\_\_\_. This z-score tells you that x = 168 is \_\_\_\_\_\_\_\_ standard deviations to the \_\_\_\_\_\_\_\_ (right or left) of the mean \_\_\_\_\_ (What is the mean?).
>
> b. Suppose that the height of a 15 to 18-year-old male from Chile from 2009 to 2010 has a z-score of z = 1.27. What is the male’s height? The z-score (z = 1.27) tells you that the male’s height is \_\_\_\_\_\_\_\_ standard deviations to the \_\_\_\_\_\_\_\_\_\_ (right or left) of the mean.
>
> **Solution** a. –0.32, 0.32, left, 170 b. 177.98 cm, 1.27, right
>
> ![[c189-016.webp|585]]
>
> ![[c189-017.webp|585]]
>
> = \_\_\_\_\_\_\_. This z-score tells you that x = 176 cm is \_\_\_\_\_\_\_\_ standard deviations to the \_\_\_\_\_\_\_\_ (right or left) of the mean \_\_\_\_\_ (What is the mean?). b. Suppose that the height of a 15 to 18-year-old male from Chile from 2009 to 2010 has a z-score of z = –2. What is
>
> ![[c189-018.webp|82]]
>
> **Problem** From 1984 to 1985, the mean height of 15 to 18-year-old males from Chile was 172.36 cm, and the standard deviation was 6.34 cm. Let Y = the height of 15 to 18-year-old males from 1984 to 1985. Then Y ~ N(172.36, 6.34).
>
> The mean height of 15 to 18-year-old males from Chile from 2009 to 2010 was 170 cm with a standard deviation of 6.28 cm. Male heights are known to follow a normal distribution. Let X = the height of a 15 to 18-year-old male from Chile in 2009 to 2010. Then X ~ N(170, 6.28).
>
> Find the z-scores for x = 160.58 cm and y = 162.85 cm. Interpret each z-score. What can you say about x = 160.58 cm and y = 162.85 cm as they compare to their respective means and standard deviations?
>
> **Solution** The z-score for x = -160.58 is z = –1.5. The z-score for y = 162.85 is z = –1.5. Both x = 160.58 and y = 162.85 deviate the same number of standard deviations from their respective means and in the same direction.
>
> ![[c189-019.webp|585]]
>
> In 2012, 1,664,479 students took the SAT exam. The distribution of scores in the verbal section of the SAT had a mean µ = 496 and a standard deviation σ = 114. Let X = a SAT exam verbal section score in 2012. Then X ~ N(496, 114).
>
> Find the z-scores for x1 = 325 and x2 = 366.21. Interpret each z-score. What can you say about x1 = 325 and x2 = 366.21 as they compare to their respective means and standard deviations?
>
> ![[c189-020.webp|82]]
>
> Suppose x has a normal distribution with mean 50 and standard deviation 6.
>
> - About 68% of the x values lie within one standard deviation of the mean. Therefore, about 68% of the x values lie between –1σ = (–1)(6) = –6 and 1σ = (1)(6) = 6 of the mean 50. The values 50 – 6 = 44 and 50 + 6 = 56 are within one standard deviation from the mean 50. The z-scores are –1 and +1 for 44 and 56, respectively.
>
> - About 95% of the x values lie within two standard deviations of the mean. Therefore, about 95% of the x values lie between –2σ = (–2)(6) = –12 and 2σ = (2)(6) = 12. The values 50 – 12 = 38 and 50 + 12 = 62 are within two standard deviations from the mean 50. The z-scores are –2 and +2 for 38 and 62, respectively.
>
> - About 99.7% of the x values lie within three standard deviations of the mean. Therefore, about 99.7% of the x values lie between –3σ = (–3)(6) = –18 and 3σ = (3)(6) = 18 from the mean 50. The values 50 – 18 = 32 and 50 + 18 = 68 are within three standard deviations of the mean 50. The z-scores are –3 and +3 for 32 and 68, respectively.
>
> ![[c189-021.webp|585]]
>
> ![[c189-022.webp|585]]
>
> ![[c189-023.webp|82]]
>
> **Problem** From 1984 to 1985, the mean height of 15 to 18-year-old males from Chile was 172.36 cm, and the standard deviation was 6.34 cm. Let Y = the height of 15 to 18-year-old males in 1984 to 1985. Then Y ~ N(172.36, 6.34).
>
> a. About 68% of the y values lie between what two values? These values are \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_. The z-scores are
>
> \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_, respectively. b. About 95% of the y values lie between what two values? These values are \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_. The z-scores are
>
> \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ respectively. c. About 99.7% of the y values lie between what two values? These values are \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_. The z-scores are
>
> \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_, respectively.
>
> **Solution** a. About 68% of the values lie between 166.02 cm and 178.7 cm. The z-scores are –1 and 1. b. About 95% of the values lie between 159.68 cm and 185.04 cm. The z-scores are –2 and 2.
>
> c. About 99.7% of the values lie between 153.34 cm and 191.38 cm. The z-scores are –3 and 3.
>
> ![[c189-024.webp|585]]

## 6.2 Using the Normal Distribution

> [!sec]- Read 6.2
> The shaded area in the following graph indicates the area to the left of x. This area is represented by the probability P(X < x). Normal tables, computers, and calculators provide or calculate the probability P(X < x).
>
> ![[c189-025.webp|292]]
>
> The area to the right is then P ( X > x ) = 1 – P ( X < x ). Remember, P ( X < x ) = Area to the left of the vertical line through x . P ( X > x ) = 1 – P ( X < x ) = Area to the right of the vertical line through x . P ( X < x ) is the same as P ( X ≤ x ) and P ( X > x ) is the same as P ( X ≥ x ) for continuous distributions.
>
> #### Calculations of Probabilities
>
> Probabilities are calculated using technology. There are instructions given as necessary for the TI-83+ and TI-84 calculators.
>
> ![[c189-026.webp|585]]
>
> To calculate the probability, use the probability tables provided in Appendix H Tables without the use of technology. The tables include instructions for how to use them.
>
> ![[c189-027.webp|82]]
>
> If the area to the left is 0.0228, then the area to the right is 1 – 0.0228 = 0.9772.
>
> ![[c189-028.webp|585]]
>
> ![[c189-029.webp|82]]
>
> The final exam scores in a statistics class were normally distributed with a mean of 63 and a standard deviation of five.
>
> **Problem** a. Find the probability that a randomly selected student scored more than 65 on the exam.
>
> **Solution** a. Let X = a score on the final exam. X ~ N(63, 5), where μ = 63 and σ = 5.
>
> Draw a graph.
>
> Then, find P(x > 65).
>
> P(x > 65) = 0.3446
>
> ![[c189-030.webp|291]]
>
> The probability that any student selected at random scores more than 65 is 0.3446.
>
> ![[c189-031.webp|585]]
>
> normalcdf(lower value, upper value, mean, standard deviation) For this problem: normalcdf(65,1E99,63,5) = 0.3446. You get 1E99 (= 1099) by pressing 1, the EE key (a 2nd key) and then 99. Or, you can enter 10^99 instead. The number
>
> ![[c189-032.webp|585]]
>
> ![[c189-033.webp|585]]
>
> The TI probability program calculates a z-score and then the probability from the z-score. Before technology, the z-score was looked up in a standard normal probability table (because the math involved is too cumbersome) to find the probability. In this example, a standard normal table with area to the left of the z-score was used. You calculate the z-score and look up the area to the left. The probability is the area to the right.
>
> z = = 0.4
>
> Area to the left is 0.6554.
>
> P(x > 65) = P(z > 0.4) = 1 – 0.6554 = 0.3446
>
> ![[c189-034.webp|585]]
>
> The probability that a selected student scored more than 65 is 0.3446. To find the probability that a selected student scored more than 65, subtract the percentile from 1.
>
> **Problem** b. Find the probability that a randomly selected student scored less than 85.
>
> **Solution** b. Draw a graph.
>
> Then find P(x < 85), and shade the graph.
>
> Using a computer or calculator, find P(x < 85) = 1.
>
> normalcdf(0,85,63,5) = 1 (rounds to one)
>
> The probability that one student scores less than 85 is approximately one (or 100%).
>
> **Problem** c. Find the 90th percentile (that is, find the score k that has 90% of the scores below k and 10% of the scores above k).
>
> **Solution** c. Find the 90th percentile. For each problem or part of a problem, draw a new graph. Draw the x-axis. Shade the area that corresponds to the 90th percentile.
>
> **Let k = the 90th percentile.** The variable k is located on the x-axis. P(x < k) is the area to the left of k. The 90th percentile k separates the exam scores into those that are the same or lower than k and those that are the same or higher. Ninety percent of the test scores are the same or lower than k, and ten percent are the same or higher. The variable k is often called a critical value.
>
> ![[c189-035.webp|290]]
>
> The 90th percentile is 69.4. This means that 90% of the test scores fall at or below 69.4 and 10% fall at or above. To get this answer on the calculator, follow this step:
>
> ![[c189-036.webp|585]]
>
> **Problem** d. Find the 70th percentile (that is, find the score k such that 70% of scores are below k and 30% of the scores are above k).
>
> **Solution** d. Find the 70th percentile.
>
> Draw a new graph and label it appropriately. k = 65.6
>
> The 70th percentile is 65.6. This means that 70% of the test scores fall at or below 65.5 and 30% fall at or above.
>
> invNorm(0.70,63,5) = 65.6
>
> ![[c189-037.webp|585]]
>
> ![[c189-038.webp|82]]
>
> A personal computer is used for office work at home, research, communication, personal finances, education, entertainment, social networking, and a myriad of other things. Suppose that the average number of hours a household personal computer is used for entertainment is two hours per day. Assume the times for entertainment are normally distributed and the standard deviation for the times is half an hour.
>
> **Problem** a. Find the probability that a household personal computer is used for entertainment between 1.8 and 2.75 hours per day.
>
> **Solution** a. Let X = the amount of time (in hours) a household personal computer is used for entertainment. X ~ N(2, 0.5) where μ = 2 and σ = 0.5.
>
> Find P(1.8 < x < 2.75).
>
> The probability for which you are looking is the area between x = 1.8 and x = 2.75. P(1.8 < x < 2.75) = 0.5886 normalcdf(1.8,2.75,2,0.5) = 0.5886
>
> ![[c189-039.webp|270]]
>
> The probability that a household personal computer is used between 1.8 and 2.75 hours per day for entertainment is 0.5886.
>
> **Problem** b. Find the maximum number of hours per day that the bottom quartile of households uses a personal computer for entertainment.
>
> **Solution** b. To find the maximum number of hours per day that the bottom quartile of households uses a personal computer for entertainment, find the 25th percentile, k, where P(x < k) = 0.25.
>
> ![[c189-040.webp|320]]
>
> invNorm(0.25,2,0.5) = 1.66
>
> The maximum number of hours per day that the bottom quartile of households uses a personal computer for entertainment is 1.66 hours.
>
> ![[c189-041.webp|585]]
>
> The golf scores for a school team were normally distributed with a mean of 68 and a standard deviation of three. Find the probability that a golfer scored between 66 and 70.
>
> ![[c189-042.webp|88]]
>
> In the United States the ages 13 to 55+ of smartphone users approximately follow a normal distribution with approximate mean and standard deviation of 36.9 years and 13.9 years, respectively.
>
> **Problem** a. Determine the probability that a random smartphone user in the age range 13 to 55+ is between 23 and 64.7 years old.
>
> b. Determine the probability that a randomly selected smartphone user in the age range 13 to 55+ is at most 50.8 years old.
>
> c. Find the 80th percentile of this distribution, and interpret it in a complete sentence.
>
> **Solution** a. normalcdf(23,64.7,36.9,13.9) = 0.8186 b. normalcdf(–1099,50.8,36.9,13.9) = 0.8413 invNorm(0.80,36.9,13.9) = 48.6 The 80th percentile is 48.6 years. 80% of the smartphone users in the age range 13 – 55+ are 48.6 years old or less.
>
> ![[c189-043.webp|585]]
>
> a. Find the 30th percentile, and interpret it in a complete sentence. b. What is the probability that the age of a randomly selected smartphone user in the range 13 to 55+ is less than
>
> ![[c189-044.webp|88]]
>
> In the United States the ages 13 to 55+ of smartphone users approximately follow a normal distribution with approximate mean and standard deviation of 36.9 years and 13.9 years respectively. Using this information, answer the following questions (round answers to one decimal place).
>
> **Problem** a. Calculate the interquartile range (IQR).
>
> b. Forty percent of the smartphone users from 13 to 55+ are at least what age?
>
> **Solution** a.
>
> IQR = Q3 – Q1 Calculate Q3 = 75th percentile and Q1 = 25th percentile. invNorm(0.75,36.9,13.9) = Q3 = 46.2754 invNorm(0.25,36.9,13.9) = Q1 = 27.5246 IQR = Q3 – Q1 = 18.8
>
> Find k where P(x ≥ k) = 0.40 ("At least" translates to "greater than or equal to.") 0.40 = the area to the right. Area to the left = 1 – 0.40 = 0.60. The area to the left of k = 0.60.
>
> invNorm(0.60,36.9,13.9) = 40.4215. k = 40.4. Forty percent of the smartphone users from 13 to 55+ are at least 40.4 years.
>
> ![[c189-045.webp|585]]
>
> Two thousand students took an exam. The scores on the exam have an approximate normal distribution with a mean μ = 81 points and standard deviation σ = 15 points.
>
> ![[c189-046.webp|88]]
>
> A citrus farmer who grows mandarin oranges finds that the diameters of mandarin oranges harvested on his farm follow a normal distribution with a mean diameter of 5.85 cm and a standard deviation of 0.24 cm.
>
> **Problem** a. Find the probability that a randomly selected mandarin orange from this farm has a diameter larger than 6.0 cm. Sketch the graph.
>
> b. The middle 20% of mandarin oranges from this farm have diameters between \_\_\_\_\_\_ and \_\_\_\_\_\_.
>
> c. Find the 90th percentile for the diameters of mandarin oranges, and interpret it in a complete sentence.
>
> **Solution** a. normalcdf(6,10^99,5.85,0.24) = 0.2660
>
> ![[c189-047.webp|287]]
>
> 1 – 0.20 = 0.80 The tails of the graph of the normal distribution each have an area of 0.40. Find k1, the 40th percentile, and k2, the 60th percentile (0.40 + 0.20 = 0.60). k1 = invNorm(0.40,5.85,0.24) = 5.79 cm k2 = invNorm(0.60,5.85,0.24) = 5.91 cm c. 6.16: Ninety percent of the diameter of the mandarin oranges is at most 6.16 cm.
>
> ![[c189-048.webp|585]]
>
> ![[c189-049.webp|585]]

## 6.3 Normal Distribution (Lap Times)

> [!sec]- Read 6.3
> ![[c189-050.webp|720]]
>
> #### Stats Lab

## Normal Distribution (Lap Times) Class Time:

> [!sec]- Read Normal Distribution (Lap Times) Class …
> Student Learning Outcome
>
> - The student will compare and contrast empirical data and a theoretical distribution to determine if Terry Vogel's lap times fit a continuous distribution.
>
> Directions
>
> Round the relative frequencies and probabilities to four decimal places. Carry all other decimal answers to two places.
>
> Collect the Data
>
> 1. Use the data from Appendix C. Use a stratified sampling method by lap (races 1 to 20) and a random number generator to pick six lap times from each stratum. Record the lap times below for laps two to seven.
>
> ![[c189-051.webp|97]]
>
> 2. Construct a histogram. Make five to six intervals. Sketch the graph using a ruler and pencil. Scale the axes.
>
> ![[c189-052.webp|437]]
>
> 3. Calculate the following: a. = \_\_\_\_\_\_\_ b. s = \_\_\_\_\_\_\_
>
> 4. Draw a smooth curve through the tops of the bars of the histogram. Write one to two complete sentences to describe the general shape of the curve. (Keep it simple. Does the graph go straight across, does it have a v-shape, does it have a hump in the middle or at either end, and so on?)
>
> **Analyze the Distribution** Using your sample mean, sample standard deviation, and histogram to help, what is the approximate theoretical distribution of the data?
>
> - X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> - How does the histogram help you arrive at the approximate distribution?
>
> **Describe the Data** Use the data you collected to complete the following statements.
>
> - The IQR goes from \_\_\_\_\_\_\_\_\_\_ to \_\_\_\_\_\_\_\_\_\_.
>
> - IQR = \_\_\_\_\_\_\_\_\_\_. (IQR = Q3 – Q1)
>
> - The 15th percentile is \_\_\_\_\_\_\_.
>
> - The 85th percentile is \_\_\_\_\_\_\_.
>
> - The median is \_\_\_\_\_\_\_.
>
> - The empirical probability that a randomly chosen lap time is more than 130 seconds is \_\_\_\_\_\_\_.
>
> - Explain the meaning of the 85th percentile of this data.
>
> **Theoretical Distribution** Using the theoretical distribution, complete the following statements. You should use a normal approximation based on your sample data.
>
> - The IQR goes from \_\_\_\_\_\_\_\_\_\_ to \_\_\_\_\_\_\_\_\_\_.
>
> - IQR = \_\_\_\_\_\_\_.
>
> - The 15th percentile is \_\_\_\_\_\_\_.
>
> - The 85th percentile is \_\_\_\_\_\_\_.
>
> - The median is \_\_\_\_\_\_\_.
>
> - The probability that a randomly chosen lap time is more than 130 seconds is \_\_\_\_\_\_\_.
>
> - Explain the meaning of the 85th percentile of this distribution.
>
> **Discussion Questions** Do the data from the section titled Collect the Data give a close approximation to the theoretical distribution in the section titled Analyze the Distribution? In complete sentences and comparing the result in the sections titled Describe the Data and Theoretical Distribution, explain why or why not.

## 6.4 Normal Distribution (Pinkie Length)

> [!sec]- Read 6.4
> ![[c189-053.webp|720]]
>
> #### Stats Lab

## Normal Distribution (Pinkie Length) Class Time:

> [!sec]- Read Normal Distribution (Pinkie Length) Cl…
> Student Learning Outcomes
>
> - The student will compare empirical data and a theoretical distribution to determine if data from the experiment follow a continuous distribution.
>
> **Collect the Data** Measure the length of your pinky finger (in centimeters).
>
> 1. Randomly survey 30 adults for their pinky finger lengths. Round the lengths to the nearest 0.5 cm.
>
> ![[c189-054.webp|81]]
>
> 2. Construct a histogram. Make five to six intervals. Sketch the graph using a ruler and pencil. Scale the axes.
>
> ![[c189-055.webp|396]]
>
> 3. Calculate the following. a. = \_\_\_\_\_\_\_ b. s = \_\_\_\_\_\_\_
>
> 4. Draw a smooth curve through the top of the bars of the histogram. Write one to two complete sentences to describe the general shape of the curve. (Keep it simple. Does the graph go straight across, does it have a v-shape, does it have a hump in the middle or at either end, and so on?)
>
> **Analyze the Distribution** Using your sample mean, sample standard deviation, and histogram, what was the approximate theoretical distribution of the data you collected?
>
> - X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> - How does the histogram help you arrive at the approximate distribution?
>
> **Describe the Data** Using the data you collected complete the following statements. (Hint: order the data)
>
> ![[c189-056.webp|585]]
>
> - IQR = \_\_\_\_\_\_\_
>
> - The 15th percentile is \_\_\_\_\_\_\_.
>
> - The 85th percentile is \_\_\_\_\_\_\_.
>
> - Median is \_\_\_\_\_\_\_.
>
> - What is the theoretical probability that a randomly chosen pinky length is more than 6.5 cm?
>
> - Explain the meaning of the 85th percentile of this data.
>
> **Theoretical Distribution** Using the theoretical distribution, complete the following statements. Use a normal approximation based on the sample mean and standard deviation.
>
> - IQR = \_\_\_\_\_\_\_
>
> - The 15th percentile is \_\_\_\_\_\_\_.
>
> - The 85th percentile is \_\_\_\_\_\_\_.
>
> - Median is \_\_\_\_\_\_\_.
>
> - What is the theoretical probability that a randomly chosen pinky length is more than 6.5 cm?
>
> - Explain the meaning of the 85th percentile of this data.
>
> **Discussion Questions** Do the data you collected give a close approximation to the theoretical distribution? In complete sentences and comparing the results in the sections titled Describe the Data and Theoretical Distribution, explain why or why not.
>
> ![[c189-057.webp|46]]

## Key Terms

> [!sec]- Read Key Terms
> ![[c189-058.webp|76]]
>
> **Normal Distribution** a continuous random variable (RV) with pdf f(x) = , where μ is the mean of the distribution and σ is the standard deviation; notation: X ~ N(μ, σ). If μ = 0 and σ = 1, the RV is called the standard normal distribution. Standard Normal Distribution a continuous random variable (RV) X ~ N(0, 1); when X follows the standard normal distribution, it is often noted as Z ~ N(0, 1). z-score the linear transformation of the form z = ; if this transformation is applied to any normal distribution X ~
>
> N(μ, σ) the result is the standard normal distribution Z ~ N(0,1). If this transformation is applied to any specific value x of the RV with mean μ and standard deviation σ, the result is called the z-score of x. The z-score allows us to compare data that are normally distributed but scaled differently. Chapter Review
>
> #### 6.1 The Standard Normal Distribution
>
> A z-score is a standardized value. Its distribution is the standard normal, Z ~ N(0, 1). The mean of the z-scores is zero and the standard deviation is one. If z is the z-score for a value x from the normal distribution N(µ, σ) then z tells you how many standard deviations x is above (greater than) or below (less than) µ.
>
> #### 6.2 Using the Normal Distribution
>
> The normal distribution, which is continuous, is the most important of all the probability distributions. Its graph is bellshaped. This bell-shaped curve is used in almost all disciplines. Since it is a continuous distribution, the total area under the curve is one. The parameters of the normal are the mean µ and the standard deviation σ. A special normal distribution, called the standard normal distribution is the distribution of z-scores. Its mean is zero, and its standard deviation is one. Formula Review
>
> Z = the random variable for z-scores
>
> #### 6.2 Using the Normal Distribution
>
> #### Introduction
>
> Normal Distribution: X ~ N(µ, σ) where µ is the mean and σ is the standard deviation.
>
> X ∼ N(μ, σ)
>
> μ = the mean; σ = the standard deviation
>
> Standard Normal Distribution: Z ~ N(0, 1).
>
> #### 6.1 The Standard Normal Distribution
>
> Calculator function for probability: normalcdf (lower x value of the area, upper x value of the area, mean, standard deviation)
>
> z = a standardized value (z-score)
>
> mean = 0; standard deviation = 1
>
> Calculator function for the kth percentile: k = invNorm (area to the left of k, mean, standard deviation)
>
> To find the observed value, x, when the z-scores is known: x = μ + (z)σ z-score: z =

## Practice

> [!sec]- Read Practice
> #### 6.1 The Standard Normal Distribution
>
> **1** . A bottle of water contains 12.05 fluid ounces with a standard deviation of 0.01 ounces. Define the random variable X in words. X = \_\_\_\_\_\_\_\_\_\_\_\_.
>
> **2** . A normal distribution has a mean of 61 and a standard deviation of 15. What is the median?
>
> **3** . X ~ N(1, 2) σ = \_\_\_\_\_\_\_
>
> **4** . A company manufactures rubber balls. The mean diameter of a ball is 12 cm with a standard deviation of 0.2 cm. Define the random variable X in words. X = \_\_\_\_\_\_\_\_\_\_\_\_\_\_.
>
> **5** . X ~ N(–4, 1) What is the median?
>
> **6** . X ~ N(3, 5) σ = \_\_\_\_\_\_\_
>
> ![[c189-059.webp|46]]
>
> **7** . X ~ N(–2, 1) μ = \_\_\_\_\_\_\_
>
> **8** . What does a z-score measure?
>
> **9** . What does standardizing a normal distribution do to the mean?
>
> **10** . Is X ~ N(0, 1) a standardized normal distribution? Why or why not?
>
> **11** . What is the z-score of x = 12, if it is two standard deviations to the right of the mean?
>
> **12** . What is the z-score of x = 9, if it is 1.5 standard deviations to the left of the mean?
>
> **13** . What is the z-score of x = –2, if it is 2.78 standard deviations to the right of the mean?
>
> **14** . What is the z-score of x = 7, if it is 0.133 standard deviations to the left of the mean?
>
> **15** . Suppose X ~ N(2, 6). What value of x has a z-score of three?
>
> **16** . Suppose X ~ N(8, 1). What value of x has a z-score of –2.25?
>
> **17** . Suppose X ~ N(9, 5). What value of x has a z-score of –0.5?
>
> **18** . Suppose X ~ N(2, 3). What value of x has a z-score of –0.67?
>
> **19** . Suppose X ~ N(4, 2). What value of x is 1.5 standard deviations to the left of the mean?
>
> **20** . Suppose X ~ N(4, 2). What value of x is two standard deviations to the right of the mean?
>
> **21** . Suppose X ~ N(8, 9). What value of x is 0.67 standard deviations to the left of the mean?
>
> **22** . Suppose X ~ N(–1, 2). What is the z-score of x = 2?
>
> **23** . Suppose X ~ N(12, 6). What is the z-score of x = 2?
>
> **24** . Suppose X ~ N(9, 3). What is the z-score of x = 9?
>
> **25** . Suppose a normal distribution has a mean of six and a standard deviation of 1.5. What is the z-score of x = 5.5?
>
> **26** . In a normal distribution, x = 5 and z = –1.25. This tells you that x = 5 is \_\_\_\_ standard deviations to the \_\_\_\_ (right or left) of the mean.
>
> **27** . In a normal distribution, x = 3 and z = 0.67. This tells you that x = 3 is \_\_\_\_ standard deviations to the \_\_\_\_ (right or left) of the mean.
>
> **28** . In a normal distribution, x = –2 and z = 6. This tells you that x = –2 is \_\_\_\_ standard deviations to the \_\_\_\_ (right or left) of the mean.
>
> **29** . In a normal distribution, x = –5 and z = –3.14. This tells you that x = –5 is \_\_\_\_ standard deviations to the \_\_\_\_ (right or left) of the mean.
>
> **30** . In a normal distribution, x = 6 and z = –1.7. This tells you that x = 6 is \_\_\_\_ standard deviations to the \_\_\_\_ (right or left) of the mean.
>
> **31** . About what percent of x values from a normal distribution lie within one standard deviation (left and right) of the mean of that distribution?
>
> **32** . About what percent of the x values from a normal distribution lie within two standard deviations (left and right) of the mean of that distribution?
>
> **33** . About what percent of x values lie between the second and third standard deviations (both sides)?
>
> **34** . Suppose X ~ N(15, 3). Between what x values does 68.27% of the data lie? The range of x values is centered at the mean of the distribution (i.e., 15).
>
> **35** . Suppose X ~ N(–3, 1). Between what x values does 95.45% of the data lie? The range of x values is centered at the mean of the distribution(i.e., –3).
>
> **36** . Suppose X ~ N(–3, 1). Between what x values does 34.14% of the data lie?
>
> **37** . About what percent of x values lie between the mean and three standard deviations?
>
> **38** . About what percent of x values lie between the mean and one standard deviation?
>
> ![[c189-060.webp|46]]
>
> **39** . About what percent of x values lie between the first and second standard deviations from the mean (both sides)?
>
> **40** . About what percent of x values lie between the first and third standard deviations(both sides)?
>
> Use the following information to answer the next two exercises: The life of wearable fitness devices is normally distributed with mean of 4.1 years and a standard deviation of 1.3 years. A wearable fitness device is guaranteed for three years. We are interested in the length of time a wearable fitness device lasts.
>
> **41** . Define the random variable X in words. X = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_.
>
> **42** . X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> #### 6.2 Using the Normal Distribution
>
> **43** . How would you represent the area to the left of one in a probability statement?
>
> ![[c189-061.webp|237]]
>
> **44** . What is the area to the right of one?
>
> ![[c189-062.webp|237]]
>
> **45** . Is P(x < 1) equal to P(x ≤ 1)? Why?
>
> **46** . How would you represent the area to the left of three in a probability statement?
>
> ![[c189-063.webp|237]]
>
> **47** . What is the area to the right of three?
>
> ![[c189-064.webp|46]]
>
> ![[c189-065.webp|237]]
>
> **48** . If the area to the left of x in a normal distribution is 0.123, what is the area to the right of x?
>
> **49** . If the area to the right of x in a normal distribution is 0.543, what is the area to the left of x?
>
> Use the following information to answer the next four exercises:
>
> X ~ N(54, 8)
>
> **50** . Find the probability that x > 56.
>
> **51** . Find the probability that x < 30.
>
> **52** . Find the 80th percentile.
>
> **53** . Find the 60th percentile.
>
> **54** . X ~ N(6, 2) Find the probability that x is between three and nine.
>
> **55** . X ~ N(–3, 4) Find the probability that x is between one and four.
>
> **56** . X ~ N(4, 5) Find the maximum of x in the bottom quartile.
>
> **57** . Use the following information to answer the next three exercise: The life of wearable fitness devices is normally distributed with a mean of 4.1 years and a standard deviation of 1.3 years. A wearable fitness device is guaranteed for three years. We are interested in the length of time a wearable fitness device lasts. Find the probability that a wearable fitness device will break down during the guarantee period.
>
> a. Sketch the situation. Label and scale the axes. Shade the region corresponding to the probability.
>
> ![[c189-066.webp|255]]
>
> b. P(0 < x < \_\_\_\_\_\_\_\_\_\_\_\_) = \_\_\_\_\_\_\_\_\_\_\_ (Use zero for the minimum value of x.)
>
> **58** . Find the probability that a wearable fitness device will last between 2.8 and six years. a. Sketch the situation. Label and scale the axes. Shade the region corresponding to the probability.
>
> ![[c189-067.webp|46]]
>
> ![[c189-068.webp|255]]
>
> b. P(\_\_\_\_\_\_\_\_\_\_ < x < \_\_\_\_\_\_\_\_\_\_) = \_\_\_\_\_\_\_\_\_\_
>
> **59** . Find the 70th percentile of the distribution for the time a wearable fitness device lasts. a. Sketch the situation. Label and scale the axes. Shade the region corresponding to the lower 70%.
>
> ![[c189-069.webp|255]]
>
> b. P(x < k) = \_\_\_\_\_\_\_\_\_\_ Therefore, k = \_\_\_\_\_\_\_\_\_

## Homework

> [!sec]- Read Homework
> #### 6.1 The Standard Normal Distribution
>
> Use the following information to answer the next two exercises: The patient recovery time from a particular surgical procedure is normally distributed with a mean of 5.3 days and a standard deviation of 2.1 days.
>
> **60** . What is the median recovery time? a. 2.7 b. 5.3
>
> **61** . What is the z-score for a patient who takes ten days to recover? a. 1.5 b. 0.2
>
> **62** . The length of time to find a parking space at 9 A.M. follows a normal distribution with a mean of five minutes and a standard deviation of two minutes. If the mean is significantly greater than the standard deviation, which of the following statements is true?
>
> I. The data cannot follow the uniform distribution. II. The data cannot follow the exponential distribution.. III. The data cannot follow the normal distribution.
>
> a. I only b. II only c. III only d. I, II, and III
>
> **63** . The heights of the 430 National Basketball Association players were listed on team rosters at the start of a recent season. The heights of basketball players have an approximate normal distribution with mean, µ = 79 inches and a standard deviation, σ = 3.89 inches. For each of the following heights, calculate the z-score and interpret it using complete sentences.
>
> ![[c189-070.webp|46]]
>
> a. 77 inches b. 85 inches c. If an NBA player reported his height had a z-score of 3.5, would you believe him? Explain your answer.
>
> **64** . The systolic blood pressure (given in millimeters) of males has an approximately normal distribution with mean µ = 125 and standard deviation σ = 14. Systolic blood pressure for males follows a normal distribution.
>
> a. Calculate the z-scores for the male systolic blood pressures 100 and 150 millimeters. b. If a male friend of yours said he thought his systolic blood pressure was 2.5 standard deviations below the mean, but that he believed his blood pressure was between 100 and 150 millimeters, what would you say to him?
>
> **65** . Kyle’s doctor told him that the z-score for his systolic blood pressure is 1.75. Which of the following is the best interpretation of this standardized score? The systolic blood pressure (given in millimeters) of males has an approximately normal distribution with mean µ = 125 and standard deviation σ = 14. If X = a systolic blood pressure score then X ~ N (125, 14).
>
> a. Which answer(s) is/are correct?
>
> i. Kyle’s systolic blood pressure is 175. ii. Kyle’s systolic blood pressure is 1.75 times the average blood pressure of men his age. iii. Kyle’s systolic blood pressure is 1.75 above the average systolic blood pressure of men his age. iv. Kyles’s systolic blood pressure is 1.75 standard deviations above the average systolic blood pressure for b. Calculate Kyle’s blood pressure.
>
> **66** . Height and weight are two measurements used to track a child’s development. The World Health Organization measures child development by comparing the weights of children who are the same height and the same gender. In 2009, weights for all 80 cm girls in the reference population had a mean µ = 10.2 kg and standard deviation σ = 0.8 kg. Weights are normally distributed. X ~ N(10.2, 0.8). Calculate the z-scores that correspond to the following weights and interpret them.
>
> a. 11 kg b. 7.9 kg c. 12.2 kg
>
> **67** . During a certain year, 1,475,623 students heading to college took the SAT. The distribution of scores in the math section of the SAT follows a normal distribution with mean µ = 520 and standard deviation σ = 115.
>
> a. Calculate the z-score for an SAT score of 720. Interpret it using a complete sentence. b. What math SAT score is 1.5 standard deviations above the mean? What can you say about this SAT score?
>
> c. During a different year, the SAT math test had a mean of 514 and standard deviation 117. The ACT math test is an alternate to the SAT and is approximately normally distributed with mean 21 and standard deviation 5.3. If one person took the SAT math test and scored 700 and a second person took the ACT math test and scored 30, who did better with respect to the test they took?
>
> #### 6.2 Using the Normal Distribution
>
> Use the following information to answer the next two exercises: The patient recovery time from a particular surgical procedure is normally distributed with a mean of 5.3 days and a standard deviation of 2.1 days.
>
> **68** . What is the probability of spending more than two days in recovery? a. 0.0580 b. 0.8447 c. 0.0553 d. 0.9420
>
> **69** . The 90th percentile for recovery times is? a. 8.89 b. 7.07
>
> ![[c189-071.webp|46]]
>
> Use the following information to answer the next three exercises: The length of time it takes to find a parking space at 9 A.M. follows a normal distribution with a mean of five minutes and a standard deviation of two minutes.
>
> **70** . Based upon the given information and numerically justified, would you be surprised if it took less than one minute to find a parking space?
>
> c. Unable to determine
>
> **71** . Find the probability that it takes at least eight minutes to find a parking space. a. 0.0001 b. 0.9270 c. 0.1862 d. 0.0668
>
> **72** . Seventy percent of the time, it takes more than how many minutes to find a parking space? a. 1.24 b. 2.41
>
> **73** . According to a study done by De Anza students, the height for Asian adult males is normally distributed with an average of 66 inches and a standard deviation of 2.5 inches. Suppose one Asian adult male is randomly chosen. Let X = height of the individual.
>
> a. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) b. Find the probability that the person is between 65 and 69 inches. Include a sketch of the graph, and write a probability statement. c. Would you expect to meet many Asian adult males over 72 inches? Explain why or why not, and justify your answer numerically.
>
> **74** . IQ is normally distributed with a mean of 100 and a standard deviation of 15. Suppose one individual is randomly chosen. Let X = IQ of an individual.
>
> a. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) b. Find the probability that the person has an IQ greater than 120. Include a sketch of the graph, and write a probability statement. c. MENSA is an organization whose members have the top 2% of all IQs. Find the minimum IQ needed to qualify for the MENSA organization. Sketch the graph, and write the probability statement. d. The middle 50% of IQs fall between what two values? Sketch the graph and write the probability statement.
>
> **75** . The percent of fat calories that a person in America consumes each day is normally distributed with a mean of about 36 and a standard deviation of 10. Suppose that one individual is randomly chosen. Let X = percent of fat calories.
>
> a. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) b. Find the probability that the percent of fat calories a person consumes is more than 40. Graph the situation.
>
> Shade in the area to be determined. c. Find the maximum number for the lower quarter of percent of fat calories. Sketch the graph and write the probability statement.
>
> **76** . Suppose that the distance of fly balls hit to the outfield (in baseball) is normally distributed with a mean of 250 feet and a standard deviation of 50 feet.
>
> a. If X = distance in feet for a fly ball, then X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) b. If one fly ball is randomly chosen from this distribution, what is the probability that this ball traveled fewer than 220 feet? Sketch the graph. Scale the horizontal axis X. Shade the region corresponding to the probability. Find the probability. c. Find the 80th percentile of the distribution of fly balls. Sketch the graph, and write the probability statement.
>
> ![[c189-072.webp|46]]
>
> **77** . In China, four-year-olds average three hours a day unsupervised. Most of the unsupervised children live in rural areas, considered safe. Suppose that the standard deviation is 1.5 hours and the amount of time spent alone is normally distributed. We randomly select one Chinese four-year-old living in a rural area. We are interested in the amount of time the child spends alone per day.
>
> a. In words, define the random variable X. b. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> c. Find the probability that the child spends less than one hour per day unsupervised. Sketch the graph, and write the probability statement. d. What percent of the children spend over ten hours per day unsupervised? e. Seventy percent of the children spend at least how long per day unsupervised?
>
> **78** . In a certain presidential election, Alaska’s 40 election districts averaged 1,956.8 votes per district for Candidate A. The standard deviation was 572.3. (There are only 40 election districts in Alaska.) The distribution of the votes per district for Candidate A was bell-shaped. Let X = number of votes for Candidate A for an election district.
>
> a. State the approximate distribution of X. b. Is 1,956.8 a population mean or a sample mean? How do you know?
>
> c. Find the probability that a randomly selected district had fewer than 1,600 votes for Candidate A. Sketch the graph and write the probability statement. d. Find the probability that a randomly selected district had between 1,800 and 2,000 votes for Candidate A. e. Find the third quartile for votes for Candidate A.
>
> **79** . Suppose that the duration of a particular type of criminal trial is known to be normally distributed with a mean of 21 days and a standard deviation of seven days. a. In words, define the random variable X. b. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> c. If one of the trials is randomly chosen, find the probability that it lasted at least 24 days. Sketch the graph and write the probability statement. d. Sixty percent of all trials of this type are completed within how many days?
>
> **80** . A motorcycle racer averages 129.71 seconds per 2.5 mile lap (in a seven-lap race) with a standard deviation of 2.28 seconds. The distribution of their race times is normally distributed. We are interested in one of their randomly selected laps.
>
> a. In words, define the random variable X. b. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> c. Find the percent of the racer's laps that are completed in less than 130 seconds. d. The fastest 3% of the racer's laps are under \_\_\_\_\_. e. The middle 80% of the racer's laps are from \_\_\_\_\_\_\_ seconds to \_\_\_\_\_\_\_ seconds.
>
> **81** . Thuy Dau, Ngoc Bui, Sam Su, and Lan Voung conducted a survey as to how long customers at Lucky claimed to wait in the checkout line until their turn. Let X = time in line. Table 6.3 displays the ordered real data (in minutes):
>
> ![[c189-073.webp|189]]
>
> ![[c189-074.webp|46]]
>
> ![[c189-075.webp|189]]
>
> a. Calculate the sample mean and the sample standard deviation. b. Construct a histogram.
>
> c. Draw a smooth curve through the midpoints of the tops of the bars. d. In words, describe the shape of your histogram and smooth curve. e. Let the sample mean approximate μ and the sample standard deviation approximate σ. The distribution of X can then be approximated by X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) f. Use the distribution in part e to calculate the probability that a person will wait fewer than 6.1 minutes. g. Determine the cumulative relative frequency for waiting less than 6.1 minutes. h. Why aren’t the answers to part f and part g exactly the same?
>
> i. Why are the answers to part f and part g as close as they are? j. If only ten customers has been surveyed rather than 50, do you think the answers to part f and part g would have been closer together or farther apart? Explain your conclusion.
>
> **82** . Suppose that Ric and Anita attend different colleges. Ric’s GPA is the same as the average GPA at their school. Anita’s GPA is 0.70 standard deviations above her school average. In complete sentences, explain why each of the following statements may be false.
>
> a. Ric’s actual GPA is lower than Anita’s actual GPA. b. Ric is not passing because their z-score is zero.
>
> c. Anita is in the 70th percentile of students at her college.
>
> **83** . Table 6.4 shows a sample of the maximum capacity (maximum number of spectators) of sports stadiums. The table does not include horse-racing or motor-racing stadiums.
>
> ![[c189-076.webp|291]]
>
> a. Calculate the sample mean and the sample standard deviation for the maximum capacity of sports stadiums
>
> (the data).
>
> ![[c189-077.webp|46]]
>
> b. Construct a histogram.
>
> c. Draw a smooth curve through the midpoints of the tops of the bars of the histogram. d. In words, describe the shape of your histogram and smooth curve. e. Let the sample mean approximate μ and the sample standard deviation approximate σ. The distribution of X can then be approximated by X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_). f. Use the distribution in part e to calculate the probability that the maximum capacity of sports stadiums is less than 67,000 spectators. g. Determine the cumulative relative frequency that the maximum capacity of sports stadiums is less than
>
> 67,000 spectators. Hint: Order the data and count the sports stadiums that have a maximum capacity less than 67,000. Divide by the total number of sports stadiums in the sample. h. Why aren’t the answers to part f and part g exactly the same?
>
> **84** . An expert witness for a paternity lawsuit testifies that the length of a pregnancy is normally distributed with a mean of 280 days and a standard deviation of 13 days. The person who is being sued for lack of child support was out of the country from 240 to 306 days before the birth of the child, so the pregnancy would have been less than 240 days or more than 306 days long if he was the biological parent. The birth was uncomplicated, and the child needed no medical intervention. What is the probability that he was NOT the parent? What is the probability that he could be the parent? Calculate the z-scores first, and then use those to calculate the probability.
>
> **85** . An automotive factory can build an average of 6,000 cars and trucks a week. Generally, 10% of the cars were defective coming off the assembly line. Suppose we draw a random sample of n = 100 cars. Let X represent the number of defective cars in the sample. What can we say about X in regard to the 68-95-99.7 empirical rule (one standard deviation, two standard deviations and three standard deviations from the mean are being referred to)? Assume a normal distribution for the defective cars in the sample.
>
> **86** . We flip a coin 100 times (n = 100) and note that it only comes up heads 20% (p = 0.20) of the time. The mean and standard deviation for the number of times the coin lands on heads is µ = 20 and σ = 4 (verify the mean and standard deviation). Solve the following:
>
> a. There is about a 68% chance that the number of heads will be somewhere between \_\_\_ and \_\_\_. b. There is about a \_\_\_\_chance that the number of heads will be somewhere between 12 and 28.
>
> c. There is about a \_\_\_\_ chance that the number of heads will be somewhere between eight and 32.
>
> **87** . A \$1 scratch off lotto ticket will be a winner one out of five times. Out of a shipment of n = 190 lotto tickets, find the probability for the lotto tickets that there are a. somewhere between 34 and 54 prizes. b. somewhere between 54 and 64 prizes.
>
> c. more than 64 prizes.
>
> **88** . On average, 28% of 18 to 34 year olds check social media before getting out of bed in the morning. Suppose this percentage follows a normal distribution with a standard deviation of 5%.
>
> a. Find the probability that the percent of 18 to 34-year-olds who check social media before getting out of bed in the morning is at least 30. b. Find the 95th percentile, and express it in a sentence.

## References

> [!sec]- Read References
> #### 6.1 The Standard Normal Distribution
>
> “Blood Pressure of Males and Females.” StatCruch, 2013. Available online at http://www.statcrunch.com/5.0/ viewreport.php?reportid=11960 (accessed May 14, 2013).
>
> “The Use of Epidemiological Tools in Conflict-affected populations: Open-access educational resources for policy-makers:
>
> Calculation of z-scores.” London School of Hygiene and Tropical Medicine, 2009. Available online at http://conflict.lshtm.ac.uk/page\_125.htm (accessed May 14, 2013).
>
> “2012 College-Bound Seniors Total Group Profile Report.” CollegeBoard, 2012. Available online at http://media.collegeboard.com/digitalServices/pdf/research/TotalGroup-2012.pdf (accessed May 14, 2013).
>
> “Digest of Education Statistics: ACT score average and standard deviations by sex and race/ethnicity and percentage of
>
> ACT test takers, by selected composite score ranges and planned fields of study: Selected years, 1995 through 2009.” National Center for Education Statistics. Available online at http://nces.ed.gov/programs/digest/d09/tables/ dt09\_147.asp (accessed May 14, 2013).
>
> ![[c189-078.webp|46]]
>
> Data from the San Jose Mercury News.
>
> Data from The World Almanac and Book of Facts.
>
> “List of stadiums by capacity.” Wikipedia. Available online at https://en.wikipedia.org/wiki/List\_of\_stadiums\_by\_capacity
>
> (accessed May 14, 2013).
>
> Data from the National Basketball Association. Available online at www.nba.com (accessed May 14, 2013).
>
> #### 6.2 Using the Normal Distribution
>
> “Naegele’s rule.” Wikipedia. Available online at http://en.wikipedia.org/wiki/Naegele's\_rule (accessed May 14, 2013).
>
> “403: NUMMI.” Chicago Public Media & Ira Glass, 2013. Available online at http://www.thisamericanlife.org/radio- archives/episode/403/nummi (accessed May 14, 2013).
>
> “Scratch-Off Lottery Ticket Playing Tips.” WinAtTheLottery.com, 2013. Available online at http://www.winatthelottery.com/ public/department40.cfm (accessed May 14, 2013).
>
> “Smart Phone Users, By The Numbers.” Visual.ly, 2013. Available online at http://visual.ly/smart-phone-users-numbers
>
> (accessed May 14, 2013).
>
> “Facebook Statistics.” Statistics Brain. Available online at http://www.statisticbrain.com/facebook-statistics/(accessed May
>
> ![[c189-079.webp|84]]
>
> **1** . ounces of water in a bottle
>
> **9** . The mean becomes zero.
>
> **13** . z = 2.78
>
> **15** . x = 20
>
> **17** . x = 6.5
>
> **21** . x = 1.97
>
> **23** . z = –1.67
>
> **25** . z ≈ –0.33
>
> **27** . 0.67, right
>
> **29** . 3.14, left
>
> **31** . about 68%
>
> **33** . about 4%
>
> **35** . between –5 and –1
>
> ![[c189-080.webp|46]]
>
> **37** . about 50%
>
> **39** . about 27%
>
> **41** . The lifetime of a wearable fitness device measured in years.
>
> **43** . P(x < 1)
>
> **45** . Yes, because they are the same in a continuous distribution: P(x = 1) = 0
>
> **47** . 1 – P(x < 3) or P(x > 3)
>
> **49** . 1 – 0.543 = 0.457
>
> **51** . 0.0013
>
> **53** . 56.03
>
> **55** . 0.1186
>
> **57** . a. Answers may vary. b. 3, 0.1979
>
> **59** . a. Answers may vary. b. 0.70, 4.78 years
>
> **63** . a. Use the z-score formula. z = –0.5141. The height of 77 inches is 0.5141 standard deviations below the mean. An
>
> NBA player whose height is 77 inches is shorter than average. b. Use the z-score formula. z = 1.5424. The height 85 inches is 1.5424 standard deviations above the mean. An
>
> NBA player whose height is 85 inches is taller than average. c. Height = 79 + 3.5(3.89) = 92.615 inches, which is taller than 7 feet, 8 inches. There are very few NBA players this tall so the answer is no, not likely.
>
> **65** . a. iv b. Kyle’s blood pressure is equal to 125 + (1.75)(14) = 149.5.
>
> **67** . Let X = an SAT math score and Y = an ACT math score. Use the z-score formula. a. X = 720 : . The exam score of 720 is 1.74 standard deviations above the mean of 520.
>
> b. z = 1.5
>
> The math SAT score is 520 + 1.5(115) ≈ 692.5. The exam score of 692.5 is 1.5 standard deviations above the mean of 520.
>
> c. = ≈ 1.59, the z-score for the SAT. = ≈ 1.70, the z-scores for the ACT. With respect to the test they took, the person who took the ACT did better (has the higher z-score).
>
> **73** . a. X ~ N(66, 2.5) b. 0.5404 c. No, the probability that an Asian male is over 72 inches tall is 0.0082
>
> ![[c189-081.webp|46]]
>
> **75** . a. X ~ N(36, 10) b. The probability that a person consumes more than 40% of their calories as fat is 0.3446.
>
> c. Approximately 25% of people consume less than 29.26% of their calories as fat.
>
> **77** . a. X = number of hours that a Chinese four-year-old in a rural area is unsupervised during the day. b. X ~ N(3, 1.5)
>
> c. The probability that the child spends less than one hour a day unsupervised is 0.0918. d. The probability that a child spends over ten hours a day unsupervised is less than 0.0001. e. 2.21 hours
>
> **79** . a. X = the distribution of the number of days a particular type of criminal trial will take b. X ~ N(21, 7)
>
> c. The probability that a randomly selected trial will last more than 24 days is 0.3336. d. 22.77
>
> **81** . a. mean = 5.51, s = 2.15 b. Answers may vary.
>
> c. Answers may vary. d. Answers may vary. e. X ~ N(5.51, 2.15)
>
> f. 0.6029 g. The cumulative frequency for less than 6.1 minutes is 0.64. h. The answers to part f and part g are not exactly the same, because the normal distribution is only an approximation to the real one. i. The answers to part f and part g are close, because a normal distribution is an excellent approximation when the sample size is greater than 30. j. The approximation would have been less accurate, because the smaller sample size means that the data does not fit normal curve as well.
>
> **83** . 1. mean = 60,136 s = 10,468 2. Answers will vary. 3. Answers will vary. 4. Answers will vary. 5. X ~ N(60136, 10468) 6. 0.7440 7. The cumulative relative frequency is 43/60 = 0.717. 8. The answers for part f and part g are not the same, because the normal distribution is only an approximation.
>
> **85** . n = 100; p = 0.1; q = 0.9 μ = np = (100)(0.10) = 10 σ = = = 3 i. z = ±1: x1 = µ + zσ = 10 + 1(3) = 13 and x2 = µ – zσ = 10 – 1(3) = 7. 68% of the defective cars will fall between seven and 13. ii. z = ±2: x1 = µ + zσ = 10 + 2(3) = 16 and x2 = µ – zσ = 10 – 2(3) = 4. 95 % of the defective cars will fall between four and 16 iii. z = ±3: x1 = µ + zσ = 10 + 3(3) = 19 and x2 = µ – zσ = 10 – 3(3) = 1. 99.7% of the defective cars will fall between one
>
> **87** . n = 190; p = = 0.2; q = 0.8 μ = np = (190)(0.2) = 38 σ = = = 5.5136 a. For this problem: P(34 < x < 54) = normalcdf(34,54,48,5.5136) = 0.7641 b. For this problem: P(54 < x < 64) = normalcdf(54,64,48,5.5136) = 0.0018 c. For this problem: P(x > 64) = normalcdf(64,1099,48,5.5136) = 0.0000012 (approximately 0)
>
> ![[c189-082.webp|46]]

> [!pagefoot]
> [[189 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
