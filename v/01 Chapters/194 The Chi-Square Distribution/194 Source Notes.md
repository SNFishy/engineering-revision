---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 194
page: "source"
field: "stats"
title: "194 The Chi-Square Distribution"
pdf_pages: [575, 628]
tags: ["oc/ch194", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 194"]]})
```

> [!tabs]
> **Source** [[194 Simple Notes|Simple]] [[194 Trainers|Trainers]] [[194 Derivations|Derivs]] [[194 Flashcards|Flashcards]] [[194 Practice Questions|Questions]] [[194 Exam Paper|Paper]] [[194 Definitions|Defs]] [[194 Equations|Eqns]] [[193 Source Notes|◀ 193]] [[195 Source Notes|195 ▶]]

# 194 · The Chi-Square Distribution

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 194, "strip": true})
```

> [!hero] Chapter 194 · Source Notes
> Verbatim text of OpenStax, *Introductory Statistics 2e* (Illowsky and Dean). CC BY 4.0. Access for free at openstax.org. Book pages 575–628 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 194, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 194})
```

## Contents
[[#Introduction|Introduction]] · [[#Chapter Objectives|Chapter Objectives]] · [[#11.1 Facts About the Chi-Square Distribution|11.1]] · [[#11.3 Test of Independence|11.3]] · [[#11.4 Test for Homogeneity|11.4]] · [[#11.5 Comparison of the Chi-Square Tests|11.5]] · [[#11.7 Lab 1: Chi-Square Goodness-of-Fit|11.7]] · [[#Lab 1: Chi-Square Goodness-of-Fit Class Time:|Lab 1: Chi-Square Goodness-of-Fit Clas…]] · [[#11.8 Lab 2: Chi-Square Test of Independence|11.8]] · [[#Lab 2: Chi-Square Test of Independence Class Time:|Lab 2: Chi-Square Test of Independence…]] · [[#Key Terms|Key Terms]] · [[#Practice|Practice]] · [[#References|References]]

## Introduction

> [!sec]- Read Introduction
> ![[c194-001.webp|720]]

## Chapter Objectives

> [!sec]- Read Chapter Objectives
> By the end of this chapter, the student should be able to:
>
> Interpret the chi-square probability distribution as the sample size changes. Conduct and interpret chi-square goodness-of-fit hypothesis tests. Conduct and interpret chi-square test of independence hypothesis tests. Conduct and interpret chi-square homogeneity hypothesis tests. Conduct and interpret chi-square single variance hypothesis tests.
>
> ![[c194-002.webp|153]]
>
> Have you ever wondered if lottery numbers were evenly distributed or if some numbers occurred with a greater frequency? How about if the types of movies people preferred were different across different age groups? What about if a coffee machine was dispensing approximately the same amount of coffee each time? You could answer these questions by conducting a hypothesis test.
>
> You will now study a new distribution, one that is used to determine the answers to such questions. This distribution is called the chi-square distribution.
>
> In this chapter, you will learn the three major applications of the chi-square distribution:
>
> 1. the goodness-of-fit test, which determines if data fit a particular distribution, such as in the lottery example 2. the test of independence, which determines if events are independent, such as in the movie example 3. the test of a single variance, which tests variability, such as in the coffee example
>
> ![[c194-003.webp|585]]
>
> Though the chi-square distribution depends on calculators or computers for most of the calculations, there is a table available (see Appendix G NOTEs for the TI-83, 83+, 84, 84+ Calculators). TI-83+ and TI-84 calculator instructions are included in the text.
>
> ![[c194-004.webp|585]]
>
> Look in the sports section of a newspaper or on the Internet for some sports data (baseball averages, basketball scores, golf tournament scores, football odds, swimming times, and the like). Plot a histogram and a boxplot using your data. See if you can determine a probability distribution that your data fits. Have a discussion with the class about your choice.

## 11.1 Facts About the Chi-Square Distribution

> [!sec]- Read 11.1
> The notation for the chi-square distribution is:
>
> where df = degrees of freedom which depends on how chi-square is being used. (If you want to practice calculating chisquare probabilities then use df = n - 1. The degrees of freedom for the three major uses are each calculated differently.)
>
> For the χ2 distribution, the population mean is μ = df and the population standard deviation is .
>
> The random variable is shown as χ2, but may be any upper case letter.
>
> The random variable for a chi-square distribution with k degrees of freedom is the sum of k independent, squared standard normal variables.
>
> χ2 = (Z1)2 + (Z2)2 + ... + (Zk)2
>
> 1. The curve is nonsymmetrical and skewed to the right. 2. There is a different chi-square curve for each df.
>
> ![[c194-005.webp|293]]
>
> 3. The test statistic for any test is always greater than or equal to zero. 4. When df > 90, the chi-square curve approximates the normal distribution. For X ~ the mean, μ = df = 1,000 and the standard deviation, σ = = 44.7. Therefore, X ~ N(1,000, 44.7), approximately.
>
> 5. The mean, μ, is located just to the right of the peak.
>
> ![[c194-006.webp|407]]
>
> In this type of hypothesis test, you determine whether the data "fit" a particular distribution or not. For example, you may suspect your unknown data fit a binomial distribution. You use a chi-square test (meaning the distribution for the hypothesis test is chi-square) to determine if there is a fit or not. The null and the alternative hypotheses for this test may be written in sentences or may be stated as equations or inequalities.
>
> The test statistic for a goodness-of-fit test is:
>
> ![[c194-007.webp|56]]
>
> - O = observed values (data)
>
> - E = expected values (from theory)
>
> - k = the number of different data cells or categories
>
> The observed values are the data values and the expected values are the values you would expect to get if the
>
> **null hypothesis were true.** There are n terms of the form .
>
> The number of degrees of freedom is df = (number of categories – 1).
>
> **The goodness-of-fit test is almost always right-tailed.** If the observed values and the corresponding expected values are not close to each other, then the test statistic can get very large and will be way out in the right tail of the chi-square curve.
>
> ![[c194-008.webp|585]]
>
> ![[c194-009.webp|88]]
>
> Absenteeism of college students from math classes is a major concern to math instructors because missing class appears to increase the drop rate. Suppose that a study was done to determine if the actual student absenteeism rate follows faculty perception. The faculty expected that a group of 100 students would miss class according to Table 11.1.
>
> ![[c194-010.webp|334]]
>
> Table 11.1
>
> ![[c194-011.webp|334]]
>
> Table 11.1
>
> A random survey across all mathematics courses was then done to determine the actual number (observed) of absences in a course. The chart in Table 11.2 displays the results of that survey.
>
> ![[c194-012.webp|320]]
>
> Table 11.2
>
> Determine the null and alternative hypotheses needed to conduct a goodness-of-fit test.
>
> **H0:** Student absenteeism fits faculty perception.
>
> The alternative hypothesis is the opposite of the null hypothesis.
>
> **Ha:** Student absenteeism does not fit faculty perception.
>
> **Problem** a. Can you use the information as it appears in the charts to conduct the goodness-of-fit test?
>
> **Solution** a. No. Notice that the expected number of absences for the "12+" entry is less than five (it is two). Combine that group with the "9–11" group to create new tables where the number of students for each entry are at least five. The new results are in Table 11.3 and Table 11.4.
>
> ![[c194-013.webp|334]]
>
> Table 11.3
>
> ![[c194-014.webp|320]]
>
> Table 11.4
>
> **Problem** b. What is the number of degrees of freedom (df)?
>
> **Solution** b. There are four "cells" or categories in each of the new tables.
>
> df = number of cells – 1 = 4 – 1 = 3
>
> ![[c194-015.webp|585]]
>
> ![[c194-016.webp|585]]
>
> ![[c194-017.webp|88]]
>
> **Problem** Employers want to know which days of the week employees are absent in a five-day work week. Most employers would like to believe that employees are absent equally during the week. Suppose a random sample of 60 managers were asked on which day of the week they had the highest number of employee absences. The results were distributed as in Table 11.7. For the population of employees, do the days for the highest number of absences occur with equal frequencies during a five-day work week? Test at a 5% significance level.
>
> ![[c194-018.webp|412]]
>
> Table 11.7 Day of the Week Employees were Most Absent
>
> **Solution** The null and alternative hypotheses are:
>
> - H0: The absent days occur with equal frequencies, that is, they fit a uniform distribution.
>
> - Ha: The absent days occur with unequal frequencies, that is, they do not fit a uniform distribution.
>
> If the absent days occur with equal frequencies, then, out of 60 absent days (the total in the sample: 15 + 12 + 9 + 9 + 15 = 60), there would be 12 absences on Monday, 12 on Tuesday, 12 on Wednesday, 12 on Thursday, and 12 on Friday. These numbers are the expected (E) values. The values in the table are the observed (O) values or data.
>
> This time, calculate the χ2 test statistic by hand. Make a chart with the following headings and fill in the columns:
>
> - Expected (E) values (12, 12, 12, 12, 12)
>
> - Observed (O) values (15, 12, 9, 9, 15)
>
> - (O – E)
>
> - (O – E)2
>
> ![[c194-019.webp|53]]
>
> Now add (sum) the last column. The sum is three. This is the χ2 test statistic.
>
> To find the p-value, calculate P(χ2 > 3). This test is right-tailed. (Use a computer or calculator to find the p-value. You should get p-value = 0.5578.)
>
> The dfs are the number of cells – 1 = 5 – 1 = 4
>
> ![[c194-020.webp|585]]
>
> Next, complete a graph like the following one with the proper labeling and shading. (You should shade the right tail.)
>
> ![[c194-021.webp|223]]
>
> The decision is not to reject the null hypothesis.
>
> **Conclusion:** At a 5% level of significance, from the sample data, there is not sufficient evidence to conclude that the absent days do not occur with equal frequencies.
>
> ![[c194-022.webp|585]]
>
> TI-83+ and some TI-84 calculators do not have a special program for the test statistic for the goodness-of-fit test. The next example Example 11.3 has the calculator instructions. The newer TI-84 calculators have in STAT TESTS the test
>
> ![[c194-023.webp|585]]
>
> Teachers want to know which night each week their students are doing most of their homework. Most teachers think that students do homework equally throughout the week. Suppose a random sample of 56 students were asked on which night of the week they did the most homework. The results were distributed as in Table 11.8.
>
> From the population of students, do the nights for the highest number of students doing the majority of their homework occur with equal frequencies during a week? What type of hypothesis test should you use?
>
> ![[c194-024.webp|88]]
>
> One study indicates that the number of streaming services that American families have is distributed (this is the given distribution for the American population) as in Table 11.9.
>
> ![[c194-025.webp|225]]
>
> Table 11.9
>
> The table contains expected (E) percents.
>
> A random sample of 600 families in the far western United States resulted in the data in Table 11.10.
>
> ![[c194-026.webp|239]]
>
> Table 11.10
>
> The table contains observed (O) frequency values.
>
> **Problem** At the 1% significance level, does it appear that the distribution "number of streaming services" of far western United States families is different from the distribution for the American population as a whole?
>
> **Solution** This problem asks you to test whether the far western United States families distribution fits the distribution of the American families. This test is always right-tailed.
>
> The first table contains expected percentages. To get expected (E) frequencies, multiply the percentage by 600. The expected frequencies are shown in Table 11.11.
>
> ![[c194-027.webp|342]]
>
> Table 11.11
>
> ![[c194-028.webp|342]]
>
> Table 11.11
>
> Therefore, the expected frequencies are 60, 96, 330, 66, and 48. In the TI calculators, you can let the calculator do the math. For example, instead of 60, enter 0.10\*600.
>
> H0: The "number of streaming services" distribution of far western United States families is the same as the "number of streaming services" distribution of the American population.
>
> Ha: The "number of streaming services" distribution of far western United States families is different from the "number of streaming services" distribution of the American population.
>
> ![[c194-029.webp|585]]
>
> **Calculate the test statistic:** χ2 = 29.65
>
> ![[c194-030.webp|285]]
>
> **Probability statement:** p-value = P(χ2 > 29.65) = 0.000006
>
> Compare α and the p-value:
>
> - α = 0.01
>
> - p-value = 0.000006
>
> So, α > p-value.
>
> **Make a decision:** Since α > p-value, reject Ho.
>
> This means you reject the belief that the distribution for the far western states is the same as that of the American population as a whole.
>
> **Conclusion:** At the 1% significance level, from the data, there is sufficient evidence to conclude that the "number of streaming services" distribution for the far western United States is different from the "number of streaming services" distribution for the American population as a whole.
>
> ![[c194-031.webp|585]]
>
> ![[c194-032.webp|585]]
>
> data) into a first list and the expected values (the values you expect if the null hypothesis is true) into a second list. Press STAT TESTS and Chi2 GOF. Enter the list names for the Observed list and the Expected list. Enter the degrees
>
> ![[c194-033.webp|585]]
>
> The expected percentage of the number of pets students have in their homes is distributed (this is the given distribution for the student population of the United States) as in Table 11.12.
>
> At the 1% significance level, does it appear that the distribution “number of pets” of students in the Eastern United States is different from the distribution for the United States student population as a whole? What is the p-value?
>
> ![[c194-034.webp|88]]
>
> **Problem** Suppose you flip two coins 100 times. The results are 20 HH, 27 HT, 30 TH, and 23 TT. Are the coins fair? Test at a 5% significance level.
>
> **Solution** This problem can be set up as a goodness-of-fit problem. The sample space for flipping two fair coins is {HH, HT, TH, TT}. Out of 100 flips, you would expect 25 HH, 25 HT, 25 TH, and 25 TT. This is the expected distribution. The question, "Are the coins fair?" is the same as saying, "Does the distribution of the coins (20 HH, 27 HT, 30 TH, 23 TT) fit the expected distribution?"
>
> **Random Variable:** Let X = the number of heads in one flip of the two coins. X takes on the values 0, 1, 2. (There are 0, 1, or 2 heads in the flip of two coins.) Therefore, the number of cells is three. Since X = the number of heads, the observed frequencies are 20 (for two heads), 57 (for one head), and 23 (for zero heads or both tails). The expected frequencies are 25 (for two heads), 50 (for one head), and 25 (for zero heads or both tails). This test is right-tailed.
>
> **H0** : The coins are fair.
>
> **Ha** : The coins are not fair.
>
> **Distribution for the test:** where df = 3 – 1 = 2.
>
> **Calculate the test statistic:** χ2 = 2.14
>
> ![[c194-035.webp|285]]
>
> **Probability statement:** p-value = P(χ2 > 2.14) = 0.3430
>
> Compare α and the p-value:
>
> - α = 0.05
>
> - p-value = 0.3430 α < p-value.
>
> **Make a decision:** Since α < p-value, do not reject H0.
>
> **Conclusion:** There is insufficient evidence to conclude that the coins are not fair.
>
> ![[c194-036.webp|585]]
>
> data) into a first list and the expected values (the values you expect if the null hypothesis is true) into a second list. Press STAT TESTS and Chi2 GOF. Enter the list names for the Observed list and the Expected list. Enter the degrees
>
> ![[c194-037.webp|585]]
>
> Students in a social studies class hypothesize that the literacy rates across the world for every region are 82%. Table 11.14 shows the actual literacy rates across the world broken down by region. What are the test statistic and the degrees of freedom?

## 11.3 Test of Independence

> [!sec]- Read 11.3
> Tests of independence involve using a contingency table of observed (data) values.
>
> The test statistic for a test of independence is similar to that of a goodness-of-fit test:
>
> ![[c194-038.webp|57]]
>
> - O = observed values
>
> - E = expected values
>
> - i = the number of rows in the table
>
> - j = the number of columns in the table
>
> There are terms of the form .
>
> **A test of independence determines whether two factors are independent or not.** You first encountered the term independence in Probability Topics. As a review, consider the following example.
>
> ![[c194-039.webp|585]]
>
> ![[c194-040.webp|88]]
>
> Suppose A = a speeding violation in the last year and B = a cell phone user while driving. If A and B are independent then P(A AND B) = P(A)P(B). A AND B is the event that a driver received a speeding violation last year and also used a cell phone while driving. Suppose, in a study of drivers who received speeding violations in the last year, and who used cell phone while driving, that 755 people were surveyed. Out of the 755, 70 had a speeding violation and 685 did not; 305 used cell phones while driving and 450 did not.
>
> Let y = expected number of drivers who used a cell phone while driving and received speeding violations.
>
> If A and B are independent, then P(A AND B) = P(A)P(B). By substitution,
>
> ![[c194-041.webp|146]]
>
> About 28 people from the sample are expected to use cell phones while driving and to receive speeding violations.
>
> In a test of independence, we state the null and alternative hypotheses in words. Since the contingency table consists of two factors, the null hypothesis states that the factors are independent and the alternative hypothesis states that they are not independent (dependent). If we do a test of independence using the example, then the null hypothesis is:
>
> H0: Being a cell phone user while driving and receiving a speeding violation are independent events.
>
> If the null hypothesis were true, we would expect about 28 people to use cell phones while driving and to receive a speeding violation.
>
> **The test of independence is always right-tailed** because of the calculation of the test statistic. If the expected and observed values are not close together, then the test statistic is very large and way out in the right tail of the chi-square curve, as it is in a goodness-of-fit.
>
> The number of degrees of freedom for the test of independence is:
>
> df = (number of columns - 1)(number of rows - 1)
>
> The following formula calculates the expected number (E):
>
> ![[c194-042.webp|145]]
>
> ![[c194-043.webp|585]]
>
> A sample of 300 students is taken. Of the students surveyed, 50 were music students, while 250 were not. Ninetyseven were on the honor roll, while 203 were not. If we assume being a music student and being on the honor roll are independent events, what is the expected number of music students who are also on the honor roll?
>
> ![[c194-044.webp|88]]
>
> In a volunteer group, adults 21 and older volunteer from one to nine hours each week to spend time with a disabled senior citizen. The program recruits among community college students, four-year college students, and nonstudents. In Table 11.15 is a sample of the adult volunteers and the number of hours they volunteer per week.
>
> ![[c194-045.webp|416]]
>
> Table 11.15 Number of Hours Worked Per Week by Volunteer Type (Observed) The table contains observed (O) values (data).
>
> **Problem** Is the number of hours volunteered independent of the type of volunteer?
>
> **Solution** The observed table and the question at the end of the problem, "Is the number of hours volunteered independent of the type of volunteer?" tell you this is a test of independence. The two factors are number of hours volunteered and type of volunteer. This test is always right-tailed.
>
> H0: The number of hours volunteered is independent of the type of volunteer.
>
> Ha: The number of hours volunteered is dependent on the type of volunteer.
>
> The expected results are in Table 11.16.
>
> ![[c194-046.webp|346]]
>
> **Table 11.16 Number of Hours Worked Per Week by Volunteer Type (Expected)** The table contains expected (E) values (data).
>
> For example, the calculation for the expected frequency for the top left cell is
>
> ![[c194-047.webp|260]]
>
> **Calculate the test statistic:** χ2 = 12.99 (calculator or computer)
>
> Distribution for the test:
>
> df = (3 columns – 1)(3 rows – 1) = (2)(2) = 4
>
> ![[c194-048.webp|285]]
>
> **Probability statement:** p-value=P(χ2 > 12.99) = 0.0113
>
> **Compare α and the p-value:** Since no α is given, assume α = 0.05. p-value = 0.0113. α > p-value.
>
> **Make a decision:** Since α > p-value, reject H0. This means that the factors are not independent.
>
> **Conclusion:** At a 5% level of significance, from the data, there is sufficient evidence to conclude that the number of hours volunteered and the type of volunteer are dependent on one another.
>
> For the example in Table 11.15, if there had been another type of volunteer, teenagers, what would the degrees of freedom be?
>
> ![[c194-049.webp|585]]
>
> ![[c194-050.webp|585]]
>
> The Bureau of Labor Statistics gathers data about employment in the United States. A sample is taken to calculate the number of U.S. citizens working in one of several industry sectors over time. Table 11.17 shows the results:
>
> We want to know if the change in the number of jobs is independent of the change in years. State the null and alternative hypotheses and the degrees of freedom.
>
> ![[c194-051.webp|88]]
>
> De Anza College is interested in the relationship between anxiety level and the need to succeed in school. A random sample of 400 students took a test that measured anxiety level and need to succeed in school. Table 11.18 shows the results. De Anza College wants to know if anxiety level and need to succeed in school are independent events.
>
> ![[c194-052.webp|507]]
>
> Table 11.18 Need to Succeed in School vs. Anxiety Level
>
> **Problem** a. How many high anxiety level students are expected to have a high need to succeed in school?
>
> **Solution** a. The column total for a high anxiety level is 57. The row total for high need to succeed in school is 155. The sample size or total surveyed is 400.
>
> ![[c194-053.webp|245]]
>
> The expected number of students who have a high anxiety level and a high need to succeed in school is about 22.
>
> **Problem** b. If the two variables are independent, how many students do you expect to have a low need to succeed in school and a med-low level of anxiety?
>
> **Solution** b. The column total for a med-low anxiety level is 63. The row total for a low need to succeed in school is 52. The sample size or total surveyed is 400.
>
> ![[c194-054.webp|181]]
>
> The expected number of students who have a low need to succeed in school and a med-low level of anxiety is 8.
>
> ![[c194-055.webp|585]]
>
> Refer back to the information in Try It 11.6. How many service providing jobs are there expected to be in 2020? How many nonagriculture wage and salary jobs are there expected to be in 2020?

## 11.4 Test for Homogeneity

> [!sec]- Read 11.4
> The goodness–of–fit test can be used to decide whether a population fits a given distribution, but it will not suffice to decide whether two populations follow the same unknown distribution. A different test, called the test for homogeneity, can be used to draw a conclusion about whether two populations have the same distribution. To calculate the test statistic for a test for homogeneity, follow the same procedure as with the test of independence.
>
> ![[c194-056.webp|585]]
>
> Hypotheses
>
> H0: The distributions of the two populations are the same.
>
> Ha: The distributions of the two populations are not the same.
>
> **Test Statistic** Use a test statistic. It is computed in the same way as the test for independence.
>
> **Degrees of Freedom (df)** df = number of columns - 1
>
> **Requirements** All values in the table must be greater than or equal to five.
>
> **Common Uses** Comparing two populations. For example: men vs. women, before vs. after, east vs. west. The variable is categorical with more than two possible response values.
>
> ![[c194-057.webp|88]]
>
> **Problem** Do men and women college students have the same distribution of living arrangements? Use a level of significance of 0.05. Suppose that 250 randomly selected men college students and 300 randomly selected women college students were asked about their living arrangements: dormitory, apartment, with parents, other. The results are shown in Table 11.19. Do male and female college students have the same distribution of living arrangements?
>
> ![[c194-058.webp|320]]
>
> Table 11.19 Distribution of Living Arragements for College Men and College Women
>
> **Solution** H0: The distribution of living arrangements for men college students is the same as the distribution of living arrangements for women college students.
>
> Ha: The distribution of living arrangements for men college students is not the same as the distribution of living arrangements for women college students.
>
> **Degrees of Freedom (df):** df = number of columns – 1 = 4 – 1 = 3
>
> Distribution for the test:
>
> **Calculate the test statistic:** χ2 = 10.1287 (calculator or computer)
>
> **Probability statement:** p-value = P(χ2 >10.1287) = 0.0175
>
> ![[c194-059.webp|585]]
>
> **Compare α and the p-value:** Since no α is given, assume α = 0.05. p-value = 0.0175. α > p-value.
>
> **Make a decision:** Since α > p-value, reject H0. This means that the distributions are not the same.
>
> **Conclusion:** At a 5% level of significance, from the data, there is sufficient evidence to conclude that the distributions of living arrangements for men and women college students are not the same.
>
> Notice that the conclusion is only that the distributions are not the same. We cannot use the test for homogeneity to draw any conclusions about how they differ.
>
> ![[c194-060.webp|585]]
>
> Do families and singles have the same distribution of cars? Use a level of significance of 0.05. Suppose that 100 randomly selected families and 200 randomly selected singles were asked what type of car they drove: sport, sedan, hatchback, truck, van/SUV. The results are shown in Table 11.20. Do families and singles have the same distribution of cars? Test at a level of significance of 0.05.
>
> ![[c194-061.webp|88]]
>
> **Problem** Both before and after a recent earthquake, surveys were conducted asking voters which of the three candidates they planned on voting for in the upcoming city council election. Has there been a change since the earthquake? Use a level of significance of 0.05. Table 11.21 shows the results of the survey. Has there been a change in the distribution of voter preferences since the earthquake?
>
> ![[c194-062.webp|200]]
>
> Table 11.21
>
> **Solution** H0: The distribution of voter preferences was the same before and after the earthquake.
>
> Ha: The distribution of voter preferences was not the same before and after the earthquake.
>
> **Degrees of Freedom (df):** df = number of columns – 1 = 3 – 1 = 2
>
> Distribution for the test:
>
> **Calculate the test statistic** : χ2 = 3.2603 (calculator or computer)
>
> **Probability statement:** p-value=P(χ2 > 3.2603) = 0.1959
>
> ![[c194-063.webp|585]]
>
> **Compare α and the p-value:** α = 0.05 and the p-value = 0.1959. α < p-value.
>
> **Make a decision:** Since α < p-value, do not reject Ho.
>
> **Conclusion:** At a 5% level of significance, from the data, there is insufficient evidence to conclude that the distribution of voter preferences was not the same before and after the earthquake.
>
> ![[c194-064.webp|585]]
>
> Ivy League schools receive many applications, but only some can be accepted. At the schools listed in Table 11.22, two types of applications are accepted: regular and early decision.
>
> ![[c194-065.webp|585]]
>
> applications accepted. State the null and alternative hypotheses, the degrees of freedom and the test statistic, sketch the graph of the p-value, and draw a conclusion about the test of homogeneity.

## 11.5 Comparison of the Chi-Square Tests

> [!sec]- Read 11.5
> You have seen the χ2 test statistic used in three different circumstances. The following bulleted list is a summary that will help you decide which χ2 test is the appropriate one to use.
>
> - Goodness-of-Fit: Use the goodness-of-fit test to decide whether a population with an unknown distribution "fits" a known distribution. In this case there will be a single qualitative survey question or a single outcome of an experiment from a single population. Goodness-of-Fit is typically used to see if the population is uniform (all outcomes occur with equal frequency), the population is normal, or the population is the same as another population with a known distribution. The null and alternative hypotheses are: H0: The population fits the given distribution. Ha: The population does not fit the given distribution.
>
> - Independence: Use the test for independence to decide whether two variables (factors) are independent or dependent. In this case there will be two qualitative survey questions or experiments and a contingency table will be constructed. The goal is to see if the two variables are unrelated (independent) or related (dependent). The null and alternative hypotheses are: H0: The two variables (factors) are independent. Ha: The two variables (factors) are dependent.
>
> - Homogeneity: Use the test for homogeneity to decide if two populations with unknown distributions have the same distribution as each other. In this case there will be a single qualitative survey question or experiment given to two different populations. The null and alternative hypotheses are: H0: The two populations follow the same distribution. Ha: The two populations have different distributions. 11.6 Test of a Single Variance
>
> A test of a single variance assumes that the underlying distribution is normal. The null and alternative hypotheses are stated in terms of the population variance (or population standard deviation). The test statistic is:
>
> - n = the total number of data
>
> - s2 = sample variance
>
> - σ2 = population variance
>
> You may think of s as the random variable in this test. The number of degrees of freedom is df = n - 1. A test of a single variance may be right-tailed, left-tailed, or two-tailed. Example 11.10 will show you how to set up the null and alternative hypotheses. The null and alternative hypotheses contain statements about the population variance.
>
> ![[c194-066.webp|93]]
>
> **Problem** Math instructors are not only interested in how their students do on exams, on average, but how the exam scores vary. To many instructors, the variance (or standard deviation) may be more important than the average.
>
> Suppose a math instructor believes that the standard deviation for his final exam is five points. One of his best students thinks otherwise. The student claims that the standard deviation is more than five points. If the student were to conduct a hypothesis test, what would the null and alternative hypotheses be?
>
> **Solution** Even though we are given the population standard deviation, we can set up the test using the population variance as follows.
>
> - H0: σ2 = 52
>
> - Ha: σ2 > 52
>
> ![[c194-067.webp|585]]
>
> A SCUBA instructor wants to record the collective depths each of his students dives during their checkout. He is interested in how the depths vary, even though everyone should have been at the same depth. He believes the standard deviation is three feet. His assistant thinks the standard deviation is less than three feet. If the instructor were to conduct a test, what would the null and alternative hypotheses be?
>
> ![[c194-068.webp|93]]
>
> **Problem** With individual lines at its various windows, a post office finds that the standard deviation for normally distributed waiting times for customers on Friday afternoon is 7.2 minutes. The post office experiments with a single, main waiting line and finds that for a random sample of 25 customers, the waiting times for customers have a standard deviation of 3.5 minutes.
>
> With a significance level of 5%, test the claim that a single line causes lower variation among waiting times (shorter waiting times) for customers.
>
> **Solution** Since the claim is that a single line causes less variation, this is a test of a single variance. The parameter is the population variance, σ2, or the population standard deviation, σ.
>
> **Random Variable:** The sample standard deviation, s, is the random variable. Let s = standard deviation for the waiting times.
>
> - H0: σ2 = 7.22
>
> - Ha: σ2 < 7.22
>
> The word "less" tells you this is a left-tailed test.
>
> **Distribution for the test:** , where:
>
> - n = the number of customers sampled
>
> - df = n – 1 = 25 – 1 = 24
>
> Calculate the test statistic:
>
> ![[c194-069.webp|212]]
>
> where n = 25, s = 3.5, and σ = 7.2.
>
> ![[c194-070.webp|285]]
>
> **Probability statement:** p-value = P ( χ2 < 5.67) = 0.000042
>
> **Compare α and the p-value:** α = 0.05; p-value = 0.000042; α > p-value
>
> **Make a decision:** Since α > p-value, reject H0. This means that you reject σ2 = 7.22. In other words, you do not think the variation in waiting times is 7.2 minutes; you think the variation in waiting times is less.
>
> **Conclusion:** At a 5% level of significance, from the data, there is sufficient evidence to conclude that a single line causes a lower variation among the waiting times or with a single line, the customer waiting times vary less than 7.2 minutes.
>
> ![[c194-071.webp|585]]
>
> ![[c194-072.webp|585]]
>
> The FCC conducts broadband speed tests to measure how much data per second passes between a consumer’s computer and the internet. At a certain point in time, the standard deviation of Internet speeds across Internet Service Providers (ISPs) was 12.2 percent. Suppose a sample of 15 ISPs is taken, and the standard deviation is 13.2. An analyst claims that the standard deviation of speeds is more than what was reported. State the null and alternative hypotheses, compute the degrees of freedom, the test statistic, sketch the graph of the p-value, and draw a conclusion. Test at the 1% significance level.

## 11.7 Lab 1: Chi-Square Goodness-of-Fit

> [!sec]- Read 11.7
> ![[c194-073.webp|720]]
>
> #### Stats Lab

## Lab 1: Chi-Square Goodness-of-Fit Class Time:

> [!sec]- Read Lab 1: Chi-Square Goodness-of-Fit Clas…
> Student Learning Outcome
>
> - The student will evaluate data collected to determine if they fit either the uniform or exponential distributions.
>
> **Collect the Data** Go to your local supermarket. Ask 30 people as they leave for the total amount on their grocery receipts. (Or, ask three cashiers for the last ten amounts. Be sure to include the express lane, if it is open.)
>
> ![[c194-074.webp|585]]
>
> 1. Record the values.
>
> ![[c194-075.webp|81]]
>
> Table 11.23
>
> 2. Construct a histogram of the data. Make five to six intervals. Sketch the graph using a ruler and pencil. Scale the axes.
>
> ![[c194-076.webp|396]]
>
> 3. Calculate the following: a. \_\_\_\_\_\_\_\_ b. s = \_\_\_\_\_\_\_\_ c. s2 = \_\_\_\_\_\_\_\_
>
> **Uniform Distribution** Test to see if grocery receipts follow the uniform distribution.
>
> 1. Using your lowest and highest values, X ~ U (\_\_\_\_\_\_\_, \_\_\_\_\_\_\_) 2. Divide the distribution into fifths. 3. Calculate the following: a. lowest value = \_\_\_\_\_\_\_\_\_ b. 20th percentile = \_\_\_\_\_\_\_\_\_ c. 40th percentile = \_\_\_\_\_\_\_\_\_ d. 60th percentile = \_\_\_\_\_\_\_\_\_ e. 80th percentile = \_\_\_\_\_\_\_\_\_ f. highest value = \_\_\_\_\_\_\_\_\_
>
> 4. For each fifth, count the observed number of receipts and record it. Then determine the expected number of receipts and record that.
>
> ![[c194-077.webp|163]]
>
> Table 11.24
>
> 5. H0: \_\_\_\_\_\_\_\_ 6. Ha: \_\_\_\_\_\_\_\_ 7. What distribution should you use for a hypothesis test? 8. Why did you choose this distribution? 9. Calculate the test statistic. 10. Find the p-value.
>
> 11. Sketch a graph of the situation. Label and scale the x-axis. Shade the area corresponding to the p-value.
>
> ![[c194-078.webp|376]]
>
> 12. State your decision. 13. State your conclusion in a complete sentence.
>
> Exponential Distribution
>
> Test to see if grocery receipts follow the exponential distribution with decay parameter .
>
> 1. Using as the decay parameter, X ~ Exp(\_\_\_\_\_\_\_\_\_).
>
> 2. Calculate the following: a. lowest value = \_\_\_\_\_\_\_\_ b. first quartile = \_\_\_\_\_\_\_\_ c. 37th percentile = \_\_\_\_\_\_\_\_ d. median = \_\_\_\_\_\_\_\_ e. 63rd percentile = \_\_\_\_\_\_\_\_ f. 3rd quartile = \_\_\_\_\_\_\_\_ g. highest value = \_\_\_\_\_\_\_\_
>
> 3. For each cell, count the observed number of receipts and record it. Then determine the expected number of receipts and record that.
>
> ![[c194-079.webp|158]]
>
> Table 11.25
>
> 4. H0: \_\_\_\_\_\_\_\_ 5. Ha: \_\_\_\_\_\_\_\_ 6. What distribution should you use for a hypothesis test? 7. Why did you choose this distribution? 8. Calculate the test statistic. 9. Find the p-value.
>
> 10. Sketch a graph of the situation. Label and scale the x-axis. Shade the area corresponding to the p-value.
>
> ![[c194-080.webp|376]]
>
> 11. State your decision. 12. State your conclusion in a complete sentence.
>
> Discussion Questions
>
> 1. Did your data fit either distribution? If so, which? 2. In general, do you think it’s likely that data could fit more than one distribution? In complete sentences, explain why or why not.

## 11.8 Lab 2: Chi-Square Test of Independence

> [!sec]- Read 11.8
> ![[c194-081.webp|720]]
>
> #### Stats Lab

## Lab 2: Chi-Square Test of Independence Class Time:

> [!sec]- Read Lab 2: Chi-Square Test of Independence…
> Student Learning Outcome
>
> - The student will evaluate if there is a significant relationship between favorite type of snack and gender.
>
> Collect the Data
>
> 1. Using your class as a sample, complete the following chart. Ask each other what your favorite snack is, then total the results. NoteYou may need to combine two food categories so that each cell has an expected value of at least five.
>
> ![[c194-082.webp|532]]
>
> Table 11.26 Favorite type of snack
>
> 2. Looking at Table 11.26, does it appear to you that there is a dependence between gender and favorite type of snack food? Why or why not?
>
> **Hypothesis Test** Conduct a hypothesis test to determine if the factors are independent:
>
> 1. H0: \_\_\_\_\_\_\_\_ 2. Ha: \_\_\_\_\_\_\_\_ 3. What distribution should you use for a hypothesis test? 4. Why did you choose this distribution? 5. Calculate the test statistic. 6. Find the p-value. 7. Sketch a graph of the situation. Label and scale the x-axis. Shade the area corresponding to the p-value.
>
> ![[c194-083.webp|437]]
>
> 8. State your decision. 9. State your conclusion in a complete sentence.
>
> Discussion Questions
>
> 1. Is the conclusion of your study the same as or different from your answer to answer to question two under Collect the Data? 2. Why do you think that occurred?
>
> ![[c194-084.webp|46]]

## Key Terms

> [!sec]- Read Key Terms
> **Contingency Table** a table that displays sample values for two different factors that may be dependent or contingent on one another; it facilitates determining conditional probabilities. Chapter Review
>
> #### 11.1 Facts About the Chi-Square Distribution
>
> The chi-square distribution is a useful tool for assessment in a series of problem categories. These problem categories include primarily (i) whether a data set fits a particular distribution, (ii) whether the distributions of two populations are the same, (iii) whether two events might be independent, and (iv) whether there is a different variability than expected within a population.
>
> An important parameter in a chi-square distribution is the degrees of freedom df in a given problem. The random variable in the chi-square distribution is the sum of squares of df standard normal variables, which must be independent. The key characteristics of the chi-square distribution also depend directly on the degrees of freedom.
>
> The chi-square distribution curve is skewed to the right, and its shape depends on the degrees of freedom df. For df > 90, the curve approximates the normal distribution. Test statistics based on the chi-square distribution are always greater than or equal to zero. Such application tests are almost always right-tailed tests.
>
> #### 11.2 Goodness-of-Fit Test
>
> To assess whether a data set fits a specific distribution, you can apply the goodness-of-fit hypothesis test that uses the chi-square distribution. The null hypothesis for this test states that the data come from the assumed distribution. The test compares observed values against the values you would expect to have if your data followed the assumed distribution. The test is almost always right-tailed. Each observation or cell category must have an expected value of at least five.
>
> #### 11.3 Test of Independence
>
> To assess whether two factors are independent or not, you can apply the test of independence that uses the chi-square distribution. The null hypothesis for this test states that the two factors are independent. The test compares observed values to expected values. The test is right-tailed. Each observation or cell category must have an expected value of at least 5.
>
> #### 11.4 Test for Homogeneity
>
> To assess whether two data sets are derived from the same distribution—which need not be known, you can apply the test for homogeneity that uses the chi-square distribution. The null hypothesis for this test states that the populations of the two data sets come from the same distribution. The test compares the observed values against the expected values if the two populations followed the same distribution. The test is right-tailed. Each observation or cell category must have an expected value of at least five.
>
> #### 11.5 Comparison of the Chi-Square Tests
>
> The goodness-of-fit test is typically used to determine if data fits a particular distribution. The test of independence makes use of a contingency table to determine the independence of two factors. The test for homogeneity determines whether two populations come from the same distribution, even if this distribution is unknown.
>
> #### 11.6 Test of a Single Variance
>
> To test variability, use the chi-square test of a single variance. The test may be left-, right-, or two-tailed, and its hypotheses are always expressed in terms of the variance (or standard deviation). Formula Review
>
> #### 11.2 Goodness-of-Fit Test
>
> #### 11.1 Facts About the Chi-Square Distribution
>
> ![[c194-085.webp|64]]
>
> goodness-of-fit test statistic where:
>
> χ2 = (Z1)2 + (Z2)2 + … (Zdf)2 chi-square distribution random variable
>
> O: observed values E: expected values μχ2 = df chi-square distribution population mean
>
> Chi-Square distribution population k: number of different data cells or categories standard deviation df = k − 1 degrees of freedom df = (i −1)(j −1) Degrees of freedom
>
> ![[c194-086.webp|46]]
>
> #### 11.3 Test of Independence
>
> #### 11.6 Test of a Single Variance
>
> Test of Independence
>
> ![[c194-087.webp|65]]
>
> Test of a single variance statistic where:
>
> - The number of degrees of freedom is equal to (number of columns - 1)(number of rows - 1).
>
> n: sample size s: sample standard deviation σ: population standard deviation
>
> - The test statistic is where O = observed values, E = expected values, i = the number of rows in the table, and j = the number of columns in the table.
>
> - If the null hypothesis is true, the expected number df = n – 1 Degrees of freedom
>
> Test of a Single Variance
>
> - Use the test to determine variation.
>
> - The degrees of freedom is the number of samples – 1.
>
> ![[c194-088.webp|129]]
>
> #### 11.4 Test for Homogeneity
>
> - The test statistic is , where n = the total
>
> ![[c194-089.webp|68]]
>
> Homogeneity test statistic where: O = number of data, s2 = sample variance, and σ2 = population variance.
>
> - The test may be left-, right-, or two-tailed.
>
> observed values E = expected values i = number of rows in data contingency table j = number of columns in data contingency table

## Practice

> [!sec]- Read Practice
> #### 11.1 Facts About the Chi-Square Distribution
>
> **1** . If the number of degrees of freedom for a chi-square distribution is 25, what is the population mean and standard deviation?
>
> **2** . If df > 90, the distribution is \_\_\_\_\_\_\_\_\_\_\_\_\_. If df = 15, the distribution is \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_.
>
> **3** . When does the chi-square curve approximate a normal distribution?
>
> **4** . Where is μ located on a chi-square curve?
>
> **5** . Is it more likely the df is 90, 20, or two in the graph?
>
> ![[c194-090.webp|160]]
>
> #### 11.2 Goodness-of-Fit Test
>
> Determine the appropriate test to be used in the next three exercises.
>
> **6** . An archeologist is calculating the distribution of the frequency of the number of artifacts they find in a dig site. Based on previous digs, the archeologist creates an expected distribution broken down by grid sections in the dig site. Once the site has been fully excavated, they compare the actual number of artifacts found in each grid section to see if their expectation was accurate.
>
> **7** . An economist is deriving a model to predict outcomes on the stock market. They create a list of expected points on the stock market index for the next two weeks. At the close of each day’s trading, The economist records the actual points on the index. They want to see how well the model matched what actually happened.
>
> **8** . A personal trainer is putting together a weight-lifting program for their clients. For a 90-day program, they expect each client to lift a specific maximum weight each week. As the program goes along, the trainer records the actual maximum weights their clients lifted. They want to know how well their expectations met with what was observed.
>
> ![[c194-091.webp|46]]
>
> Use the following information to answer the next five exercises: A teacher predicts that the distribution of grades on the final exam will be and they are recorded in Table 11.27.
>
> ![[c194-092.webp|115]]
>
> Table 11.27
>
> The actual distribution for a class of 20 is in Table 11.28.
>
> ![[c194-093.webp|113]]
>
> Table 11.28
>
> **9** . \_\_\_\_\_\_
>
> **10** . State the null and alternative hypotheses.
>
> **11** . χ2 test statistic = \_\_\_\_\_\_
>
> **12** . p-value = \_\_\_\_\_\_
>
> **13** . At the 5% significance level, what can you conclude?
>
> Use the following information to answer the next nine exercises: The cumulative number of COVID-19 related cases reported for Santa Clara County for a certain time period is broken down by ethnicity as in Table 11.29.
>
> ![[c194-094.webp|231]]
>
> Table 11.29
>
> ![[c194-095.webp|46]]
>
> The percentage of each ethnic group in Santa Clara County is as in Table 11.30.
>
> ![[c194-096.webp|585]]
>
> Table 11.30
>
> **14** . If the ethnicities of COVID-19 cases victims followed the ethnicities of the total county population, fill in the expected number of cases per ethnic group. Perform a goodness-of-fit test to determine whether the occurrence of COVID-19 cases follows the ethnicities of the general population of Santa Clara County.
>
> **15** . H0: \_\_\_\_\_\_\_
>
> **16** . Ha: \_\_\_\_\_\_\_
>
> **17** . Is this a right-tailed, left-tailed, or two-tailed test?
>
> **18** . degrees of freedom = \_\_\_\_\_\_\_
>
> **19** . χ2 test statistic = \_\_\_\_\_\_\_
>
> **20** . p-value = \_\_\_\_\_\_\_
>
> **21** . Graph the situation. Label and scale the horizontal axis. Mark the mean and test statistic. Shade in the region corresponding to the p-value.
>
> ![[c194-097.webp|376]]
>
> Let α = 0.05 Decision: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ Reason for the Decision: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ Conclusion (write out in complete sentences): \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> **22** . Does it appear that the pattern of COVID-19 cases in Santa Clara County corresponds to the distribution of ethnic groups in this county? Why or why not?
>
> ![[c194-098.webp|46]]
>
> #### 11.3 Test of Independence
>
> Determine the appropriate test to be used in the next three exercises.
>
> **23** . A pharmaceutical company is interested in the relationship between age and presentation of symptoms for a common viral infection. A random sample is taken of 500 people with the infection across different age groups.
>
> **24** . The owner of a baseball team is interested in the relationship between player salaries and team winning percentage. They take a random sample of 100 players from different organizations.
>
> **25** . A marathon runner is interested in the relationship between the brand of shoes runners wear and their run times. They take a random sample of 50 runners and records their run times as well as the brand of shoes they were wearing.
>
> Use the following information to answer the next seven exercises: Transit Railroads is interested in the relationship between travel distance and the ticket class purchased. A random sample of 200 passengers is taken. Table 11.31 shows the results. The railroad wants to know if a passenger’s choice in ticket class is independent of the distance they must travel.
>
> ![[c194-099.webp|362]]
>
> Table 11.31
>
> **26** . State the hypotheses. H0: \_\_\_\_\_\_\_ Ha: \_\_\_\_\_\_\_
>
> **27** . df = \_\_\_\_\_\_\_
>
> **28** . How many passengers are expected to travel between 201 and 300 miles and purchase second-class tickets?
>
> **29** . How many passengers are expected to travel between 401 and 500 miles and purchase first-class tickets?
>
> **30** . What is the test statistic?
>
> **31** . What is the p-value?
>
> **32** . What can you conclude at the 5% level of significance?
>
> Use the following information to answer the next eight exercises: An article in the New England Journal of Medicine, discussed a study on smokers in California and Hawaii. In one part of the report, the self-reported ethnicity and smoking levels per day were given. Of the people smoking at most ten cigarettes per day, there were 9,886 Black people, 2,745 Native Hawaiian people, 12,831 Hispanic/Latino people, 8,378 Japanese American people and 7,650 White people. Of the people smoking 11 to 20 cigarettes per day, there were 6,514 Black people, 3,062 Native Hawaiian people, 4,932 Hispanic/Latino people, 10,680 Japanese American people, and 9,877 White people. Of the people smoking 21 to 30 cigarettes per day, there were 1,671 Black people, 1,419 Native Hawaiian people, 1,406 Hispanic/Latino people, 4,715 Japanese American people, and 6,062 White people. Of the people smoking at least 31 cigarettes per day, there were 759 Black people, 788 Native Hawaiian people, 800 Latino people, 2,305 Japanese American people, and 3,970 White people.
>
> **33** . Complete the table.
>
> ![[c194-100.webp|46]]
>
> ![[c194-101.webp|555]]
>
> Table 11.32 Smoking Levels by Ethnicity (Observed)
>
> **34** . State the hypotheses. H0: \_\_\_\_\_\_\_ Ha: \_\_\_\_\_\_\_
>
> **35** . Enter expected values in Table 11.32. Round to two decimal places. Calculate the following values:
>
> **36** . df = \_\_\_\_\_\_\_
>
> **37** . test statistic = \_\_\_\_\_\_
>
> **38** . p-value = \_\_\_\_\_\_
>
> **39** . Is this a right-tailed, left-tailed, or two-tailed test? Explain why.
>
> **40** . Graph the situation. Label and scale the horizontal axis. Mark the mean and test statistic. Shade in the region corresponding to the p-value.
>
> ![[c194-102.webp|376]]
>
> State the decision and conclusion (in a complete sentence) for the following preconceived levels of α.
>
> **41** . α = 0.05 a. Decision: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ b. Reason for the decision: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ c. Conclusion (write out in a complete sentence): \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> **42** . α = 0.01 a. Decision: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ b. Reason for the decision: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ c. Conclusion (write out in a complete sentence): \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> ![[c194-103.webp|46]]
>
> #### 11.4 Test for Homogeneity
>
> **43** . A math teacher wants to see if two of their classes have the same distribution of test scores. What test should they use?
>
> **44** . What are the null and alternative hypotheses for Exercise 11.43?
>
> **45** . A market researcher wants to see if two different stores have the same distribution of sales throughout the year. What type of test should they use?
>
> **46** . A meteorologist wants to know if East and West Australia have the same distribution of storms. What type of test should they use?
>
> **47** . What condition must be met to use the test for homogeneity?
>
> Use the following information to answer the next five exercises: Do private practice doctors and hospital doctors have the same distribution of working hours? Suppose that a sample of 100 private practice doctors and 150 hospital doctors are selected at random and asked about the number of hours a week they work. The results are shown in Table 11.33.
>
> ![[c194-104.webp|263]]
>
> Table 11.33
>
> **48** . State the null and alternative hypotheses.
>
> **49** . df = \_\_\_\_\_\_\_
>
> **50** . What is the test statistic?
>
> **51** . What is the p-value?
>
> **52** . What can you conclude at the 5% significance level?
>
> #### 11.5 Comparison of the Chi-Square Tests
>
> **53** . Which test do you use to decide whether an observed distribution is the same as an expected distribution?
>
> **54** . What is the null hypothesis for the type of test from Exercise 11.53?
>
> **55** . Which test would you use to decide whether two factors have a relationship?
>
> **56** . Which test would you use to decide if two populations have the same distribution?
>
> **57** . How are tests of independence similar to tests for homogeneity?
>
> **58** . How are tests of independence different from tests for homogeneity?
>
> #### 11.6 Test of a Single Variance
>
> Use the following information to answer the next three exercises: An archer’s standard deviation for hits is six (data is measured in distance from the center of the target). An observer claims the standard deviation is less.
>
> **59** . What type of test should be used?
>
> **60** . State the null and alternative hypotheses.
>
> **61** . Is this a right-tailed, left-tailed, or two-tailed test?
>
> Use the following information to answer the next three exercises: The standard deviation of heights for students in a school is 0.81. A random sample of 50 students is taken, and the standard deviation of heights of the sample is 0.96. A researcher in charge of the study believes the standard deviation of heights for the school is greater than 0.81.
>
> **62** . What type of test should be used?
>
> **63** . State the null and alternative hypotheses.
>
> ![[c194-105.webp|46]]
>
> **64** . df = \_\_\_\_\_\_\_\_
>
> Use the following information to answer the next four exercises: The average waiting time in a doctor’s office varies. The standard deviation of waiting times in a doctor’s office is 3.4 minutes. A random sample of 30 patients in the doctor’s office has a standard deviation of waiting times of 4.1 minutes. One doctor believes the variance of waiting times is greater than originally thought.
>
> **65** . What type of test should be used?
>
> **66** . What is the test statistic?
>
> **67** . What is the p-value?
>
> **68** . What can you conclude at the 5% significance level? Homework
>
> #### 11.1 Facts About the Chi-Square Distribution
>
> Decide whether the following statements are true or false.
>
> **69** . As the number of degrees of freedom increases, the graph of the chi-square distribution looks more and more symmetrical.
>
> **70** . The standard deviation of the chi-square distribution is twice the mean.
>
> **71** . The mean and the median of the chi-square distribution are the same if df = 24.
>
> #### 11.2 Goodness-of-Fit Test
>
> For each problem, use a solution sheet to solve the hypothesis test problem. Go to Appendix E Solution Sheets for the chi-square solution sheet. Round expected frequency to two decimal places.
>
> **72** . A six-sided die is rolled 120 times. Fill in the expected frequency column. Then, conduct a hypothesis test to determine if the die is fair. The data in Table 11.34 are the result of the 120 rolls.
>
> ![[c194-106.webp|254]]
>
> Table 11.34
>
> **73** . The marital status distribution of the population of U.S. men, ages 15 and older, is as shown in Table 11.35.
>
> ![[c194-107.webp|281]]
>
> Table 11.35
>
> ![[c194-108.webp|46]]
>
> ![[c194-109.webp|281]]
>
> Table 11.35
>
> Suppose that a random sample of 400 U.S. young adults, 18 to 24 years old, yielded the following frequency distribution. We are interested in whether this age group fits the distribution of the U.S. adult population. Calculate the frequency one would expect when surveying 400 people. Fill in Table 11.35, rounding to two decimal places.
>
> ![[c194-110.webp|178]]
>
> Table 11.36
>
> Use the following information to answer the next two exercises: The columns in Table 11.37 contain the Race/Ethnicity of U.S. Public Schools for a recent year, the percentages for students using mass transit to get to school, and the Overall Student Population. Suppose the right column contains the result of a survey of 1,000 local students from that year who used mass transit to get to school.
>
> ![[c194-111.webp|585]]
>
> Table 11.37
>
> **74** . Perform a goodness-of-fit test to determine whether the local results follow the distribution of the U.S. overall student population based on ethnicity.
>
> **75** . Perform a goodness-of-fit test to determine whether the local results follow the distribution of those that use mass transit, based on ethnicity.
>
> **76** . The City of South Lake Tahoe, CA, has an Asian population of 1,419 people, out of a total population of 23,609.
>
> ![[c194-112.webp|46]]
>
> Suppose that a survey of 1,419 self-reported Asians in the Manhattan, NY, area yielded the data in Table 11.38. Conduct a goodness-of-fit test to determine if the self-reported sub-groups of Asians in the Manhattan area fit that of the Lake Tahoe area.
>
> ![[c194-113.webp|333]]
>
> Table 11.38
>
> Use the following information to answer the next two exercises: UCLA conducted a survey of more than 263,000 firstyear students from 385 colleges in fall 2005. The results of students' expected majors by gender were reported in The Chronicle of Higher Education (2/2/2006). Suppose a survey of 5,000 graduating women and 5,000 graduating men was done as a follow-up last year to determine what their actual majors were. The results are shown in the tables for Exercise 11.77 and Exercise 11.78. The second column in each table does not add to 100% because of rounding.
>
> **77** . Conduct a goodness-of-fit test to determine if the actual college majors of graduating women fit the distribution of their expected majors.
>
> ![[c194-114.webp|377]]
>
> Table 11.39
>
> ![[c194-115.webp|46]]
>
> ![[c194-116.webp|377]]
>
> Table 11.39
>
> **78** . Conduct a goodness-of-fit test to determine if the actual college majors of graduating men fit the distribution of their expected majors.
>
> ![[c194-117.webp|343]]
>
> Table 11.40
>
> Read the statement and decide whether it is true or false.
>
> **79** . In a goodness-of-fit test, the expected values are the values we would expect if the null hypothesis were true.
>
> **80** . In general, if the observed values and expected values of a goodness-of-fit test are not close together, then the test statistic can get very large and on a graph will be way out in the right tail.
>
> **81** . Use a goodness-of-fit test to determine if high school principals believe that students are absent equally during the week or not.
>
> **82** . The test to use to determine if a six-sided die is fair is a goodness-of-fit test.
>
> **83** . In a goodness-of fit test, if the p-value is 0.0113, in general, do not reject the null hypothesis.
>
> **84** . A sample of 212 commercial businesses was surveyed for recycling one commodity; a commodity here means any one type of recyclable material such as plastic or aluminum. Table 11.41 shows the business categories in the survey, the sample size of each category, and the number of businesses in each category that recycle one commodity. Based on the study, on average half of the businesses were expected to be recycling one commodity. As a result, the last column shows the expected number of businesses in each category that recycle one commodity. At the 5% significance level, perform a hypothesis test to determine if the observed number of businesses that recycle one commodity follows the uniform distribution of the expected values.
>
> ![[c194-118.webp|46]]
>
> ![[c194-119.webp|555]]
>
> Table 11.41
>
> **85** . Table 11.42 contains information from a survey among 499 participants classified according to their age groups. The second column shows the percentage of obese people per age class among the study participants. The last column comes from a different study at the national level that shows the corresponding percentages of obese people in the same age classes in the USA. Perform a hypothesis test at the 5% significance level to determine whether the survey participants are a representative sample of the USA obese population.
>
> ![[c194-120.webp|411]]
>
> Table 11.42
>
> #### 11.3 Test of Independence
>
> For each problem, use a solution sheet to solve the hypothesis test problem. Go to Appendix E for the chi-square solution sheet. Round expected frequency to two decimal places.
>
> **86** . A recent debate about where in the United States skiers believe the skiing is best prompted the following survey. Test to see if the best ski area is independent of the level of the skier.
>
> ![[c194-121.webp|287]]
>
> Table 11.43
>
> ![[c194-122.webp|46]]
>
> **87** . Car manufacturers are interested in whether there is a relationship between the size of car an individual drives and the number of people in the driver’s family (that is, whether car size and family size are independent). To test this, suppose that 800 car owners were randomly surveyed with the results in Table 11.44. Conduct a test of independence.
>
> ![[c194-123.webp|351]]
>
> Table 11.44
>
> **88** . College students may be interested in whether or not their majors have any effect on starting salaries after graduation. Suppose that 300 recent graduates were surveyed as to their majors in college and their starting salaries after graduation. Table 11.45 shows the data. Conduct a test of independence.
>
> ![[c194-124.webp|299]]
>
> Table 11.45
>
> **89** . Some travel agents claim that honeymoon hot spots vary according to age of the bride. Suppose that 280 recent brides were interviewed as to where they spent their honeymoons. The information is given in Table 11.46. Conduct a test of independence.
>
> ![[c194-125.webp|285]]
>
> Table 11.46
>
> **90** . A manager of a sports club keeps information concerning the main sport in which members participate and their ages. To test whether there is a relationship between the age of a member and their choice of sport, 643 members of the sports club are randomly selected. Conduct a test of independence.
>
> ![[c194-126.webp|46]]
>
> ![[c194-127.webp|284]]
>
> Table 11.47
>
> **91** . A major food manufacturer is concerned that the sales for its skinny french fries have been decreasing. As a part of a feasibility study, the company conducts research into the types of fries sold across the country to determine if the type of fries sold is independent of the area of the country. The results of the study are shown in Table 11.48. Conduct a test of independence.
>
> ![[c194-128.webp|282]]
>
> Table 11.48
>
> **92** . According to Dan Lenard, an independent insurance agent in the Buffalo, N.Y. area, the following is a breakdown of the amount of life insurance purchased by men in the following age groups. He is interested in whether the age of the man and the amount of life insurance purchased are independent events. Conduct a test for independence.
>
> ![[c194-129.webp|480]]
>
> Table 11.49
>
> **93** . Suppose that 600 thirty-year-olds were surveyed to determine whether or not there is a relationship between the level of education an individual has and salary. Conduct a test of independence.
>
> ![[c194-130.webp|46]]
>
> ![[c194-131.webp|555]]
>
> Table 11.50
>
> Read the statement and decide whether it is true or false.
>
> **94** . The number of degrees of freedom for a test of independence is equal to the sample size minus one.
>
> **95** . The test for independence uses tables of observed and expected data values.
>
> **96** . The test to use when determining if the college or university a student chooses to attend is related to their socioeconomic status is a test for independence.
>
> **97** . In a test of independence, the expected number is equal to the row total multiplied by the column total divided by the total surveyed.
>
> **98** . An ice cream maker performs a nationwide survey about favorite flavors of ice cream in different geographic areas of the U.S. Based on Table 11.51, do the numbers suggest that geographic location is independent of favorite ice cream flavors? Test at the 5% significance level.
>
> ![[c194-132.webp|555]]
>
> Table 11.51
>
> **99** . Table 11.52 provides a recent survey of the youngest online entrepreneurs whose net worth is estimated at one million dollars or more. Their ages range from 17 to 30. Each cell in the table illustrates the number of entrepreneurs who correspond to the specific age group and their net worth. Are the ages and net worth independent? Perform a test of independence at the 5% significance level.
>
> ![[c194-133.webp|46]]
>
> ![[c194-134.webp|458]]
>
> Table 11.52
>
> **100** . A 2013 poll in California surveyed people about taxing sugar-sweetened beverages. The results are presented in Table 11.53, and are classified by ethnic group and response type. Are the poll responses independent of the participants’ ethnic group? Conduct a test of independence at the 5% significance level.
>
> ![[c194-135.webp|521]]
>
> Table 11.53
>
> #### 11.4 Test for Homogeneity
>
> For each word problem, use a solution sheet to solve the hypothesis test problem. Go to Appendix E Solution Sheets for the chi-square solution sheet. Round expected frequency to two decimal places.
>
> **101** . A psychologist is interested in testing whether there is a difference in the distribution of personality types for business majors and social science majors. The results of the study are shown in Table 11.54. Conduct a test of homogeneity. Test at a 5% level of significance.
>
> ![[c194-136.webp|413]]
>
> Table 11.54
>
> **102** . Do men and women select different breakfasts? The breakfasts ordered by randomly selected men and women at a popular breakfast place is shown in Table 11.55. Conduct a test for homogeneity at a 5% level of significance.
>
> ![[c194-137.webp|46]]
>
> ![[c194-138.webp|326]]
>
> Table 11.55
>
> **103** . A fish and wildlife technician is interested in whether the distribution of fish caught in Green Valley Lake is the same as the distribution of fish caught in Echo Lake. Of the 191 randomly selected fish caught in Green Valley Lake, 105 were rainbow trout, 27 were other trout, 35 were bass, and 24 were catfish. Of the 293 randomly selected fish caught in Echo Lake, 115 were rainbow trout, 58 were other trout, 67 were bass, and 53 were catfish. Perform a test for homogeneity at a 5% level of significance.
>
> **104** . In a recent year, the United States had 1.5 million homeschooled students, according to the U.S. National Center for Education Statistics. In Table 11.56 you can see that parents decide to homeschool their children for different reasons, and some reasons are ranked by parents as more important than others. According to the survey results shown in the table, is the distribution of applicable reasons the same as the distribution of the most important reason? Provide your assessment at the 5% significance level. Did you expect the result you obtained?
>
> ![[c194-139.webp|549]]
>
> Table 11.56
>
> **105** . When looking at energy consumption, we are often interested in detecting trends over time and how they correlate among different countries. The information in Table 11.57 shows the average energy use (in units of kg of oil equivalent per capita) in the USA and the joint European Union countries (EU) for a specific six-year period. Do the energy use values in these two areas come from the same distribution? Perform the analysis at the 5% significance level.
>
> ![[c194-140.webp|46]]
>
> ![[c194-141.webp|325]]
>
> Table 11.57
>
> **106** . The Insurance Institute for Highway Safety collects safety information about all types of cars every year, and publishes a report of Top Safety Picks among all cars, makes, and models. Table 11.58 presents the number of Top Safety Picks in six car categories for two specific years. Analyze the table data to conclude Year 1 and Year 2. Derive your results at the 5% significance level.
>
> ![[c194-142.webp|511]]
>
> Table 11.58
>
> #### 11.5 Comparison of the Chi-Square Tests
>
> For each word problem, use a solution sheet to solve the hypothesis test problem. Go to Appendix E Solution Sheets for the chi-square solution sheet. Round expected frequency to two decimal places.
>
> **107** . Is there a difference between the distribution of community college statistics students and the distribution of university statistics students in what technology they use on their homework? Of some randomly selected community college students, 43 used a computer, 102 used a calculator with built in statistics functions, and 65 used a table from the textbook. Of some randomly selected university students, 28 used a computer, 33 used a calculator with built in statistics functions, and 40 used a table from the textbook. Conduct an appropriate hypothesis test using a 0.05 level of significance.
>
> Read the statement and decide whether it is true or false.
>
> **108** . If df = 2, the chi-square distribution has a shape that reminds us of the exponential.
>
> #### 11.6 Test of a Single Variance
>
> Use the following information to answer the next twelve exercises: Suppose an airline claims that its flights are consistently on time with an average delay of at most 15 minutes. It claims that the average delay is so consistent that the variance is no more than 150 minutes. Doubting the consistency part of the claim, a disgruntled traveler calculates the delays for his next 25 flights. The average delay for those 25 flights is 22 minutes with a standard deviation of 15 minutes.
>
> **109** . Is the traveler disputing the claim about the average or about the variance?
>
> ![[c194-143.webp|46]]
>
> **110** . A sample standard deviation of 15 minutes is the same as a sample variance of \_\_\_\_\_\_\_\_\_\_ minutes.
>
> **111** . Is this a right-tailed, left-tailed, or two-tailed test?
>
> **112** . H0: \_\_\_\_\_\_\_\_\_\_
>
> **113** . df = \_\_\_\_\_\_\_\_
>
> **114** . chi-square test statistic = \_\_\_\_\_\_\_\_
>
> **115** . p-value = \_\_\_\_\_\_\_\_
>
> **116** . Graph the situation. Label and scale the horizontal axis. Mark the mean and test statistic. Shade the p-value.
>
> **117** . Let α = 0.05 Decision: \_\_\_\_\_\_\_\_ Conclusion (write out in a complete sentence.): \_\_\_\_\_\_\_\_
>
> **118** . How did you know to test the variance instead of the mean?
>
> **119** . If an additional test were done on the claim of the average delay, which distribution would you use?
>
> **120** . If an additional test were done on the claim of the average delay, but 45 flights were surveyed, which distribution would you use?
>
> For each word problem, use a solution sheet to solve the hypothesis test problem. Go to Appendix E Solution Sheets for the chi-square solution sheet. Round expected frequency to two decimal places.
>
> **121** . A plant manager is concerned their equipment may need recalibrating. It seems that the actual weight of the 15 oz. cereal boxes it fills has been fluctuating. The standard deviation should be at most 0.5 oz. In order to determine if the machine needs to be recalibrated, 84 randomly selected boxes of cereal from the next day’s production were weighed. The standard deviation of the 84 boxes was 0.54. Does the machine need to be recalibrated?
>
> **122** . Consumers may be interested in whether the cost of a particular calculator varies from store to store. Based on surveying 43 stores, which yielded a sample mean of \$84 and a sample standard deviation of \$12, test the claim that the standard deviation is greater than \$15.
>
> **123** . Isabella, an accomplished Bay to Breakers runner, claims that the standard deviation for her time to run the 7.5 mile race is at most three minutes. To test her claim, Rupinder looks up five of her race times. They are 55 minutes, 61 minutes, 58 minutes, 63 minutes, and 57 minutes.
>
> **124** . Airline companies are interested in the consistency of the number of babies on each flight, so that they have adequate safety equipment. They are also interested in the variation of the number of babies. Suppose that an airline executive believes the average number of babies on flights is six with a variance of nine at most. The airline conducts a survey. The results of the 18 flights surveyed give a sample average of 6.4 with a sample standard deviation of 3.9. Conduct a hypothesis test of the airline executive’s belief.
>
> **125** . The number of births per woman in China is 1.6 down from 5.91 in 1966. This fertility rate has been attributed to the law passed in 1979 restricting births to one per woman. Suppose that a group of students studied whether or not the standard deviation of births per woman was greater than 0.75. They asked 50 women across China the number of births they had had. The results are shown in Table 11.59. Does the students’ survey indicate that the standard deviation is greater than 0.75?
>
> ![[c194-144.webp|135]]
>
> Table 11.59
>
> ![[c194-145.webp|46]]
>
> ![[c194-146.webp|135]]
>
> Table 11.59
>
> **126** . According to an avid aquarist, the average number of fish in a 20-gallon tank is 10, with a standard deviation of two. His friend, also an aquarist, does not believe that the standard deviation is two. They count the number of fish in 15 other 20-gallon tanks. Based on the results that follow, do you think that the standard deviation is different from two? Data: 11; 10; 9; 10; 10; 11; 11; 10; 12; 9; 7; 9; 11; 10; 11
>
> **127** . The manager of "Frenchies" is concerned that patrons are not consistently receiving the same amount of French fries with each order. The chef claims that the standard deviation for a ten-ounce order of fries is at most 1.5 oz., but the manager thinks that it may be higher. He randomly weighs 49 orders of fries, which yields a mean of 11 oz. and a standard deviation of two oz.
>
> **128** . You want to buy a specific computer. A sales representative of the manufacturer claims that retail stores sell this computer at an average price of \$1,249 with a very narrow standard deviation of \$25. You find a website that has a price comparison for the same computer at a series of stores as follows: \$1,299; \$1,229.99; \$1,193.08; \$1,279; \$1,224.95; \$1,229.99; \$1,269.95; \$1,249. Can you argue that pricing has a larger standard deviation than claimed by the manufacturer? Use the 5% significance level. As a potential buyer, what would be the practical conclusion from your analysis?
>
> **129** . A company packages apples by weight. One of the weight grades is Class A apples. Class A apples have a mean weight of 150 g, and there is a maximum allowed weight tolerance of 5% above or below the mean for apples in the same consumer package. A batch of apples is selected to be included in a Class A apple package. Given the following apple weights of the batch, does the fruit comply with the Class A grade weight tolerance requirements. Conduct an appropriate hypothesis test. (a) at the 5% significance level (b) at the 1% significance level Weights in selected apple batch (in grams): 158; 167; 149; 169; 164; 139; 154; 150; 157; 171; 152; 161; 141; 166; 172; Bringing It Together: Homework
>
> **130** . a. Explain why a goodness-of-fit test and a test of independence are generally right-tailed tests. b. If you did a left-tailed test, what would you be testing?

## References

> [!sec]- Read References
> #### 11.1 Facts About the Chi-Square Distribution
>
> Data from Parade Magazine.
>
> “HIV/AIDS Epidemiology Santa Clara County.”Santa Clara County Public Health Department, May 2011.
>
> #### 11.2 Goodness-of-Fit Test
>
> Data from the U.S. Census Bureau
>
> Data from the College Board. Available online at http://www.collegeboard.com.
>
> Data from the U.S. Census Bureau, Current Population Reports.
>
> Ma, Y., E.R. Bertone, E.J. Stanek III, G.W. Reed, J.R. Hebert, N.L. Cohen, P.A. Merriam, I.S. Ockene, “Association between
>
> Eating Patterns and Obesity in a Free-living US Adult Population.” American Journal of Epidemiology volume 158, no. 1, pages 85-92.
>
> Ogden, Cynthia L., Margaret D. Carroll, Brian K. Kit, Katherine M. Flegal, “Prevalence of Obesity in the United States,
>
> 2009–2010.” NCHS Data Brief no. 82, January 2012. Available online at http://www.cdc.gov/nchs/data/databriefs/ db82.pdf (accessed May 24, 2013).
>
> ![[c194-147.webp|46]]
>
> Stevens, Barbara J., “Multi-family and Commercial Solid Waste and Recycling Survey.” Arlington Count, VA. Available online at http://www.arlingtonva.us/departments/EnvironmentalServices/SW/file84429.pdf (accessed May 24,2013).
>
> #### 11.3 Test of Independence
>
> DiCamilo, Mark, Mervin Field, “Most Californians See a Direct Linkage between Obesity and Sugary Sodas. Two in Three
>
> Voters Support Taxing Sugar-Sweetened Beverages If Proceeds are Tied to Improving School Nutrition and Physical Activity Programs.” The Field Poll, released Feb. 14, 2013. Available online at http://field.com/fieldpollonline/ subscribers/Rls2436.pdf (accessed May 24, 2013).
>
> Harris Interactive, “Favorite Flavor of Ice Cream.” Available online at http://www.statisticbrain.com/favorite-flavor-of-ice- cream (accessed May 24, 2013)
>
> “Youngest Online Entrepreneurs List.” Available online at http://www.statisticbrain.com/youngest-online-entrepreneur- list (accessed May 24, 2013).
>
> #### 11.4 Test for Homogeneity
>
> Data from the Insurance Institute for Highway Safety, 2013. Available online at www.iihs.org/iihs/ratings (accessed May
>
> “Energy use (kg of oil equivalent per capita).” The World Bank, 2013. Available online at http://data.worldbank.org/ indicator/EG.USE.PCAP.KG.OE/countries (accessed May 24, 2013).
>
> “Parent and Family Involvement Survey of 2007 National Household Education Survey Program (NHES),” U.S. Department of Education, National Center for Education Statistics. Available online at http://nces.ed.gov/pubsearch/ pubsinfo.asp?pubid=2009030 (accessed May 24, 2013).
>
> “Parent and Family Involvement Survey of 2007 National Household Education Survey Program (NHES),” U.S. Department of Education, National Center for Education Statistics. Available online at http://nces.ed.gov/pubs2009/ 2009030\_sup.pdf (accessed May 24, 2013).
>
> #### 11.6 Test of a Single Variance
>
> “AppleInsider Price Guides.” Apple Insider, 2013. Available online at http://appleinsider.com/mac\_price\_guide (accessed
>
> May 14, 2013).
>
> Data from the World Bank, June 5, 2012. Solutions
>
> **1** . mean = 25 and standard deviation = 7.0711
>
> **3** . when the number of degrees of freedom is greater than 90
>
> **7** . a goodness-of-fit test
>
> **13** . We decline to reject the null hypothesis. There is not enough evidence to suggest that the observed test scores are significantly different from the expected test scores.
>
> **15** . H0: the distribution of COVID-19 cases follows the ethnicities of the general population of Santa Clara County.
>
> **17** . right-tailed
>
> **19** . 2016.136
>
> **21** . Graph: Answers may vary. Decision: Reject the null hypothesis. Reason for the Decision: p-value < alpha
>
> ![[c194-148.webp|46]]
>
> Conclusion (write out in complete sentences): The make-up of COVID-19 cases does not fit the ethnicities of the general population of Santa Clara County.
>
> **23** . a test of independence
>
> **25** . a test of independence
>
> **31** . 0.0435
>
> **33** . Smoking Level Per Day Black Native Hawaiian Hispanic/Latino Japanese White Totals
>
> ![[c194-149.webp|539]]
>
> Table 11.60
>
> **35** . Smoking Level Per Day Black Native Hawaiian Hispanic/Latino Japanese White
>
> ![[c194-150.webp|502]]
>
> Table 11.61
>
> **37** . 10,301.8
>
> **41** . a. Reject the null hypothesis. b. p-value < alpha c. There is sufficient evidence to conclude that smoking level is dependent on ethnic group.
>
> **43** . test for homogeneity
>
> **45** . test for homogeneity
>
> **47** . All values in the table must be greater than or equal to five.
>
> ![[c194-151.webp|46]]
>
> **51** . 0.00005
>
> **53** . a goodness-of-fit test
>
> **55** . a test for independence
>
> **57** . Answers will vary. Sample answer: Tests of independence and tests for homogeneity both calculate the test statistic the same way . In addition, all values must be greater than or equal to five.
>
> ![[c194-152.webp|72]]
>
> **59** . a test of a single variance
>
> **61** . a left-tailed test
>
> **63** . H0: σ2 = 0.812; Ha: σ2 > 0.812
>
> **65** . a test of a single variance
>
> **67** . 0.0542
>
> **73** . Marital Status Percent Expected Frequency
>
> ![[c194-153.webp|281]]
>
> Table 11.62 a. The data fits the distribution. b. The data does not fit the distribution.
>
> c. 3 d. chi-square distribution with df = 3 e. 19.27 f. 0.0002 g. Check student’s solution. h. i. Alpha = 0.05 ii. Decision: Reject null iii. Reason for decision: p-value < alpha iv. Conclusion: Data does not fit the distribution.
>
> **75** . a. H0: The local results follow the distribution of the percentage of students who use mass transit to get to school b. Ha: The local results do not follow the distribution of the percentage of students who use mass transit to get to school c. df = 5 d. chi-square distribution with df = 5 e. chi-square test statistic = 13.4 f. p-value = 0.0199 g. Answers may vary. h. i. Alpha = 0.05 ii. Decision: Reject null when a = 0.05 iii. Reason for Decision: p-value < alpha iv. Conclusion: Local data do not fit the mass transit Distribution.
>
> ![[c194-154.webp|46]]
>
> v. Decision: Do not reject null when a = 0.01 vi. Conclusion: There is insufficient evidence to conclude that local data do not follow the distribution of the of students who use mass transit.
>
> **77** . a. H0: The actual college majors of graduating women fit the distribution of their expected majors b. Ha: The actual college majors of graduating women do not fit the distribution of their expected majors c. df = 10 d. chi-square distribution with df = 10 e. test statistic = 11.48 f. p-value = 0.3211 g. Answers may vary. h. i. Alpha = 0.05 ii. Decision: Do not reject null when a = 0.05 and a = 0.01 iii. Reason for decision: p-value > alpha iv. Conclusion: There is insufficient evidence to conclude that the distribution of actual college majors of graduating women do not fit the distribution of their expected majors.
>
> **85** . The hypotheses for the goodness-of-fit test are: a. H0: Surveyed obese fit the distribution of expected obese b. Ha: Surveyed obese do not fit the distribution of expected obese
>
> Use a chi-square distribution with df = 4 to evaluate the data. The test statistic is X2 = 9.85 The P-value = 0.0431 At 5% significance level, α = 0.05. For this data, P < α. Reject the null hypothesis. At the 5% level of significance, from the data, there is sufficient evidence to conclude that the surveyed obese do not fit the distribution of expected obese.
>
> **87** . a. H0: Car size is independent of family size. b. Ha: Car size is dependent on family size.
>
> c. df = 9 d. chi-square distribution with df = 9 e. test statistic = 15.8284 f. p-value = 0.0706 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Do not reject the null hypothesis. iii. Reason for decision: p-value > alpha iv. Conclusion: At the 5% significance level, there is insufficient evidence to conclude that car size and family size are dependent.
>
> **89** . a. H0: Honeymoon locations are independent of bride’s age. b. Ha: Honeymoon locations are dependent on bride’s age.
>
> ![[c194-155.webp|46]]
>
> d. chi-square distribution with df = 9 e. test statistic = 15.7027 f. p-value = 0.0734 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Do not reject the null hypothesis. iii. Reason for decision: p-value > alpha iv. Conclusion: At the 5% significance level, there is insufficient evidence to conclude that honeymoon location and bride age are dependent.
>
> **91** . a. H0: The types of fries sold are independent of the location. b. Ha: The types of fries sold are dependent on the location.
>
> c. df = 6 d. chi-square distribution with df = 6 e. test statistic =18.8369 f. p-value = 0.0044 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Reject the null hypothesis. iii. Reason for decision: p-value < alpha iv. Conclusion: At the 5% significance level, There is sufficient evidence that types of fries and location are dependent.
>
> **93** . a. H0: Salary is independent of level of education. b. Ha: Salary is dependent on level of education.
>
> c. df = 12 d. chi-square distribution with df = 12 e. test statistic = 255.7704 f. p-value = 0 g. Answers may vary. h. Alpha: 0.05
>
> Decision: Reject the null hypothesis.
>
> Reason for decision: p-value < alpha
>
> Conclusion: At the 5% significance level, there is sufficient evidence to conclude that salary and level of education are dependent.
>
> **99** . a. H0: Age is independent of the youngest online entrepreneurs’ net worth. b. Ha: Age is dependent on the net worth of the youngest online entrepreneurs.
>
> c. df = 2 d. chi-square distribution with df = 2 e. test statistic = 1.76 f. p-value 0.4144 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Do not reject the null hypothesis. iii. Reason for decision: p-value > alpha iv. Conclusion: At the 5% significance level, there is insufficient evidence to conclude that age and net worth for the youngest online entrepreneurs are dependent.
>
> **101** . a. H0: The distribution for personality types is the same for both majors b. Ha: The distribution for personality types is not the same for both majors c. df = 4 d. chi-square with df = 4 e. test statistic = 3.01 f. p-value = 0.5568 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Do not reject the null hypothesis. iii. Reason for decision: p-value > alpha iv. Conclusion: There is insufficient evidence to conclude that the distribution of personality types is different for business and social science majors.
>
> ![[c194-156.webp|46]]
>
> **103** . a. H0: The distribution for fish caught is the same in Green Valley Lake and in Echo Lake. b. Ha: The distribution for fish caught is not the same in Green Valley Lake and in Echo Lake.
>
> c. 3 d. chi-square with df = 3 e. 11.75 f. p-value = 0.0083 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Reject the null hypothesis. iii. Reason for decision: p-value < alpha iv. Conclusion: There is evidence to conclude that the distribution of fish caught is different in Green Valley
>
> Lake and in Echo Lake
>
> **105** . a. H0: The distribution of average energy use in the USA is the same as in Europe between Year 1 and Year 6. b. Ha: The distribution of average energy use in the USA is not the same as in Europe between Year 1 and Year 6.
>
> c. df = 4 d. chi-square with df = 4 e. test statistic = 2.7434 f. p-value = 0.7395 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Do not reject the null hypothesis. iii. Reason for decision: p-value > alpha iv. Conclusion: At the 5% significance level, there is insufficient evidence to conclude that the average energy use values in the US and EU are not derived from different distributions for the period from Year 1 to Year 6.
>
> **107** . a. H0: The distribution for technology use is the same for community college students and university students. b. Ha: The distribution for technology use is not the same for community college students and university students. c. 2 d. chi-square with df = 2 e. 7.05 f. p-value = 0.0294 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Reject the null hypothesis. iii. Reason for decision: p-value < alpha iv. Conclusion: There is sufficient evidence to conclude that the distribution of technology use for statistics homework is not the same for statistics students at community colleges and at universities.
>
> **112** . H0: σ2 ≤ 150
>
> ![[c194-157.webp|46]]
>
> **116** . Answers may vary.
>
> **118** . The claim is that the variance is no more than 150 minutes.
>
> **120** . a Student's t- or normal distribution
>
> **122** . a. H0: σ = 15 b. Ha: σ > 15 c. df = 42 d. chi-square with df = 42 e. test statistic = 26.88 f. p-value = 0.9663 g. Answers may vary. h. i. Alpha = 0.05 ii. Decision: Do not reject null hypothesis. iii. Reason for decision: p-value > alpha iv. Conclusion: There is insufficient evidence to conclude that the standard deviation is greater than 15.
>
> **124** . a. H0: σ ≤ 3 b. Ha: σ > 3 c. df = 17 d. chi-square distribution with df = 17 e. test statistic = 28.73 f. p-value = 0.0371 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Reject the null hypothesis. iii. Reason for decision: p-value < alpha iv. Conclusion: There is sufficient evidence to conclude that the standard deviation is greater than three.
>
> **126** . a. H0: σ = 2 b. Ha: σ ≠ 2 c. df = 14 d. chi-square distiribution with df = 14 e. chi-square test statistic = 5.2094 f. p-value = 0.0346 g. Answers may vary. h. i. Alpha = 0.05 ii. Decision: Reject the null hypothesis iii. Reason for decision: p-value < alpha iv. Conclusion: There is sufficient evidence to conclude that the standard deviation is different than 2.
>
> **128** . The sample standard deviation is \$34.29. H0 : σ2 = 252
>
> Ha : σ2 > 252 df = n – 1 = 7.
>
> ![[c194-158.webp|219]]
>
> test statistic: ;
>
> Alpha: 0.05
>
> ![[c194-159.webp|46]]
>
> Decision: Do not reject the null hypothesis.
>
> Reason for decision: p-value > alpha
>
> Conclusion: At the 5% level, there is insufficient evidence to conclude that the variance is more than 625.
>
> **130** . a. The test statistic is always positive and if the expected and observed values are not close together, the test statistic is large and the null hypothesis will be rejected. b. Testing to see if the data fits the distribution “too well” or is too perfect.

> [!pagefoot]
> [[194 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
