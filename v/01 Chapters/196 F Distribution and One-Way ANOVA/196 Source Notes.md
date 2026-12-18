---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 196
page: "source"
field: "stats"
title: "196 F Distribution and One-Way ANOVA"
pdf_pages: [691, 730]
tags: ["oc/ch196", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 196"]]})
```

> [!tabs]
> **Source** [[196 Simple Notes|Simple]] [[196 Trainers|Trainers]] [[196 Derivations|Derivs]] [[196 Flashcards|Flashcards]] [[196 Practice Questions|Questions]] [[196 Exam Paper|Paper]] [[196 Definitions|Defs]] [[196 Equations|Eqns]] [[195 Source Notes|◀ 195]]

# 196 · F Distribution and One-Way ANOVA

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 196, "strip": true})
```

> [!hero] Chapter 196 · Source Notes
> Verbatim text of OpenStax, *Introductory Statistics 2e* (Illowsky and Dean). CC BY 4.0. Access for free at openstax.org. Book pages 691–730 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 196, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 196})
```

> [!toc]- Contents · 8 sections
> [[#Introduction|Introduction]] [[#Chapter Objectives|Chapter Objectives]] [[#13.3 Facts About the F Distribution|13.3]] [[#13.4 Test of Two Variances|13.4]] [[#13.5 Lab: One-Way ANOVA|13.5]] [[#Key Terms|Key Terms]] [[#Practice|Practice]] [[#References|References]]

## Introduction

> [!sec]- Read Introduction
> ![[c196-001.webp|720]]

## Chapter Objectives

> [!sec]- Read Chapter Objectives
> By the end of this chapter, the student should be able to:
>
> Interpret the F probability distribution as the number of groups and the sample size change. Discuss two uses for the F distribution: one-way ANOVA and the test of two variances. Conduct and interpret one-way ANOVA. Conduct and interpret hypothesis tests of two variances.
>
> ![[c196-002.webp|153]]
>
> Many statistical applications in psychology, social science, business administration, and the natural sciences involve several groups. For example, an environmentalist is interested in knowing if the average amount of pollution varies in several bodies of water. A sociologist is interested in knowing if the amount of income a person earns varies according to their upbringing. A consumer looking for a new car might compare the average gas mileage of several models.
>
> For hypothesis tests comparing averages between more than two groups, statisticians have developed a method called "Analysis of Variance" (abbreviated ANOVA). In this chapter, you will study the simplest form of ANOVA called single factor or one-way ANOVA. You will also study the F distribution, used for one-way ANOVA, and the test of two variances. This is just a very brief overview of one-way ANOVA. You will study this topic in much greater detail in future statistics courses. One-Way ANOVA, as it is presented here, relies heavily on a calculator or computer. 13.1 One-Way ANOVA
>
> The purpose of a one-way ANOVA test is to determine the existence of a statistically significant difference among several group means. The test actually uses variances to help determine if the means are equal or not. In order to perform a one-way ANOVA test, there are five basic assumptions to be fulfilled:
>
> 1. Each population from which a sample is taken is assumed to be normal. 2. All samples are randomly selected and independent. 3. The populations are assumed to have equal standard deviations (or variances). 4. The factor is a categorical variable. 5. The response is a numerical variable.
>
> #### The Null and Alternative Hypotheses
>
> The null hypothesis is simply that all the group population means are the same. The alternative hypothesis is that at least one pair of means is different. For example, if there are k groups:
>
> H0: μ1 = μ2 = μ3 = ... = μk
>
> Ha: At least two of the group means μ1, μ2, μ3, ..., μk are not equal. That is, μi ≠ μj for some i ≠ j.
>
> The graphs, a set of box plots representing the distribution of values with the group means indicated by a horizontal line through the box, help in the understanding of the hypothesis test. In the first graph (blue box plots), H0: μ1 = μ2 = μ3 and the three populations have the same distribution if the null hypothesis is true. The variance of the combined data is approximately the same as the variance of each of the populations.
>
> If the null hypothesis is false, then the variance of the combined data is larger which is caused by the different means as shown in the second graph (green box plots).
>
> ![[c196-003.webp|565]]
>
> The distribution used for the hypothesis test is a new one. It is called the F distribution, named after Sir Ronald Fisher, an English statistician. The F statistic is a ratio (a fraction). There are two sets of degrees of freedom; one for the numerator and one for the denominator.
>
> For example, if F follows an F distribution and the number of degrees of freedom for the numerator is four, and the number of degrees of freedom for the denominator is ten, then F ~ F4,10.
>
> ![[c196-004.webp|585]]
>
> The F distribution is derived from the Student's t-distribution. The values of the F distribution are squares of the corresponding values of the t-distribution. One-Way ANOVA expands the t-test for comparing more than two groups. The scope of that derivation is beyond the level of this course. It is preferable to use ANOVA when there are more than two groups instead of performing pairwise t-tests because performing multiple tests introduces the likelihood of making a Type 1 error.
>
> To calculate the F ratio, two estimates of the variance are made.
>
> 1. Variance between samples: An estimate of σ2 that is the variance of the sample means multiplied by n (when the sample sizes are the same.). If the samples are different sizes, the variance between samples is weighted to account for the different sample sizes. The variance is also called variation due to treatment or explained variation. 2. Variance within samples: An estimate of σ2 that is the average of the sample variances (also known as a pooled variance). When the sample sizes are different, the variance within samples is weighted. The variance is also called the variation due to error or unexplained variation.
>
> - SSbetween = the sum of squares that represents the variation among the different samples
>
> - SSwithin = the sum of squares that represents the variation within samples that is due to chance.
>
> To find a "sum of squares" means to add together squared quantities that, in some cases, may be weighted. We used sum of squares to calculate the sample variance and the sample standard deviation in Descriptive Statistics.
>
> MS means "mean square." MSbetween is the variance between groups, and MSwithin is the variance within groups.
>
> Calculation of Sum of Squares and Mean Square
>
> - k = the number of different groups
>
> - nj = the size of the jth group
>
> - sj = the sum of the values in the jth group
>
> - n = total number of all the values combined (total sample size: ∑nj)
>
> - x = one value: ∑x = ∑sj
>
> - Sum of squares of all values from every group combined: ∑x2
>
> ![[c196-005.webp|107]]
>
> - Total sum of squares:
>
> - Explained variation: sum of squares representing variation among the different samples: SSbetween =
>
> ![[c196-006.webp|97]]
>
> - Unexplained variation: sum of squares representing variation within samples due to chance:
>
> - df's for different groups (df's for the numerator): = k – 1
>
> - Equation for errors within samples (df's for the denominator): dfwithin = n – k
>
> - Mean square (variance estimate) explained by the different groups: MSbetween =
>
> - Mean square (variance estimate) that is due to chance (unexplained): MSwithin =
>
> MSbetween and MSwithin can be written as follows:
>
> ![[c196-007.webp|195]]
>
> The one-way ANOVA test depends on the fact that MSbetween can be influenced by population differences among means of the several groups. Since MSwithin compares values of each group to its own group mean, the fact that group means might be different does not affect MSwithin.
>
> The null hypothesis says that all groups are samples from populations having the same normal distribution. The alternate hypothesis says that at least two of the sample groups come from populations with different normal distributions. If the null hypothesis is true, MSbetween and MSwithin should both estimate the same value.
>
> ![[c196-008.webp|585]]
>
> The null hypothesis says that all the group population means are equal. The hypothesis of equal means implies that the populations have the same normal distribution, because it is assumed that the populations are normal and that
>
> F-Ratio or F Statistic
>
> ![[c196-009.webp|75]]
>
> If MSbetween and MSwithin estimate the same value (following the belief that H0 is true), then the F-ratio should be approximately equal to one. Mostly, just sampling errors would contribute to variations away from one. As it turns out, MSbetween consists of the population variance plus a variance produced from the differences between the samples. MSwithin is an estimate of the population variance. Since variances are always positive, if the null hypothesis is false, MSbetween will generally be larger than MSwithin.Then the F-ratio will be larger than one. However, if the population effect is small, it is not unlikely that MSwithin will be larger in a given sample.
>
> The foregoing calculations were done with groups of different sizes. If the groups are the same size, the calculations simplify somewhat and the F-ratio can be written as:
>
> F-Ratio Formula when the groups are the same size
>
> ![[c196-010.webp|62]]
>
> - n = the sample size
>
> - dfnumerator = k – 1
>
> - dfdenominator = n – k
>
> - s2 pooled = the mean of the sample variances (pooled variance)
>
> - = the variance of the sample means
>
> Data are typically put into a table for easy viewing. One-Way ANOVA results are often displayed in this manner by computer software.
>
> ![[c196-011.webp|585]]
>
> Table 13.1
>
> ![[c196-012.webp|88]]
>
> Three different diet plans are to be tested for mean weight loss. The entries in the table are the weight losses for the different plans. The one-way ANOVA results are shown in Table 13.2.
>
> ![[c196-013.webp|240]]
>
> Table 13.2 s1 = 16.5, s2 =15, s3 = 15.5
>
> Following are the calculations needed to fill in the one-way ANOVA table. The table is used to conduct a hypothesis test.
>
> ![[c196-014.webp|197]]
>
> where n1 = 4, n2 = 3, n3 = 3 and n = n1 + n2 + n3 = 10
>
> ![[c196-015.webp|258]]
>
> ![[c196-016.webp|585]]
>
> ![[c196-017.webp|585]]
>
> Table 13.3
>
> ![[c196-018.webp|585]]
>
> As part of an experiment to see how different types of soil cover would affect slicing tomato production, Marist College students grew tomato plants under different soil cover conditions. Groups of three plants each had one of the following treatments
>
> ![[c196-019.webp|585]]
>
> **The one-way ANOVA hypothesis test is always right-tailed** because larger F-values are way out in the right tail of the F-distribution curve and tend to make us reject H0.
>
> #### Notation
>
> The notation for the F distribution is F ~ Fdf(num),df(denom)
>
> where df(num) = dfbetween and df(denom) = dfwithin
>
> The mean for the F distribution is

## 13.3 Facts About the F Distribution

> [!sec]- Read 13.3
> Here are some facts about the F distribution.
>
> 1. The curve is not symmetrical but skewed to the right. 2. There is a different curve for each set of dfs. 3. The F statistic is greater than or equal to zero. 4. As the degrees of freedom for the numerator and for the denominator get larger, the curve approximates the normal. 5. Other uses for the F distribution include comparing two variances and two-way Analysis of Variance. Two-Way Analysis is beyond the scope of this chapter.
>
> ![[c196-020.webp|419]]
>
> ![[c196-021.webp|88]]
>
> **Problem** Let’s return to the slicing tomato exercise in Example 13.1. The means of the tomato yields under the five mulching conditions are represented by μ1, μ2, μ3, μ4, μ5. We will conduct a hypothesis test to determine if all means are the same or at least one is different. Using a significance level of 5%, test the null hypothesis that there is no difference in mean yields among the five groups against the alternative hypothesis that at least one mean is different from the rest.
>
> **Solution** The null and alternative hypotheses are:
>
> H0: μ1 = μ2 = μ3 = μ4 = μ5
>
> Ha: μi ≠ μj some i ≠ j
>
> The one-way ANOVA results are shown in Table 13.5
>
> ![[c196-022.webp|585]]
>
> Table 13.5
>
> Distribution for the test: F4,10 df(num) = 5 – 1 = 4 df(denom) = 15 – 5 = 10
>
> **Test statistic:** F = 4.4810
>
> ![[c196-023.webp|266]]
>
> **Probability Statement:** p-value = P(F > 4.481) = 0.0248.
>
> **Compare α and the p-value:** α = 0.05, p-value = 0.0248
>
> **Make a decision:** Since α > p-value, we reject H0.
>
> **Conclusion:** At the 5% significance level, we have reasonably strong evidence that differences in mean yields for slicing tomato plants grown under different mulching conditions are unlikely to be due to chance alone. We may conclude that at least some of mulches led to different mean yields.
>
> ![[c196-024.webp|585]]
>
> Press STAT, and arrow over to TESTS, and arrow down to ANOVA. Press ENTER, and then enter L1, L2, L3, L4, L5). Press ENTER. You will see that the values in the foregoing ANOVA table are easily produced by the calculator, including the test statistic and the p-value of the test.
>
> ![[c196-025.webp|585]]
>
> There are multiple variants of the virus that causes COVID-19. The length of hospital stays for patients afflicted with various strains of COVID-19 is shown in Table 13.6.
>
> Test whether the mean length of hospital stay is the same or different for the various strains of COVID-19. Construct the ANOVA table, find the p-value, and state your conclusion. Use a 5% significance level.
>
> ![[c196-026.webp|88]]
>
> Four sororities took a random sample of sisters regarding their grade means for the past term. The results are shown in Table 13.7.
>
> ![[c196-027.webp|256]]
>
> Table 13.7 MEAN GRADES FOR FOUR SORORITIES
>
> **Problem** Using a significance level of 1%, is there a difference in mean grades among the sororities?
>
> **Solution** Let μ1, μ2, μ3, μ4 be the population means of the sororities. Remember that the null hypothesis claims that the sorority groups are from the same normal distribution. The alternate hypothesis says that at least two of the sorority groups come from populations with different normal distributions. Notice that the four sample sizes are each five.
>
> ![[c196-028.webp|585]]
>
> H0: μ1 = μ2 = μ3 = μ4
>
> Ha: Not all of the means μ1, μ2, μ3, μ4 are equal.
>
> **Distribution for the test:** F3,16 where k = 4 groups and n = 20 samples in total df(num)= k – 1 = 4 – 1 = 3 df(denom) = n – k = 20 – 4 = 16
>
> **Calculate the test statistic:** F = 2.23
>
> ![[c196-029.webp|247]]
>
> **Probability statement:** p-value = P(F > 2.23) = 0.1241
>
> **Compare α and the p-value:** α = 0.01 p-value = 0.1241 α < p-value
>
> **Make a decision:** Since α < p-value, you cannot reject H0.
>
> **Conclusion:** There is not sufficient evidence to conclude that there is a difference among the mean grades for the sororities.
>
> ![[c196-030.webp|585]]
>
> The calculator displays the F statistic, the p-value and the values for the one-way ANOVA table: F = 2.2303 p = 0.1241 (p-value) Factor df = 3 SS = 2.88732 MS = 0.96244 Error df = 16 SS = 6.9044 MS = 0.431525
>
> ![[c196-031.webp|585]]
>
> ![[c196-032.webp|88]]
>
> A fourth grade class is studying the environment. One of the assignments is to grow bean plants in different soils. Tommy chose to grow his bean plants in soil found outside his classroom mixed with dryer lint. Tara chose to grow her bean plants in potting soil bought at the local nursery. Nick chose to grow his bean plants in soil from his mother's garden. No chemicals were used on the plants, only water. They were grown inside the classroom next to a large window. Each child grew five plants. At the end of the growing period, each plant was measured, producing the data (in inches) in Table 13.9.
>
> ![[c196-033.webp|254]]
>
> Table 13.9
>
> **Problem** Does it appear that the three media in which the bean plants were grown produce the same mean height? Test at a 3% level of significance.
>
> **Solution** This time, we will perform the calculations that lead to the F' statistic. Notice that each group has the same number of plants, so we will use the formula F' = .
>
> First, calculate the sample mean and sample variance of each group.
>
> ![[c196-034.webp|350]]
>
> Table 13.10
>
> Next, calculate the variance of the three group means (Calculate the variance of 24.2, 25.4, and 24.4). Variance of the group means = 0.413 =
>
> Then MSbetween = = (5)(0.413) where n = 5 is the sample size (number of plants each child grew).
>
> Calculate the mean of the three sample variances (Calculate the mean of 11.7, 18.3, and 16.3). Mean of the sample variances = 15.433 = s2 pooled
>
> ![[c196-035.webp|363]]
>
> The dfs for the numerator = the number of groups – 1 = 3 – 1 = 2.
>
> The dfs for the denominator = the total number of samples – the number of groups = 15 – 3 = 12
>
> The distribution for the test is F2,12 and the F statistic is F = 0.134
>
> The p-value is P(F > 0.134) = 0.8759.
>
> **Decision:** Since α = 0.03 and the p-value = 0.8759, do not reject H0. (Why?)
>
> **Conclusion:** With a 3% level of significance, from the sample data, the evidence is not sufficient to conclude that the mean heights of the bean plants are different.
>
> ![[c196-036.webp|585]]
>
> ![[c196-037.webp|585]]
>
> Another fourth grader also grew bean plants, but this time in a jelly-like mass. The heights were (in inches) 24, 28, 25, 30, and 32. Do a one-way ANOVA test on the four groups. Are the heights of the bean plants different? Use the same method as shown in Example 13.4.
>
> ![[c196-038.webp|585]]
>
> From the class, create four groups of the same size as follows: men under 22, men at least 22, women under 22, women at least 22. Have each member of each group record the number of states in the United States they have visited. Run an ANOVA test to determine if the average number of states visited in the four groups are the same. Test at a 1% level of significance. Use one of the solution sheets in Appendix E Solution Sheets.

## 13.4 Test of Two Variances

> [!sec]- Read 13.4
> Another of the uses of the F distribution is testing two variances. It is often desirable to compare two variances rather than two averages. For instance, college administrators would like two college professors grading exams to have the same variation in their grading. In order for a lid to fit a container, the variation in the lid and the container should be the same. A supermarket might be interested in the variability of check-out times for two checkers.
>
> In order to perform a F test of two variances, it is important that the following are true:
>
> 1. The populations from which the two samples are drawn are normally distributed. 2. The two populations are independent of each other.
>
> Unlike most other tests in this book, the F test for equality of two variances is very sensitive to deviations from normality. If the two distributions are not normal, the test can give higher p-values than it should, or lower ones, in ways that are unpredictable. Many texts suggest that students not use this test at all, but in the interest of completeness we include it here.
>
> Suppose we sample randomly from two independent normal populations. Let and be the population variances and and be the sample variances. Let the sample sizes be n1 and n2. Since we are interested in comparing the two sample variances, we use the F ratio:
>
> ![[c196-039.webp|65]]
>
> F has the distribution F ~ F(n1 – 1, n2 – 1)
>
> where n1 – 1 are the degrees of freedom for the numerator and n2 – 1 are the degrees of freedom for the denominator.
>
> ![[c196-040.webp|585]]
>
> ![[c196-041.webp|67]]
>
> If the two populations have equal variances, then and are close in value and is close to one. But if the two population variances are very different, and tend to be very different, too. Choosing as the larger sample variance causes the ratio to be greater than one. If and are far apart, then is a large number.
>
> Therefore, if F is close to one, the evidence favors the null hypothesis (the two population variances are equal). But if F is much larger than one, then the evidence is against the null hypothesis. A test of two variances may be left, right, or two-tailed.
>
> ![[c196-042.webp|88]]
>
> **Problem** Two college instructors are interested in whether or not there is any variation in the way they grade math exams. They each grade the same set of 30 exams. The first instructor's grades have a variance of 52.3. The second instructor's grades have a variance of 89.9. Test the claim that the first instructor's variance is smaller. (In most colleges, it is desirable for the variances of exam grades to be nearly the same among instructors.) The level of significance is 10%.
>
> **Solution** Let 1 and 2 be the subscripts that indicate the first and second instructor, respectively.
>
> n1 = n2 = 30.
>
> H0: and Ha:
>
> **Calculate the test statistic:** By the null hypothesis , the F statistic is:
>
> ![[c196-043.webp|191]]
>
> **Distribution for the test:** F29,29 where n1 – 1 = 29 and n2 – 1 = 29.
>
> Graph: This test is left tailed.
>
> Draw the graph labeling and shading appropriately.
>
> ![[c196-044.webp|280]]
>
> **Probability statement:** p-value = P(F < 0.5818) = 0.0753
>
> **Compare α and the p-value:** α = 0.10 α > p-value.
>
> **Make a decision:** Since α > p-value, reject H0.
>
> **Conclusion:** With a 10% level of significance, from the data, there is sufficient evidence to conclude that the variance in grades for the first instructor is smaller.
>
> ![[c196-045.webp|585]]
>
> ![[c196-046.webp|585]]
>
> The New York Choral Society divides its singers who are men up into four categories from highest voices to lowest: Tenor1, Tenor2, Bass1, Bass2. In the table are heights of the men in the Tenor1 and Bass2 groups. One suspects that taller men will have lower voices, and that the variance of height may go up with the lower voices as well. Do we have good evidence that the variance of the heights of singers in each of these two groups (Tenor1 and Bass2) are different?

## 13.5 Lab: One-Way ANOVA

> [!sec]- Read 13.5
> ![[c196-047.webp|720]]
>
> #### Stats Lab
>
> #### One-Way ANOVA Class Time:
>
> Student Learning Outcome
>
> - The student will conduct a simple one-way ANOVA test involving three variables.
>
> Collect the Data
>
> 1. Record the price per pound of eight fruits, eight vegetables, and eight breads in your local supermarket.
>
> ![[c196-048.webp|165]]
>
> Table 13.12
>
> 2. Explain how you could try to collect the data randomly.
>
> Analyze the Data and Conduct a Hypothesis Test
>
> 1. State the null hypothesis and the alternative hypothesis. 2. Compute the following: a. Fruit:
>
> i. = \_\_\_\_\_\_ ii. = \_\_\_\_\_\_ iii. n = \_\_\_\_\_\_ b. Vegetables:
>
> i. = \_\_\_\_\_\_ ii. = \_\_\_\_\_\_ iii. n = \_\_\_\_\_\_ c. Bread:
>
> i. = \_\_\_\_\_\_ ii. = \_\_\_\_\_\_ iii. n = \_\_\_\_\_\_
>
> 3. Find the following: a. df(num) = \_\_\_\_\_\_ b. df(denom) = \_\_\_\_\_\_
>
> 4. State the approximate distribution for the test. 5. Test statistic: F = \_\_\_\_\_\_ 6. Sketch a graph of this situation. CLEARLY, label and scale the horizontal axis and shade the region(s) corresponding to the p-value. 7. p-value = \_\_\_\_\_\_ 8. Test at α = 0.05. State your decision and conclusion.
>
> 9. a. Decision: Why did you make this decision? b. Conclusion (write a complete sentence).
>
> c. Based on the results of your study, is there a need to investigate any of the food groups’ prices? Why or why
>
> ![[c196-049.webp|46]]

## Key Terms

> [!sec]- Read Key Terms
> **Analysis of Variance** also referred to as ANOVA, is a method of testing whether or not the means of three or more populations are equal. The method is applicable if:
>
> - all populations of interest are normally distributed.
>
> - the populations have equal standard deviations.
>
> - samples (not necessarily of the same size) are randomly and independently selected from each population.
>
> The test statistic for analysis of variance is the F-ratio.
>
> **One-Way ANOVA** a method of testing whether or not the means of three or more populations are equal; the method is applicable if:
>
> - all populations of interest are normally distributed.
>
> - the populations have equal standard deviations.
>
> - samples (not necessarily of the same size) are randomly and independently selected from each population.
>
> - there is one independent variable and one dependent variable.
>
> The test statistic for analysis of variance is the F-ratio.
>
> **Variance** mean of the squared deviations from the mean; the square of the standard deviation. For a set of data, a deviation can be represented as x – where x is a value of the data and is the sample mean. The sample variance is equal to the sum of the squares of the deviations divided by the difference of the sample size and one. Chapter Review
>
> #### 13.1 One-Way ANOVA
>
> Analysis of variance extends the comparison of two groups to several, each a level of a categorical variable (factor). Samples from each group are independent, and must be randomly selected from normal populations with equal variances. We test the null hypothesis of equal means of the response in every group versus the alternative hypothesis of one or more group means being different from the others. A one-way ANOVA hypothesis test determines if several population means are equal. The distribution for the test is the F distribution with two different degrees of freedom.
>
> Assumptions:
>
> 1. Each population from which a sample is taken is assumed to be normal. 2. All samples are randomly selected and independent. 3. The populations are assumed to have equal standard deviations (or variances).
>
> #### 13.2 The F Distribution and the F-Ratio
>
> Analysis of variance compares the means of a response variable for several groups. ANOVA compares the variation within each group to the variation of the mean of each group. The ratio of these two is the F statistic from an F distribution with (number of groups – 1) as the numerator degrees of freedom and (number of observations – number of groups) as the denominator degrees of freedom. These statistics are summarized in the ANOVA table.
>
> #### 13.3 Facts About the F Distribution
>
> The graph of the F distribution is always positive and skewed right, though the shape can be mounded or exponential depending on the combination of numerator and denominator degrees of freedom. The F statistic is the ratio of a measure of the variation in the group means to a similar measure of the variation within the groups. If the null hypothesis is correct, then the numerator should be small compared to the denominator. A small F statistic will result, and the area under the F curve to the right will be large, representing a large p-value. When the null hypothesis of equal group means is incorrect, then the numerator should be large compared to the denominator, giving a large F statistic and a small area (small p-value) to the right of the statistic under the F curve.
>
> When the data have unequal group sizes (unbalanced data), then techniques from 13.2 The F Distribution and the F- Ratio need to be used for hand calculations. In the case of balanced data (the groups are the same size) however, simplified calculations based on group means and variances may be used. In practice, of course, software is usually employed in the analysis. As in any analysis, graphs of various sorts should be used in conjunction with numerical techniques. Always look of your data!
>
> #### 13.4 Test of Two Variances
>
> The F test for the equality of two variances rests heavily on the assumption of normal distributions. The test is unreliable if this assumption is not met. If both distributions are normal, then the ratio of the two sample variances is distributed as an F statistic, with numerator and denominator degrees of freedom that are one less than the samples sizes of the corresponding two groups. A test of two variances hypothesis test determines if two variances are the same. The distribution for the hypothesis test is the F distribution with two different degrees of freedom.
>
> ![[c196-050.webp|46]]
>
> Assumptions:
>
> 1. The populations from which the two samples are drawn are normally distributed. 2. The two populations are independent of each other. Formula Review
>
> Mean of the F distribution: µ =
>
> #### 13.2 The F Distribution and the F-Ratio
>
> ![[c196-051.webp|204]]
>
> - k = the number of groups
>
> - nj = the size of the jth group
>
> - sj = the sum of the values in the jth group
>
> - n = the total number of all values (observations) combined
>
> - x = one value (one observation) from the data
>
> - = the variance of the sample means
>
> - = the mean of the sample variances (pooled
>
> #### 13.4 Test of Two Variances
>
> dfbetween = df(num) = k – 1
>
> F has the distribution F ~ F(n1 – 1, n2 – 1)
>
> dfwithin = df(denom) = n – k
>
> ![[c196-052.webp|110]]
>
> If σ1 = σ2, then F =
>
> F ratio when the groups are the same size: F =

## Practice

> [!sec]- Read Practice
> #### 13.1 One-Way ANOVA
>
> Use the following information to answer the next five exercises. There are five basic assumptions that must be fulfilled in order to perform a one-way ANOVA test. What are they?
>
> **1** . Write one assumption.
>
> **2** . Write another assumption.
>
> **3** . Write a third assumption.
>
> **4** . Write a fourth assumption.
>
> **5** . Write the final assumption.
>
> **6** . State the null hypothesis for a one-way ANOVA test if there are four groups.
>
> **7** . State the alternative hypothesis for a one-way ANOVA test if there are three groups.
>
> **8** . When do you use an ANOVA test?
>
> ![[c196-053.webp|46]]
>
> #### 13.2 The F Distribution and the F-Ratio
>
> Use the following information to answer the next eight exercises. Groups of men from three different areas of the country are to be tested for mean weight. The entries in Table 13.13 are the weights for the different groups.
>
> ![[c196-054.webp|163]]
>
> Table 13.13
>
> **9** . What is the Sum of Squares Factor?
>
> **10** . What is the Sum of Squares Error?
>
> **11** . What is the df for the numerator?
>
> **12** . What is the df for the denominator?
>
> **13** . What is the Mean Square Factor?
>
> **14** . What is the Mean Square Error?
>
> **15** . What is the F statistic?
>
> Use the following information to answer the next eight exercises. Girls from four different soccer teams are to be tested for mean goals scored per game. The entries in the table are the goals per game for the different teams. The one-way ANOVA results are shown in Table 13.14.
>
> ![[c196-055.webp|202]]
>
> Table 13.14
>
> **16** . What is SSbetween?
>
> **17** . What is the df for the numerator?
>
> **18** . What is MSbetween?
>
> **19** . What is SSwithin?
>
> **20** . What is the df for the denominator?
>
> **21** . What is MSwithin?
>
> ![[c196-056.webp|46]]
>
> **22** . What is the F statistic?
>
> **23** . Judging by the F statistic, do you think it is likely or unlikely that you will reject the null hypothesis?
>
> #### 13.3 Facts About the F Distribution
>
> **24** . An F statistic can have what values?
>
> **25** . What happens to the curves as the degrees of freedom for the numerator and the denominator get larger?
>
> Use the following information to answer the next seven exercise. Four basketball teams took a random sample of players regarding how high each player can jump (in inches). The results are shown in Table 13.15.
>
> ![[c196-057.webp|253]]
>
> Table 13.15
>
> **26** . What is the df(num)?
>
> **27** . What is the df(denom)?
>
> **28** . What are the Sum of Squares and Mean Squares Factors?
>
> **29** . What are the Sum of Squares and Mean Squares Errors?
>
> **30** . What is the F statistic?
>
> **31** . What is the p-value?
>
> **32** . At the 5% significance level, is there a difference in the mean jump heights among the teams?
>
> Use the following information to answer the next seven exercises. A video game developer is testing a new game on three different groups. Each group represents a different target market for the game. The developer collects scores from a random sample from each group. The results are shown in Table 13.16
>
> ![[c196-058.webp|166]]
>
> Table 13.16
>
> **33** . What is the df(num)?
>
> **34** . What is the df(denom)?
>
> **35** . What are the SSbetween and MSbetween?
>
> **36** . What are the SSwithin and MSwithin?
>
> **37** . What is the F Statistic?
>
> ![[c196-059.webp|46]]
>
> **38** . What is the p-value?
>
> **39** . At the 10% significance level, are the scores among the different groups different?
>
> Use the following information to answer the next three exercises. Suppose a group is interested in determining whether teenagers obtain their drivers licenses at approximately the same average age across the country. Suppose that the following data are randomly collected from five teenagers in each region of the country. The numbers represent the age at which teenagers obtained their drivers licenses.
>
> ![[c196-060.webp|279]]
>
> Table 13.17
>
> Enter the data into your calculator or computer.
>
> **40** . p-value = \_\_\_\_\_\_
>
> State the decisions and conclusions (in complete sentences) for the following preconceived levels of α.
>
> **41** . α = 0.05 a. Decision: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ b. Conclusion: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> **42** . α = 0.01 a. Decision: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ b. Conclusion: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> #### 13.4 Test of Two Variances
>
> Use the following information to answer the next two exercises. There are two assumptions that must be true in order to perform an F test of two variances.
>
> **43** . Name one assumption that must be true.
>
> **44** . What is the other assumption that must be true?
>
> Use the following information to answer the next five exercises. Two coworkers commute from the same building. They are interested in whether or not there is any variation in the time it takes them to drive to work. They each record their times for 20 commutes. The first worker’s times have a variance of 12.1. The second worker’s times have a variance of 16.9. The first worker thinks that he is more consistent with his commute times. Test the claim at the 10% level. Assume that commute times are normally distributed.
>
> **45** . State the null and alternative hypotheses.
>
> **46** . What is s1 in this problem?
>
> **47** . What is s2 in this problem?
>
> **48** . What is n?
>
> **49** . What is the F statistic?
>
> ![[c196-061.webp|46]]
>
> **50** . What is the p-value?
>
> **51** . Is the claim accurate?
>
> Use the following information to answer the next four exercises. Two students are interested in whether or not there is variation in their test scores for math class. There are 15 total math tests they have taken so far. The first student’s grades have a standard deviation of 38.1. The second student’s grades have a standard deviation of 22.5. The second student thinks his scores are more consistent.
>
> **52** . State the null and alternative hypotheses.
>
> **53** . What is the F Statistic?
>
> **54** . What is the p-value?
>
> **55** . At the 5% significance level, do we reject the null hypothesis?
>
> Use the following information to answer the next three exercises. Two cyclists are comparing the variances of their overall paces going uphill. Each cyclist records their speeds going up 35 hills. The first cyclist has a variance of 23.8 and the second cyclist has a variance of 32.1. The cyclists want to see if their variances are the same or different. Assume that commute times are normally distributed.
>
> **56** . State the null and alternative hypotheses.
>
> **57** . What is the F Statistic?
>
> **58** . At the 5% significance level, what can we say about the cyclists’ variances? Homework
>
> #### 13.1 One-Way ANOVA
>
> **59** . Three different traffic routes are tested for mean driving time. The entries in the Table 13.18 are the driving times in minutes on the three different routes.
>
> ![[c196-062.webp|160]]
>
> Table 13.18
>
> State SSbetween, SSwithin, and the F statistic.
>
> **60** . Suppose a group is interested in determining whether teenagers obtain their drivers licenses at approximately the same average age across the country. Suppose that the following data are randomly collected from five teenagers in each region of the country. The numbers represent the age at which teenagers obtained their drivers licenses.
>
> ![[c196-063.webp|279]]
>
> Table 13.19
>
> ![[c196-064.webp|46]]
>
> ![[c196-065.webp|279]]
>
> Table 13.19
>
> State the hypotheses. H0: \_\_\_\_\_\_\_\_\_\_\_\_ Ha: \_\_\_\_\_\_\_\_\_\_\_\_
>
> #### 13.2 The F Distribution and the F-Ratio
>
> Use the following information to answer the next three exercises. Suppose a group is interested in determining whether teenagers obtain their drivers licenses at approximately the same average age across the country. Suppose that the following data are randomly collected from five teenagers in each region of the country. The numbers represent the age at which teenagers obtained their drivers licenses.
>
> ![[c196-066.webp|279]]
>
> Table 13.20
>
> H0: µ1 = µ2 = µ3 = µ4 = µ5
>
> Hα: At least any two of the group means µ1, µ2, …, µ5 are not equal.
>
> **61** . degrees of freedom – numerator: df(num) = \_\_\_\_\_\_\_\_\_
>
> **62** . degrees of freedom – denominator: df(denom) = \_\_\_\_\_\_\_\_
>
> **63** . F statistic = \_\_\_\_\_\_\_\_
>
> #### 13.3 Facts About the F Distribution
>
> ![[c196-067.webp|585]]
>
> **64** . Three students, Linda, Tuan, and Javier, are given five laboratory rats each for a nutritional experiment. Each rat's weight is recorded in grams. Linda feeds her rats Formula A, Tuan feeds his rats Formula B, and Javier feeds his rats Formula C. At the end of a specified time period, each rat is weighed again, and the net gain in grams is recorded. Using a significance level of 10%, test the hypothesis that the three formulas produce the same mean weight gain.
>
> ![[c196-068.webp|46]]
>
> ![[c196-069.webp|218]]
>
> Table 13.21 Weights of Student Lab Rats
>
> **65** . A grassroots group opposed to a proposed increase in the gas tax claimed that the increase would hurt workingclass people the most, since they commute the farthest to work. Suppose that the group randomly surveyed 24 individuals and asked them their daily one-way commuting mileage. The results are in Table 13.22. Using a 5% significance level, test the hypothesis that the three mean commuting mileages are the same.
>
> ![[c196-070.webp|383]]
>
> Table 13.22
>
> Use the following information to answer the next two exercises. Table 13.23 lists the number of pages in four different types of magazines.
>
> ![[c196-071.webp|256]]
>
> Table 13.23
>
> ![[c196-072.webp|46]]
>
> ![[c196-073.webp|256]]
>
> Table 13.23
>
> **66** . Using a significance level of 5%, test the hypothesis that the four magazine types have the same mean length.
>
> **67** . Eliminate one magazine type that you now feel has a mean length different from the others. Redo the hypothesis test, testing that the remaining three means are statistically the same. Use a new solution sheet. Based on this test, are the mean lengths for the remaining three magazines statistically the same?
>
> **68** . A researcher wants to know if the mean times (in minutes) that people watch their favorite news station are the same. Suppose that Table 13.24 shows the results of a study.
>
> ![[c196-074.webp|114]]
>
> Table 13.24
>
> Assume that all distributions are normal, the four population standard deviations are approximately the same, and the data were collected independently and randomly. Use a level of significance of 0.05.
>
> **69** . Are the means for the final exams the same for all statistics class delivery types? Table 13.25 shows the scores on final exams from several randomly selected classes that used the different delivery types.
>
> ![[c196-075.webp|176]]
>
> Table 13.25
>
> ![[c196-076.webp|46]]
>
> ![[c196-077.webp|176]]
>
> Table 13.25
>
> Assume that all distributions are normal, the four population standard deviations are approximately the same, and the data were collected independently and randomly. Use a level of significance of 0.05.
>
> **70** . Are the mean number of times a month a person eats out the same for White, Black, Hispanic/Latino and Asian people? Suppose that Table 13.26 shows the results of a study.
>
> ![[c196-078.webp|225]]
>
> Table 13.26
>
> Assume that all distributions are normal, the four population standard deviations are approximately the same, and the data were collected independently and randomly. Use a level of significance of 0.05.
>
> **71** . Are the mean numbers of daily visitors to a ski resort the same for the three types of snow conditions? Suppose that Table 13.27 shows the results of a study.
>
> ![[c196-079.webp|222]]
>
> Table 13.27
>
> Assume that all distributions are normal, the four population standard deviations are approximately the same, and the data were collected independently and randomly. Use a level of significance of 0.05.
>
> **72** . Sanjay made identical paper airplanes out of three different weights of paper, light, medium and heavy. He made four airplanes from each of the weights, and launched them himself across the room. Here are the distances (in meters) that his planes flew.
>
> ![[c196-080.webp|46]]
>
> ![[c196-081.webp|369]]
>
> Table 13.28 a. Take a look at the data in the graph. Look at the spread of data for each group (light, medium, heavy). Does it seem reasonable to assume a normal distribution with the same variance for each group? Yes or No. b. Why is this a balanced design?
>
> ![[c196-082.webp|291]]
>
> c. Calculate the sample mean and sample standard deviation for each group. d. Does the weight of the paper have an effect on how far the plane will travel? Use a 1% level of significance.
>
> Complete the test using the method shown in the bean plant example in Example 13.4. ◦ variance of the group means \_\_\_\_\_\_\_\_\_\_ ◦ MSbetween= \_\_\_\_\_\_\_\_\_\_\_ ◦ mean of the three sample variances \_\_\_\_\_\_\_\_\_\_\_ ◦ MSwithin = \_\_\_\_\_\_\_\_\_\_\_\_\_ ◦ F statistic = \_\_\_\_\_\_\_\_\_\_\_\_ ◦ df(num) = \_\_\_\_\_\_\_\_\_\_, df(denom) = \_\_\_\_\_\_\_\_\_\_\_ ◦ number of groups \_\_\_\_\_\_\_ ◦ number of observations \_\_\_\_\_\_\_ ◦ p-value = \_\_\_\_\_\_\_\_\_\_ (P(F > \_\_\_\_\_\_\_) = \_\_\_\_\_\_\_\_\_\_) ◦ Graph the p-value. ◦ decision: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ ◦ conclusion: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> **73** . DDT is a pesticide that has been banned from use in the United States and most other areas of the world. It is quite effective, but persisted in the environment and over time became seen as harmful to higher-level organisms. Famously, egg shells of eagles and other raptors were believed to be thinner and prone to breakage in the nest because of ingestion of DDT in the food chain of the birds. An experiment was conducted on the number of eggs (fecundity) laid by female fruit flies. There are three groups of flies. One group was bred to be resistant to DDT (the RS group). Another was bred to be especially susceptible to DDT (SS). Finally there was a control line of non-selected or typical fruitflies (NS). Here are the data:
>
> ![[c196-083.webp|46]]
>
> ![[c196-084.webp|220]]
>
> Table 13.29
>
> The values are the average number of eggs laid daily for each of 75 flies (25 in each group) over the first 14 days of their lives. Using a 1% level of significance, are the mean rates of egg selection for the three strains of fruitfly different? If so, in what way? Specifically, the researchers were interested in whether or not the selectively bred strains were different from the nonselected line, and whether the two selected lines were different from each other. Here is a chart of the three groups:
>
> ![[c196-085.webp|290]]
>
> **74** . The data shown is the recorded body temperatures of 130 subjects as estimated from available histograms. Traditionally we are taught that the normal human body temperature is 98.6 F. This is not quite correct for everyone. Are the mean temperatures among the four groups different?
>
> ![[c196-086.webp|46]]
>
> Calculate 95% confidence intervals for the mean body temperature in each group and comment about the confidence intervals.
>
> ![[c196-087.webp|299]]
>
> Table 13.30
>
> #### 13.4 Test of Two Variances
>
> **75** . Three students, Linda, Tuan, and Javier, are given five laboratory rats each for a nutritional experiment. Each rat’s weight is recorded in grams. Linda feeds her rats Formula A, Tuan feeds his rats Formula B, and Javier feeds his rats Formula C. At the end of a specified time period, each rat is weighed again and the net gain in grams is recorded.
>
> ![[c196-088.webp|46]]
>
> ![[c196-089.webp|218]]
>
> Table 13.31
>
> Determine whether or not the variance in weight gain is statistically the same among Javier’s and Linda’s rats. Test at a significance level of 10%.
>
> **76** . A grassroots group opposed to a proposed increase in the gas tax claimed that the increase would hurt workingclass people the most, since they commute the farthest to work. Suppose that the group randomly surveyed 24 individuals and asked them their daily one-way commuting mileage. The results are as follows.
>
> ![[c196-090.webp|383]]
>
> Table 13.32
>
> Determine whether or not the variance in mileage driven is statistically the same among the working class and professional (middle income) groups. Use a 5% significance level. Use the following information to answer the next two exercises. Table 13.33 lists the number of pages in four different types of magazines.
>
> ![[c196-091.webp|256]]
>
> Table 13.33
>
> ![[c196-092.webp|46]]
>
> ![[c196-093.webp|256]]
>
> Table 13.33
>
> **77** . Which two magazine types do you think have the same variance in length?
>
> **78** . Which two magazine types do you think have different variances in length?
>
> **79** . Is the variance for the amount of money, in dollars, that shoppers spend on Saturdays at the mall the same as the variance for the amount of money that shoppers spend on Sundays at the mall? Suppose that the Table 13.34 shows the results of a study.
>
> ![[c196-094.webp|225]]
>
> Table 13.34
>
> **80** . Are the variances for incomes on the East Coast and the West Coast the same? Suppose that Table 13.35 shows the results of a study. Income is shown in thousands of dollars. Assume that both distributions are normal. Use a level of significance of 0.05.
>
> ![[c196-095.webp|75]]
>
> Table 13.35
>
> ![[c196-096.webp|46]]
>
> ![[c196-097.webp|75]]
>
> Table 13.35
>
> **81** . Thirty men in college were taught a method of finger tapping. They were randomly assigned to three groups of ten, with each receiving one of three doses of caffeine: 0 mg, 100 mg, 200 mg. This is approximately the amount in no, one, or two cups of coffee. Two hours after ingesting the caffeine, the men had the rate of finger tapping per minute recorded. The experiment was double blind, so neither the recorders nor the students knew which group they were in. Does caffeine affect the rate of tapping, and if so how? Here are the data:
>
> ![[c196-098.webp|285]]
>
> Table 13.36
>
> **82** . King Manuel I, Komnenus ruled the Byzantine Empire from Constantinople (Istanbul) during the years 1145 to 1180 A.D. The empire was very powerful during his reign, but declined significantly afterwards. Coins minted during his era were found in Cyprus, an island in the eastern Mediterranean Sea. Nine coins were from his first coinage, seven from the second, four from the third, and seven from a fourth. These spanned most of his reign. We have data on the silver content of the coins:
>
> ![[c196-099.webp|356]]
>
> Table 13.37
>
> ![[c196-100.webp|46]]
>
> ![[c196-101.webp|356]]
>
> Table 13.37
>
> Did the silver content of the coins change over the course of Manuel’s reign? Here are the means and variances of each coinage. The data are unbalanced.
>
> ![[c196-102.webp|255]]
>
> Table 13.38
>
> **83** . The American League and the National League of Major League Baseball are each divided into three divisions: East, Central, and West. Many years, fans talk about some divisions being stronger (having better teams) than other divisions. This may have consequences for the postseason. For instance, in a certain year Tampa Bay won 90 games and did not play in the postseason, while Detroit won only 88 and did play in the postseason. This may have been an oddity, but is there good evidence that in this year, the American League divisions were significantly different in overall records? Use the following data to test whether the mean number of wins per team in the three American League divisions were the same or not. Note that the data are not balanced, as two divisions had five teams, while one had only four.
>
> ![[c196-103.webp|167]]
>
> Table 13.39
>
> ![[c196-104.webp|170]]
>
> Table 13.40
>
> ![[c196-105.webp|46]]
>
> ![[c196-106.webp|170]]
>
> Table 13.40
>
> ![[c196-107.webp|158]]
>
> Table 13.41

## References

> [!sec]- Read References
> #### 13.2 The F Distribution and the F-Ratio
>
> Tomato Data, Marist College School of Science (unpublished student research)
>
> #### 13.3 Facts About the F Distribution
>
> Data from a fourth grade classroom in 1994 in a private K – 12 school in San Jose, CA.
>
> Hand, D.J., F. Daly, A.D. Lunn, K.J. McConway, and E. Ostrowski. A Handbook of Small Datasets: Data for Fruitfly Fecundity.
>
> London: Chapman & Hall, 1994.
>
> Hand, D.J., F. Daly, A.D. Lunn, K.J. McConway, and E. Ostrowski. A Handbook of Small Datasets. London: Chapman & Hall,
>
> 1994, pg. 50.
>
> Hand, D.J., F. Daly, A.D. Lunn, K.J. McConway, and E. Ostrowski. A Handbook of Small Datasets. London: Chapman & Hall,
>
> 1994, pg. 118.
>
> “MLB Standings – 2012.” Available online at http://espn.go.com/mlb/standings/\_/year/2012.
>
> Mackowiak, P. A., Wasserman, S. S., and Levine, M. M. (1992), "A Critical Appraisal of 98.6 Degrees F, the Upper Limit of the Normal Body Temperature, and Other Legacies of Carl Reinhold August Wunderlich," Journal of the American Medical Association, 268, 1578-1580.
>
> #### 13.4 Test of Two Variances
>
> “MLB Vs. Division Standings – 2012.” Available online at http://espn.go.com/mlb/standings/\_/year/2012/type/vs-division/
>
> ![[c196-108.webp|84]]
>
> **1** . Each population from which a sample is taken is assumed to be normal.
>
> **3** . The populations are assumed to have equal standard deviations (or variances).
>
> **5** . The response is a numerical value.
>
> **7** . Ha: At least two of the group means μ1, μ2, μ3 are not equal.
>
> **9** . 4,939.2
>
> ![[c196-109.webp|46]]
>
> **13** . 2,469.6
>
> **15** . 3.7416
>
> **21** . 0.825
>
> **23** . Because a one-way ANOVA test is always right-tailed, a high F statistic corresponds to a low p-value, so it is likely that we will reject the null hypothesis.
>
> **25** . The curves approximate the normal distribution.
>
> **29** . SS = 237.33; MS = 23.73
>
> **31** . 0.1614
>
> **35** . SS = 5,700.4; MS = 2,850.2
>
> **37** . 3.6101
>
> **39** . Yes, there is enough evidence to show that the scores among the groups are statistically significant at the 10% level.
>
> **43** . The populations from which the two samples are drawn are normally distributed.
>
> **45** . H0: σ1 = σ2 Ha: σ1 < σ2 or H0:
>
> ![[c196-110.webp|57]]
>
> **49** . 0.7159
>
> **51** . No, at the 10% level of significance, we do not reject the null hypothesis and state that the data do not show that the variation in drive times for the first worker is less than the variation in drive times for the second worker.
>
> **53** . 2.8674
>
> **55** . Reject the null hypothesis. There is enough evidence to say that the variance of the grades for the first student is higher than the variance in the grades for the second student.
>
> **57** . 0.7414
>
> **59** . SSbetween = 26 SSwithin = 441 F = 0.2653
>
> ![[c196-111.webp|46]]
>
> **62** . df(denom) = 15
>
> **64** . a. H0: µL = µT = µJ b. Ha: at least any two of the means are different c. df(num) = 2; df(denom) = 12 d. F distribution e. 0.67 f. 0.5305 g. Answers may vary. h. Decision: Do not reject null hypothesis; Conclusion: There is insufficient evidence to conclude that the means are different.
>
> **67** . a. Ha: µc = µn = µh b. At least any two of the magazines have different mean lengths.
>
> c. df(num) = 2, df(denom) = 12 d. F distribtuion e. F = 15.28 f. p-value = 0.0005 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Reject the Null Hypothesis. iii. Reason for decision: p-value < alpha iv. Conclusion: There is sufficient evidence to conclude that the mean lengths of the magazines are different.
>
> **69** . a. H0: μo = μh = μf b. At least two of the means are different.
>
> c. df(n) = 2, df(d) = 13 d. F2,13 e. 0.64 f. 0.5437 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Do not reject the null hypothesis. iii. Reason for decision: p-value > alpha iv. Conclusion: The mean scores of different class delivery are not different.
>
> **71** . a. H0: μp = μm = μh b. At least any two of the means are different.
>
> c. df(n) = 2, df(d) = 12 d. F2,12 e. 3.13 f. 0.0807 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Do not reject the null hypothesis. iii. Reason for decision: p-value > alpha iv. Conclusion: There is not sufficient evidence to conclude that the mean numbers of daily visitors are
>
> **73** . The data appear normally distributed from the chart and of similar spread. There do not appear to be any serious outliers, so we may proceed with our ANOVA calculations, to see if we have good evidence of a difference between the three groups. H0: μ1 = μ2 = μ3; Ha: μi ≠ μj some i ≠ j. Define μ1, μ2, μ3, as the population mean number of eggs laid by the three groups of fruit flies. F statistic = 8.6657; p-value = 0.0004
>
> ![[c196-112.webp|46]]
>
> ![[c196-113.webp|256]]
>
> **Decision:** Since the p-value is less than the level of significance of 0.01, we reject the null hypothesis. Conclusion: We have good evidence that the average number of eggs laid during the first 14 days of life for these three strains of fruitflies are different. Interestingly, if you perform a two sample t-test to compare the RS and NS groups they are significantly different (p = 0.0013). Similarly, SS and NS are significantly different (p = 0.0006). However, the two selected groups, RS and SS are not significantly different (p = 0.5176). Thus we appear to have good evidence that selection either for resistance or for susceptibility involves a reduced rate of egg production (for these specific strains) as compared to flies that were not selected for resistance or susceptibility to DDT. Here, genetic selection has apparently involved a loss of fecundity.
>
> ![[c196-114.webp|105]]
>
> c. df(num) = 4; df(denom) = 4 d. F4, 4 e. 3.00 f. 2(0.1563) = 0.3126. Using the TI-83+/84+ function 2-SampFtest, you get the test statistic as 2.9986 and p-value directly as 0.3127. If you input the lists in a different order, you get a test statistic of 0.3335 but the p-value is the same because this is a two-tailed test. g. Answers may vary. h. Decision: Do not reject the null hypothesis; Conclusion: There is insufficient evidence to conclude that the variances are different.
>
> **78** . The answers may vary. Sample answer: Home decorating magazines and news magazines have different variances.
>
> **80** . a. H0: = = b. Ha: ≠ c. df(n) = 7, df(d) = 6 d. F7,6 e. 0.8117 f. 0.7825 g. Answers may vary. h. i. Alpha: 0.05 ii. Decision: Do not reject the null hypothesis. iii. Reason for decision: p-value > alpha iv. Conclusion: There is not sufficient evidence to conclude that the variances are different.
>
> **82** . Here is a strip chart of the silver content of the coins:
>
> ![[c196-115.webp|46]]
>
> ![[c196-116.webp|292]]
>
> While there are differences in spread, it is not unreasonable to use ANOVA techniques. Here is the completed ANOVA table:
>
> ![[c196-117.webp|520]]
>
> Table 13.42
>
> P(F > 26.272) = 0; Reject the null hypothesis for any alpha. There is sufficient evidence to conclude that the mean silver content among the four coinages are different. From the strip chart, it appears that the first and second coinages had higher silver contents than the third and fourth.
>
> **83** . Here is a stripchart of the number of wins for the 14 teams in the AL for the 2012 season.
>
> ![[c196-118.webp|295]]
>
> While the spread seems similar, there may be some question about the normality of the data, given the wide gaps in the middle near the 0.500 mark of 82 games (teams play 162 games each season in MLB). However, one-way ANOVA is robust. Here is the ANOVA table for the data:
>
> ![[c196-119.webp|46]]
>
> ![[c196-120.webp|520]]
>
> Table 13.43
>
> P(F > 1.5521) = 0.2548 Since the p-value is so large, there is not good evidence against the null hypothesis of equal means. We decline to reject the null hypothesis. Thus, for 2012, there is not any have any good evidence of a significant difference in mean number of wins between the divisions of the American League.

> [!pagefoot]
> [[196 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
