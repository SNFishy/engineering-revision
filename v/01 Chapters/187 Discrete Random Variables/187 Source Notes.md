---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 187
page: "source"
field: "stats"
title: "187 Discrete Random Variables"
pdf_pages: [239, 302]
tags: ["oc/ch187", "oc/source", "oc/source"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 187"]]})
```

> [!tabs]
> **Source** [[187 Simple Notes|Simple]] [[187 Trainers|Trainers]] [[187 Derivations|Derivs]] [[187 Flashcards|Flashcards]] [[187 Practice Questions|Questions]] [[187 Exam Paper|Paper]] [[187 Definitions|Defs]] [[187 Equations|Eqns]] [[186 Source Notes|◀ 186]] [[188 Source Notes|188 ▶]]

# 187 · Discrete Random Variables

> [!lede]
> The book's own text for this chapter, section by section, with every figure.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 187, "strip": true})
```

> [!hero] Chapter 187 · Source Notes
> Verbatim text of OpenStax, *Introductory Statistics 2e* (Illowsky and Dean). CC BY 4.0. Access for free at openstax.org. Book pages 239–302 of the PDF. Figures are crops of the book pages.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 187, "page": "Source"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 187})
```

## Contents
[[#Introduction|Introduction]] · [[#Chapter Objectives|Chapter Objectives]] · [[#4.1 Probability Distribution Function (PDF) for a Discrete Random Variable|4.1]] · [[#4.2 Mean or Expected Value and Standard Deviation|4.2]] · [[#4.3 Binomial Distribution|4.3]] · [[#4.4 Geometric Distribution|4.4]] · [[#4.5 Hypergeometric Distribution|4.5]] · [[#4.6 Poisson Distribution|4.6]] · [[#4.7 Discrete Distribution (Playing Card Experiment)|4.7]] · [[#Discrete Distribution (Playing Card Experiment) Class Time:|Discrete Distribution (Playing Card Ex…]] · [[#4.8 Discrete Distribution (Dice Experiment Using Three Regular Dice)|4.8]] · [[#Discrete Distribution (Dice Experiment Using Three Regular Dice) Class Time:|Discrete Distribution (Dice Experiment…]] · [[#Key Terms|Key Terms]] · [[#References|References]]

## Introduction

> [!sec]- Read Introduction
> ![[c187-001.webp|720]]

## Chapter Objectives

> [!sec]- Read Chapter Objectives
> By the end of this chapter, the student should be able to:
>
> Recognize and understand discrete probability distribution functions, in general. Calculate and interpret expected values. Recognize the binomial probability distribution and apply it appropriately. Recognize the Poisson probability distribution and apply it appropriately. Recognize the geometric probability distribution and apply it appropriately. Recognize the hypergeometric probability distribution and apply it appropriately. Classify discrete word problems by their distributions.
>
> ![[c187-002.webp|153]]
>
> A student takes a ten-question, true-false quiz. Because the student had such a busy schedule, they could not study and guesses randomly at each answer. What is the probability of the student passing the test with at least a 70%?
>
> The manager of an auto dealership might be interested in the color preferences for new car buyers. Suppose on average the dealership sells 20 cars per month. What is the probability that a customer prefers red cars?
>
> These two examples illustrate two different types of probability problems involving discrete random variables. Recall that discrete data are data that you can count. A random variable describes the outcomes of a statistical experiment in words. The values of a random variable can vary with each repetition of an experiment.
>
> #### Random Variable Notation
>
> Upper case letters such as X or Y denote a random variable. Lower case letters like x or y denote the value of a random variable. If X is a random variable, then X is written in words, and x is given as a number.
>
> For example, let X = the number of heads you get when you toss three fair coins. The sample space for the toss of three fair coins is TTT; THH; HTH; HHT; HTT; THT; TTH; HHH. Then, x = 0, 1, 2, 3. X is in words and x is a number. Notice that for this example, the x values are countable outcomes. Because you can count the possible values that X can take on and the outcomes are random (the x values 0, 1, 2, 3), X is a discrete random variable.
>
> ![[c187-003.webp|585]]
>
> Toss a coin ten times and record the number of heads. After all members of the class have completed the experiment (tossed a coin ten times and counted the number of heads), fill in Table 4.1. Let X = the number of heads in ten tosses of the coin.
>
> a. Which value(s) of x occurred most frequently? b. If you tossed the coin 1,000 times, what values could x take on? Which value(s) of x do you think would occur

## 4.1 Probability Distribution Function (PDF) for a Discrete Random Variable

> [!sec]- Read 4.1
> A discrete probability distribution function has two characteristics:
>
> 1. Each probability is between zero and one, inclusive. 2. The sum of the probabilities is one.
>
> ![[c187-004.webp|82]]
>
> A child psychologist is interested in the number of times a newborn baby's crying wakes its mother after midnight. For a random sample of 50 mothers, the following information was obtained. Let X = the number of times per week a newborn baby's crying wakes its mother after midnight. For this example, x = 0, 1, 2, 3, 4, 5.
>
> P(x) = probability that X takes on a value x.
>
> ![[c187-005.webp|98]]
>
> X takes on the values 0, 1, 2, 3, 4, 5. This is a discrete PDF because:
>
> a. Each P(x) is between zero and one, inclusive. b. The sum of the probabilities is one, that is,
>
> ![[c187-006.webp|183]]
>
> ![[c187-007.webp|585]]
>
> A hospital researcher is interested in the number of times the average post-op patient will ring the nurse during a 12-hour shift. For a random sample of 50 patients, the following information was obtained. Let X = the number of times a patient rings the nurse during a 12-hour shift. For this exercise, x = 0, 1, 2, 3, 4, 5. P(x) = the probability that X takes on value x. Why is this a discrete probability distribution function (two reasons)?
>
> ![[c187-008.webp|82]]
>
> Suppose Nancy has classes three days a week. She attends classes three days a week 80% of the time, two days 15% of the time, one day 4% of the time, and no days 1% of the time. Suppose one week is randomly selected.
>
> **Problem** a. Let X = the number of days Nancy \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_.
>
> b. X takes on what values?
>
> c. Suppose one week is randomly chosen. Construct a probability distribution table (called a PDF table) like the one in Example 4.1. The table should have two columns labeled x and P(x). What does the P(x) column sum to?
>
> **Solution** a. Let X = the number of days Nancy attends class per week.
>
> b. 0, 1, 2, and 3
>
> ![[c187-009.webp|58]]
>
> ![[c187-010.webp|585]]
>
> Jeremiah has basketball practice two days a week. Ninety percent of the time, he attends both practices. Eight percent of the time, he attends one practice. Two percent of the time, he does not attend either practice. What is X and what values does it take on?

## 4.2 Mean or Expected Value and Standard Deviation

> [!sec]- Read 4.2
> The expected value is often referred to as the "long-term" average or mean. This means that over the long term of doing an experiment over and over, you would expect this average.
>
> You toss a coin and record the result. What is the probability that the result is heads? If you flip a coin two times, does probability tell you that these flips will result in one heads and one tail? You might toss a fair coin ten times and record nine heads. As you learned in Probability Topics, probability does not describe the short-term results of an experiment. It gives information about what can be expected in the long term. To demonstrate this, Karl Pearson once tossed a fair coin 24,000 times! He recorded the results of each toss, obtaining heads 12,012 times. In his experiment, Pearson illustrated the Law of Large Numbers.
>
> **The Law of Large Numbers** states that, as the number of trials in a probability experiment increases, the difference between the theoretical probability of an event and the relative frequency approaches zero (the theoretical probability and the relative frequency get closer and closer together). When evaluating the long-term results of statistical experiments, we often want to know the “average” outcome. This “long-term average” is known as the mean or expected value of the experiment and is denoted by the Greek letter μ. In other words, after conducting many trials of an experiment, you would expect this average value.
>
> The mean, μ, of a discrete probability function is the expected value.
>
> The standard deviation, σ, of the PDF is the square root of the variance.
>
> ![[c187-011.webp|142]]
>
> When all outcomes in the probability distribution are equally likely, these formulas coincide with the mean and standard deviation of the set of possible outcomes.
>
> ![[c187-012.webp|585]]
>
> ![[c187-013.webp|82]]
>
> A soccer team plays soccer zero, one, or two days a week. The probability that they play zero days is 0.2, the probability that they play one day is 0.5, and the probability that they play two days is 0.3. Find the long-term average or expected value, μ, of the number of days per week the soccer team plays soccer.
>
> To do the problem, first let the random variable X = the number of days the soccer team plays soccer per week. X takes on the values 0, 1, 2. Construct a PDF table adding a column x\*P(x). In this column, you will multiply each x value by its probability.
>
> ![[c187-014.webp|131]]
>
> Table 4.5 Expected Value Table This table is called an expected value table. The table helps you calculate the expected value or long-term average.
>
> Add the last column x\*P(x) to find the long term average or expected value: (0)(0.2) + (1)(0.5) + (2)(0.3) = 0 + 0.5 + 0.6 = 1.1.
>
> The expected value is 1.1. The soccer team would, on the average, expect to play soccer 1.1 days per week. The number 1.1 is the long-term average or expected value if the soccer team plays soccer week after week after week. We say μ = 1.1.
>
> ![[c187-015.webp|585]]
>
> A customer orders 1, 2, or 3 bottles of water. The probability of ordering 1 bottle is 0.6, the probability of ordering 2 bottles is 0.3, and the probability of ordering 3 bottles is 0.1. Find the long-term average or expected value, μ, of the
>
> ![[c187-016.webp|82]]
>
> Find the expected value of the number of times a newborn baby's crying wakes its parents after midnight. The expected value is the expected number of times per week a newborn baby's crying wakes its parents after midnight. Calculate the standard deviation of the variable as well.
>
> ![[c187-017.webp|321]]
>
> Table 4.6 You expect a newborn to wake its parents after midnight 2.1 times per week, on the average.
>
> ![[c187-018.webp|321]]
>
> Table 4.6 You expect a newborn to wake its parents after midnight 2.1 times per week, on the average.
>
> Add the values in the third column of the table to find the expected value of X: μ = Expected Value = = 2.1
>
> Use μ to complete the table. The fourth column of this table will provide the values you need to calculate the standard deviation. For each value x, multiply the square of its deviation by its probability. (Each deviation has the format x – μ).
>
> Add the values in the fourth column of the table:
>
> 0.1764 + 0.2662 + 0.0046 + 0.1458 + 0.2888 + 0.1682 = 1.05
>
> The standard deviation of X is the square root of this sum: σ = ≈ 1.0247
>
> ![[c187-019.webp|585]]
>
> A hospital researcher is interested in the number of times the average post-op patient will ring the nurse during a 12-hour shift. For a random sample of 50 patients, the following information was obtained. What is the expected value?
>
> ![[c187-020.webp|82]]
>
> Suppose you play a game of chance in which five numbers are chosen from 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. A computer randomly selects five numbers from zero to nine with replacement. You pay \$2 to play and could profit \$100,000 if you match all five numbers in order (you get your \$2 back plus \$100,000). Over the long term, what is your expected profit of playing the game?
>
> To do this problem, set up an expected value table for the amount of money you can profit.
>
> Let X = the amount of money you profit. The values of x are not 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Since you are interested in your profit (or loss), the values of x are 100,000 dollars and −2 dollars.
>
> To win, you must get all five numbers correct, in order. The probability of choosing one correct number is because there are ten numbers. You may choose a number more than once. The probability of choosing all five numbers correctly and in order is
>
> ![[c187-021.webp|294]]
>
> Therefore, the probability of winning is 0.00001 and the probability of losing is
>
> The expected value table is as follows:
>
> ![[c187-022.webp|284]]
>
> Table 4.8 Αdd the last column. –1.99998 + 1 = –0.99998
>
> Since –0.99998 is about –1, you would, on average, expect to lose approximately \$1 for each game you play. However, each time you play, you either lose \$2 or profit \$100,000. The \$1 is the average or expected LOSS per game after playing this game over and over.
>
> ![[c187-023.webp|585]]
>
> of each card before it is drawn. The cards are replaced in the deck on each draw. You pay \$1 to play. If you guess the right suit every time, you get your money back and \$256. What is your expected profit of playing the game over the long term?
>
> ![[c187-024.webp|82]]
>
> Suppose you play a game with a biased coin. You play each game by tossing the coin once. P(heads) = and P(tails) = .
>
> If you toss a head, you pay \$6. If you toss a tail, you win \$10. If you play this game many times, will you come out ahead?
>
> **Problem** a. Define a random variable X.
>
> b. Complete the following expected value table.
>
> ![[c187-025.webp|129]]
>
> c. What is the expected value, μ? Do you come out ahead?
>
> **Solution** a. X = amount of profit
>
> ![[c187-026.webp|142]]
>
> Table 4.10 c. Add the last column of the table. The expected value μ = . You lose, on average, about 67 cents each time you play the game so you do not come out ahead.
>
> ![[c187-027.webp|585]]
>
> Like data, probability distributions have standard deviations. To calculate the standard deviation (σ) of a probability distribution, find each deviation from its expected value, square it, multiply it by its probability, add the products, and take the square root. To understand how to do the calculation, look at the table for the number of days per week a men's soccer team plays soccer. To find the standard deviation, add the entries in the column labeled (x – μ)2P(x) and take the square root.
>
> ![[c187-028.webp|247]]
>
> Table 4.12
>
> Add the last column in the table. 0.242 + 0.005 + 0.243 = 0.490. The standard deviation is the square root of 0.49, or σ =
>
> Generally for probability distributions, we use a calculator or a computer to calculate μ and σ to reduce roundoff error. For some probability distributions, there are short-cut formulas for calculating μ and σ.
>
> ![[c187-029.webp|82]]
>
> **Problem** Toss a fair, six-sided die twice. Let X = the number of faces that show an even number. Construct a table like Table 4.11 and calculate the mean μ and standard deviation σ of X.
>
> **Solution** Tossing one fair six-sided die twice has the same sample space as tossing two fair six-sided dice. The sample space has 36 outcomes:
>
> ![[c187-030.webp|238]]
>
> Table 4.13
>
> Use the sample space to complete the following table:
>
> ![[c187-031.webp|193]]
>
> Table 4.14 Calculating μ and σ.
>
> Add the values in the third column to find the expected value: μ = = 1. Use this value to complete the fourth column.
>
> Add the values in the fourth column and take the square root of the sum: σ = ≈ 0.7071.
>
> ![[c187-032.webp|585]]
>
> Two stacks of cards are placed on a table. Each stack has cards number 1 to 8. One card from each stack is picked up. Let X = number of cards showing an odd number. Construct a table like Table 4.11 and calculate the mean µ and standard deviation σ of X.
>
> ![[c187-033.webp|82]]
>
> **Problem** On May 11, 2013 at 9:30 PM, the probability that moderate seismic activity (one moderate earthquake) would occur in the next 48 hours in Iran was about 21.42%. Suppose you make a bet that a moderate earthquake will occur in Iran during this period. If you win the bet, you win \$50. If you lose the bet, you pay \$20. Let X = the amount of profit from a bet.
>
> P(win) = P(one moderate earthquake will occur) = 21.42%
>
> P(loss) = P(one moderate earthquake will not occur) = 100% – 21.42%
>
> If you bet many times, will you come out ahead? Explain your answer in a complete sentence using numbers. What is the standard deviation of X? Construct a table similar to Table 4.12 and Table 4.13 to help you answer these questions.
>
> ![[c187-034.webp|357]]
>
> Table 4.15
>
> Mean = Expected Value = 10.71 + (–15.716) = –5.006.
>
> If you make this bet many times under the same conditions, your long term outcome will be an average loss of \$5.01 per bet.
>
> ![[c187-035.webp|585]]
>
> On May 11, 2013 at 9:30 PM, the probability that moderate seismic activity (one moderate earthquake) would occur in the next 48 hours in Japan was about 1.08%. As in Example 4.8, you bet that a moderate earthquake will occur in Japan during this period. If you win the bet, you win \$100. If you lose the bet, you pay \$10. Let X = the amount of profit from a bet. Find the mean and standard deviation of X.
>
> Some of the more common discrete probability functions are binomial, geometric, hypergeometric, and Poisson. Most elementary courses do not cover the geometric, hypergeometric, and Poisson. Your instructor will let you know if they wish to cover these distributions.
>
> A probability distribution function is a pattern. You try to fit a probability problem into a pattern or distribution in order to perform the necessary calculations. These distributions are tools to make solving probability problems easier. Each distribution has its own special characteristics. Learning the characteristics enables you to distinguish among the different distributions.

## 4.3 Binomial Distribution

> [!sec]- Read 4.3
> There are three characteristics of a binomial experiment.
>
> 1. There are a fixed number of trials. Think of trials as repetitions of an experiment. The letter n denotes the number of trials. 2. There are only two possible outcomes, called "success" and "failure," for each trial. The letter p denotes the probability of a success on one trial, and q denotes the probability of a failure on one trial. p + q = 1. 3. The n trials are independent and are repeated using identical conditions. Because the n trials are independent, the outcome of one trial does not help in predicting the outcome of another trial. Another way of saying this is that for each individual trial, the probability, p, of a success and probability, q, of a failure remain the same. For example, randomly guessing at a true-false statistics question has only two outcomes. If a success is guessing correctly, then a failure is guessing incorrectly. Suppose Joe always guesses correctly on any statistics true-false question with probability p = 0.6. Then, q = 0.4. This means that for every true-false statistics question Joe answers, his probability of success (p = 0.6) and his probability of failure (q = 0.4) remain the same.
>
> The outcomes of a binomial experiment fit a binomial probability distribution. The random variable X = the number of successes obtained in the n independent trials.
>
> The mean, μ, and variance, σ2, for the binomial probability distribution are μ = np and σ2 = npq. The standard deviation, σ, is then σ = .
>
> Any experiment that has characteristics two and three and where n = 1 is called a Bernoulli Trial (named after Jacob Bernoulli who, in the late 1600s, studied them extensively). A binomial experiment takes place when the number of successes is counted in one or more Bernoulli Trials.
>
> ![[c187-036.webp|82]]
>
> At ABC College, the withdrawal rate from an elementary physics course is 30% for any given term. This implies that, for any given term, 70% of the students stay in the class for the entire term. A "success" could be defined as an individual who withdrew. The random variable X = the number of students who withdraw from the randomly selected elementary physics class.
>
> ![[c187-037.webp|585]]
>
> The state health board is concerned about the amount of fruit available in school lunches. Forty-eight percent of schools in the state offer fruit in their lunches every day. This implies that 52% do not. What would a "success" be in this case?
>
> ![[c187-038.webp|88]]
>
> Suppose you play a game that you can only either win or lose. The probability that you win any game is 55%, and the probability that you lose is 45%. Each game you play is independent. If you play the game 20 times, write the function that describes the probability that you win 15 of the 20 times. Here, if you define X as the number of wins, then X takes on the values 0, 1, 2, 3, ..., 20. The probability of a success is p = 0.55. The probability of a failure is q = 0.45. The number of trials is n = 20. The probability question can be stated mathematically as P(x = 15).
>
> ![[c187-039.webp|585]]
>
> A trainer is teaching a rescued dolphin to catch live fish before returning it to the wild. The probability that the dolphin successfully catches a fish is 35%, and the probability that the dolphin does not successfully catch the fish is 65%. Out of 20 attempts, you want to find the probability that the dolphin succeeds 12 times. State the probability question mathematically.
>
> ![[c187-040.webp|88]]
>
> **Problem** A coin has been altered to weight the outcome from 0.5 to 0.25 and flipped 5 times. Each flip is independent. What is the probability of getting more than 3 heads? Let X = the number of heads in 5 flips of the fair coin. X takes on the values 0, 1, 2, 3, 4, 5. Since the coin is altered to result in p = 0.25, q is 0.75. The number of trials is n = 5. State the probability question mathematically.
>
> First develop fully the probability density function and graph the probability density function. With the fully developed probability density function we can simply read the solution to the question heads. We have added the two individual probabilities because of the addition rule from Probability Topics.
>
> *Figure 4.2 also allows us to see the link between the probability density function and probability and area. We also see in Figure 4.2 the skew of the binomial distribution when p is not equal to 0.5. In Figure 4.2 the distribution is skewed right as a result of because .*
>
> ![[c187-041.webp|405]]
>
> ![[c187-042.webp|173]]
>
> ![[c187-043.webp|585]]
>
> A fair, six-sided die is rolled ten times. Each roll is independent. You want to find the probability of rolling a one more than three times. State the probability question mathematically.
>
> ![[c187-044.webp|88]]
>
> Approximately 70% of statistics students do their homework in time for it to be collected and graded. Each student does homework independently. In a statistics class of 50 students, what is the probability that at least 40 will do their homework on time? Students are selected randomly.
>
> **Problem** a. This is a binomial problem because there is only a success or a \_\_\_\_\_\_\_\_\_\_, there are a fixed number of trials, and the probability of a success is 0.70 for each trial.
>
> b. If we are interested in the number of students who do their homework on time, then how do we define X?
>
> c. What values does x take on?
>
> d. What is a "failure," in words?
>
> e. If p + q = 1, then what is q?
>
> f. The words "at least" translate as what kind of inequality for the probability question P(x \_\_\_\_ 40).
>
> **Solution** a. failure b. X = the number of statistics students who do their homework on time c. 0, 1, 2, …, 50 d. Failure is defined as a student who does not complete their homework on time.
>
> The probability of a success is p = 0.70. The number of trials is n = 50.
>
> e. q = 0.30 f. greater than or equal to (≥) The probability question is P(x ≥ 40).
>
> ![[c187-045.webp|585]]
>
> Sixty-five percent of people pass the state driver’s exam on the first try. A group of 50 individuals who have taken the driver’s exam is randomly selected. Give two reasons why this is a binomial problem.
>
> #### Notation for the Binomial: B = Binomial Probability Distribution Function
>
> X ~ B(n, p)
>
> Read this as "X is a random variable with a binomial distribution." The parameters are n and p; n = number of trials, p = probability of a success on each trial.
>
> ![[c187-046.webp|88]]
>
> It has been stated that about 41% of adult workers have a high school diploma but do not pursue any further education. If 20 adult workers are randomly selected, find the probability that at most 12 of them have a high school diploma but do not pursue any further education. How many adult workers do you expect to have a high school diploma but do not pursue any further education?
>
> Let X = the number of workers who have a high school diploma but do not pursue any further education.
>
> X takes on the values 0, 1, 2, ..., 20 where n = 20, p = 0.41, and q = 1 – 0.41 = 0.59. X ~ B(20, 0.41)
>
> Find P(x ≤ 12). P(x ≤ 12) = 0.9738. (calculator or computer)
>
> ![[c187-047.webp|585]]
>
> ![[c187-048.webp|585]]
>
> **To calculate P(x ≤ value): binomcdf(n, p, number)** if "number" is left out, the result is the cumulative binomial probability table. For this problem: After you are in 2nd DISTR, arrow down to binomcdf. Press ENTER. Enter 20,0.41,12). The
>
> ![[c187-049.webp|585]]
>
> The probability that at most 12 workers have a high school diploma but do not pursue any further education is 0.9738.
>
> The graph of X ~ B(20, 0.41) is as follows:
>
> ![[c187-050.webp|300]]
>
> The y-axis contains the probability of x, where X = the number of workers who have only a high school diploma.
>
> The number of adult workers that you expect to have a high school diploma but not pursue any further education is the mean, μ = np = (20)(0.41) = 8.2.
>
> The formula for the variance is σ2 = npq. The standard deviation is σ = .
>
> σ = = 2.20.
>
> ![[c187-051.webp|585]]
>
> About 32% of students participate in a community volunteer program outside of school. If 30 students are selected at random, find the probability that at most 14 of them participate in a community volunteer program outside of school. Use the TI-83+ or TI-84 calculator to find the answer.
>
> ![[c187-052.webp|88]]
>
> **Problem** In the 2013 Jerry’s Artarama art supplies catalog, there are 560 pages. Eight of the pages feature signature artists. Suppose we randomly sample 100 pages. Let X = the number of pages that feature signature artists.
>
> a. What values does x take on? b. What is the probability distribution? Find the following probabilities:
>
> i. the probability that two pages feature signature artists ii. the probability that at most six pages feature signature artists iii. the probability that more than three pages feature signature artists.
>
> c. Using the formulas, calculate the (i) mean and (ii) standard deviation.
>
> **Solution** a. x = 0, 1, 2, 3, 4, 5, 6, 7, 8 b. X ~ B i. P(x = 2) = binompdf = 0.2466 ii. P(x ≤ 6) = binomcdf = 0.9994 iii. P(x > 3) = 1 – P(x ≤ 3) = 1 – binomcdf = 1 – 0.9443 = 0.0557 c. i. Mean = np = (100) = ≈ 1.4286 ii. Standard Deviation = = ≈ 1.1867
>
> ![[c187-053.webp|159]]
>
> ![[c187-054.webp|585]]
>
> According to a Gallup poll, 60% of American adults prefer saving over spending. Let X = the number of American adults out of a random sample of 50 who prefer saving to spending.
>
> i. the probability that 25 adults in the sample prefer saving over spending ii. the probability that at most 20 adults prefer saving iii. the probability that more than 30 adults prefer saving
>
> ![[c187-055.webp|88]]
>
> The lifetime risk of developing cancer is about one in 67 (1.5%). Suppose we randomly sample 200 people. Let X = the number of people who will develop cancer.
>
> **Problem** a. What is the probability distribution for X? b. Using the formulas, calculate the (i) mean and (ii) standard deviation of X.
>
> c. Use your calculator to find the probability that at most eight people develop cancer d. Is it more likely that five or six people will develop cancer? Justify your answer numerically.
>
> ![[c187-056.webp|321]]
>
> c. d. The probability that five people develop cancer is 0.1011. The probability that six people develop cancer is 0.0500.
>
> ![[c187-057.webp|585]]
>
> During a certain NBA season, a player for the Los Angeles Clippers had the highest field goal completion rate in the league. This player scored with 61.3% of his shots. Suppose you choose a random sample of 80 shots made by this player during the season. Let X = the number of shots that scored points.
>
> ![[c187-058.webp|585]]
>
> c. Use your calculator to find the probability that this player scored with 60 of these shots. d. Find the probability that this player scored with more than 50 of these shots.
>
> ![[c187-059.webp|88]]
>
> The following example illustrates a problem that is not binomial. It violates the condition of independence. ABC College has a student advisory committee made up of ten staff members and six students. The committee wishes to choose a chairperson and a recorder. What is the probability that the chairperson and recorder are both students? The names of all committee members are put into a box, and two names are drawn without replacement. The first name drawn determines the chairperson and the second name the recorder. There are two trials. However, the trials are not independent because the outcome of the first trial affects the outcome of the second trial. The probability of a student on the first draw is . The probability of a student on the second draw is , when the first draw selects a student. The probability is , when the first draw selects a staff member. The probability of drawing a student's name changes for each of the trials and, therefore, violates the condition of independence.
>
> ![[c187-060.webp|585]]
>
> A lacrosse team is selecting a captain. The names of all the seniors are put into a hat, and the first three that are drawn will be the captains. The names are not replaced once they are drawn (one person cannot be two captains). You want to see if the captains all play the same position. State whether this is binomial or not and state why.

## 4.4 Geometric Distribution

> [!sec]- Read 4.4
> There are four main characteristics of a geometric experiment.
>
> 1. A trial is repeated until a success occurs. Think of this as one or more Bernoulli trials with all failures except the last one, which is a success. In other words, you keep repeating what you are doing until the first success. Then you stop. For example, you throw a dart at a bullseye until you hit the bullseye. The first time you hit the bullseye is a "success," so you stop throwing the dart. It might take six tries until you hit the bullseye. You can think of the trials as failure, failure, failure, failure, failure, success, STOP. In theory, the number of trials could go on forever. 2. The repeated trials are independent of each other. 3. The probability, p, of a success and the probability, q, of a failure is the same for each trial. and For example, the probability of rolling a three when you throw one fair die is . This is true no matter how many times you roll the die. Suppose you want to know the probability of getting the first three on the fifth roll. On rolls one through four, you do not get a face with a three. The probability for each of the rolls is the probability of a failure. The probability of getting a first three on the fifth roll is 4. The random variable X represents the number of the trial in which the first success occurs. That is, X = the number of independent trials until the first success.
>
> ![[c187-061.webp|171]]
>
> The following are additional attributes of the geometric distribution:
>
> 5. The random variable is discrete. The random variable may be defined in two ways depending upon the analyst’s interest. In the example above for throwing a die, the question was “What is the probability that the first success will be on the fifth throw?” Alternatively, the question could be asked as “What is the probability that it takes four failures before a success?” We will see that each way of asking the question will alter the form of the geometric probability density function slightly and will change the mean and standard deviation of the geometric pdf. 6. Implicit in the random variable is that the probability of a success is constant and therefore so is the probability of a failure. For flipping a coin this is obvious, but in experiments that require skill, such as hitting a baseball or throwing a dart, one might consider that learning during the experiment would alter the probability of a success. The geometric distribution cannot capture “learning” thus the historical probability of success is assumed to be constant. 7. The geometric distribution is “memoryless.” There are very few probability density functions that are what is known as “memoryless,” and the Geometric distribution is the only one with a discrete random variable that is memoryless.
>
> As an example, historically Major League Baseball player Jones has a record of hitting the ball for at least an advance to first base with a probability of 0.20. Jones has not had a hit in his last 10 times at bat. What is the probability that Jones will get a hit in his third time at bat? The answer ignores his 10 previous failures. All events prior to the events in current time are irrelevant and thus are considered “memoryless.”
>
> Formally: where k = number of previous failures
>
> Jones’s probability of a hit begins anew each time he comes to bat. This feature of the geometric distribution results in a curious result: Drawing parts from a manufacturing process to test for parts that are defective, the geometric distribution begins with a clean slate each time the tests begin with no consideration of previous test results. More on this when we get to the exponential probability density function.
>
> ![[c187-062.webp|88]]
>
> You play a game of chance that you can either win or lose (there are no other possibilities) until you lose. Your probability of losing is p = 0.57. What is the probability that it takes five games until you lose? Let X = the number of games you play until you lose (includes the losing game). Then X takes on the values 1, 2, 3, ... (could go on indefinitely). The probability question is P(x = 5).
>
> ![[c187-063.webp|585]]
>
> You throw darts at a board until you hit the center area. Your probability of hitting the center area is p = 0.17. You want to find the probability that it takes eight throws until you hit the center. What values does X take on?
>
> ![[c187-064.webp|88]]
>
> **Problem** A safety engineer feels that 35% of all industrial accidents in the plant are caused by failure of employees to follow instructions. They decide to look at the accident reports (selected randomly and replaced in the pile after reading) until they find one that shows an accident caused by failure of employees to follow instructions. On average, how many reports would the safety engineer expect to look at until they find a report showing an accident caused by employee failure to follow instructions? What is the probability that the safety engineer will have to examine at least three reports until they find a report showing an accident caused by employee failure to follow instructions?
>
> Let X = the number of accidents the safety engineer must examine until they find a report showing an accident caused by employee failure to follow instructions. X takes on the values 1, 2, 3, .... The first question asks you to find the expected value or the mean. The second question asks you to find P(x ≥ 3). ("At least" translates to a "greater than or equal to" symbol).
>
> **Solution** a. On average, how many reports would the safety engineer expect to review until they find a report showing an accident caused by something other than failure to follow instructions? This question asks you to find the expected value or the mean. This is the average number of failures from something other than following instructions. The formula for the mean of this geometric distribution is:
>
> Note that the mean does not need to be a whole number although the random variable is discrete and must be a counting number b. What is the probability that the safety engineer will have to examine at least three reports until they find a report showing an accident caused by employee failure to follow instructions? This question is answered by first defining the random variable. Let X = the number of accidents the safety engineer must examine until they find a report showing an accident caused by employee failure to follow instructions. X can take on the values 1, 2, 3, 4, … ∞. Unlike the binomial distribution with a fixed number of trials, the geometric distribution may have an infinite number of failed trials before a success occurs. This second question asks you to find . ("At least" translates to a "greater than or equal to" symbol.) In a binomial distribution, we saw the solution to questions of “more than” or “less than” would be to calculate each probability individually and add from zero to three. If the probability of interest is “greater than or equal to” (≥) the individual probabilities are added from zero to three and then subtracted from one.
>
> Because we cannot add the full range of the geometric distribution random variable because it goes through infinity, an alternative solution is developed. An alternative geometric distribution pair of formulas provides solutions for questions asking for probabilities “more than” and “less than.” If the question is: What is the probability it takes MORE THAN n events to get first success?
>
> What is the probability it takes LESS THAN n event for success?
>
> ![[c187-065.webp|585]]
>
> An instructor feels that 15% of students get below a C on their final exam. They decide to look at final exams (selected randomly and replaced in the pile after reading) until they find one that shows a grade below a C. We want to know the probability that the instructor will have to examine at least ten exams until they find one with a grade below a C. What is the probability question stated mathematically?
>
> ![[c187-066.webp|88]]
>
> Suppose that you are looking for a student at your college who lives within five miles of you. You know that 55% of the 25,000 students do live within five miles of you. You randomly contact students from the college until one says they live within five miles of you. What is the probability that you need to contact four people?
>
> This is a geometric problem because you may have a number of failures before you have the one success you desire. Also, the probability of a success stays the same each time you ask a student if they live within five miles of you. There is no definite number of trials (number of times you ask a student).
>
> **Problem** a. Let X = the number of \_\_\_\_\_\_\_\_\_\_\_\_ you must ask \_\_\_\_\_\_\_\_\_\_\_\_ one says yes.
>
> b. What values does X take on?
>
> c. What are p and q?
>
> d. The probability question is P(\_\_\_\_\_\_\_).
>
> **Solution** a. Let X = the number of students you must ask until one says yes.
>
> b. 1, 2, 3, …, (total number of students)
>
> c. p = 0.55; q = 0.45
>
> ![[c187-067.webp|585]]
>
> You need to find a store that carries a special printer ink. You know that of the stores that carry printer ink, 10% of them carry the special ink. You randomly call each store until one has the ink you need. What are p and q?
>
> #### Notation for the Geometric: G = Geometric Probability Distribution Function
>
> Read this as "X is a random variable with a geometric distribution." The parameter is p; p = the probability of a success for each trial.
>
> CASE I: Random Variable X Is Event of First Success
>
> In this case we ask, “What is the probability that we will have some number x of events of interest to us of failures before a success?”
>
> The geometric pdf tells us the probability that the first occurrence of success requires x number of failure independent trials, each with probability . If the probability of success on each trial is p, then the probability that the xth trial (out of x trials) is the first success is:
>
> ![[c187-068.webp|115]]
>
> Like the binomial distribution, the geometric distribution has the parameters of the mean and standard deviation. The expected value of X, the mean for Case I, is This tells us how many failed trials to expect until we get the first success. This count includes in the count of trials the trial that results in success. The above form of the geometric distribution is used for modeling the number of trials until the first success. The number of trials includes the one that is a success: x = all trials including the one that is a success. This can be seen in the form of the formula. If X = number of trials including the success, then we must multiply the probability of failure, , times the number of failures, that is . The standard deviation of Case I of the geometric distribution is:
>
> ![[c187-069.webp|109]]
>
> CASE II: Random Variable X Is Number of Failures BEFORE a Success
>
> By contrast to Case I, the following form of the geometric distribution used for modeling number of failures until the first success is:
>
> ![[c187-070.webp|111]]
>
> In this case the trial that is the success is not counted as a trial in the formula: x = number of failures. The expected value, the mean, of this distribution is . This tells us how many failures to expect before we have a success. In either case, the sequence of probabilities is a geometric sequence. In Case II, the standard deviation parameter is:
>
> ![[c187-071.webp|541]]
>
> ![[c187-072.webp|195]]
>
> The y-axis in Figure 4.4 contains the probability of x, and the x-axis is the random number components tested. For example, at the probability it will be found to be defective is 0.0196. With two components tested, the probability the second component is defective is graphed at a probability of 0.0196 at on the x axis. For the probability that the third component is defective we find (The first two are the same because of rounding in the computations.)
>
> Notice on Figure 4.4 that the probabilities decline by the same step down with each change in the value of x. This increment is called the common ratio. This exists for the geometric probability distribution uniquely. The common ratio, called r, can be calculated by dividing any value by the previous value, e.g.,
>
> For this set of data, therefore, the common ratio is 0.98. The common ratio then multiplied by any other probability value will provide the next probability value in the sequence. For example, the probability that the sixth component tested is a failure is 0.018078. Check this using the formula from Case I. Now we have the . Knowing this and the common ratio we can calculate the by simple multiplication: , the same value we found earlier by using the geometric probability distribution. This common ratio increment is the same ratio between every number and is called a geometric progression and thus the name for this probability density function. Once the common ratio is calculated, any one desires to know can be easily found.
>
> ![[c187-073.webp|210]]
>
> The number of components that you would expect to test until you find the first defective component is the mean, for this case of defective components. The formula for the mean of the geometric distribution for the random variable defined as number of failures before first success is
>
> See Example 4.20 for an example where the geometric random variable is defined as number of trials until first success. The expected value of this formula for the geometric distribution will be different from this version of the distribution. Case II also has a variance, but this is changed from the Case I formula. This formula for the variance is:
>
> ![[c187-074.webp|115]]
>
> ![[c187-075.webp|284]]
>
> The formula for the variance is
>
> The standard deviation is
>
> ![[c187-076.webp|88]]
>
> Assume that the probability of a defective computer component is 0.02. Components are randomly selected. Find the probability that the first defect is caused by the seventh component tested. How many components do you expect to test until one is found to be defective?
>
> Let X = the number of computer components tested until the first defect is found.
>
> X takes on the values 1, 2, 3, ... where p = 0.02.
>
> Find P(x = 7). P(x = 7) = 0.0177.
>
> ![[c187-077.webp|585]]
>
> To find the probability that x ≤ 7, follow the same instructions EXCEPT select E:geometcdf(as the distribution function.
>
> The probability that the seventh component is the first defect is 0.0177.
>
> The formula for the variance is σ2 = = = 2,450
>
> ![[c187-078.webp|190]]
>
> The standard deviation is σ = = = 49.5
>
> ![[c187-079.webp|585]]
>
> The probability of a defective steel rod is 0.01. Steel rods are selected at random. Find the probability that the first defect occurs on the ninth steel rod. Use the TI-83+ or TI-84 calculator to find the answer.
>
> ![[c187-080.webp|88]]
>
> **Problem** The lifetime risk of developing cancer is about one in 67 (1.5%). Let X = the number of people you ask until one says they have cancer. Then X is a discrete random variable with a geometric distribution: or a. What is the probability of that you ask ten people before one says they have cancer? b. What is the probability that you must ask 20 people?
>
> c. Find the (i) mean and (ii) standard deviation of X.
>
> ![[c187-081.webp|297]]
>
> ![[c187-082.webp|585]]
>
> The literacy rate for a nation measures the proportion of people age 15 and over who can read and write. The literacy rate for women in Afghanistan is 12%. Let X = the number of Afghani women you ask until one says that she is literate.

## 4.5 Hypergeometric Distribution

> [!sec]- Read 4.5
> There are five characteristics of a hypergeometric experiment.
>
> 1. You take samples from two groups. 2. You are concerned with a group of interest, called the first group. 3. You sample without replacement from the combined groups. For example, you want to choose a softball team from a combined group of 11 men and 13 women. The team consists of ten players. 4. Each pick is not independent, since sampling is without replacement. In the softball example, the probability of picking a woman first is . The probability of picking a man second is if a woman was picked first. It is if a man was picked first. The probability of the second pick depends on what happened in the first pick. 5. You are not dealing with Bernoulli Trials.
>
> The outcomes of a hypergeometric experiment fit a hypergeometric probability distribution. The random variable X = the number of items from the group of interest.
>
> ![[c187-083.webp|88]]
>
> **Problem** A candy dish contains 100 jelly beans and 80 gumdrops. Fifty candies are picked at random. What is the probability that 35 of the 50 are gumdrops? The two groups are jelly beans and gumdrops. Since the probability question asks for the probability of picking gumdrops, the group of interest (first group) is gumdrops. The size of the group of interest (first group) is 80. The size of the second group is 100. The size of the sample is 50 (jelly beans or gumdrops). Let X = the number of gumdrops in the sample of 50. X takes on the values x = 0, 1, 2, ..., 50. What is the probability statement written mathematically?
>
> **Solution** P(x = 35)
>
> ![[c187-084.webp|585]]
>
> A bag contains letter tiles. Forty-four of the tiles are vowels, and 56 are consonants. Seven tiles are picked at random. You want to know the probability that four of the seven tiles are vowels. What is the group of interest, the size of the group of interest, and the size of the sample?
>
> ![[c187-085.webp|88]]
>
> **Problem** Suppose a shipment of 100 laptops is known to have ten defective laptops. An inspector randomly chooses 12 for inspection. He is interested in determining the probability that, among the 12 laptops, at most two are defective. The two groups are the 90 non-defective laptops and the 10 defective laptops. The group of interest (first group) is the defective group because the probability question asks for the probability of at most two defective laptops. The size of the sample is 12 laptops. (They may be non-defective or defective.) Let X = the number of defective laptops in the sample of 12. X takes on the values 0, 1, 2, ..., 10. X may not take on the values 11 or 12. The sample size is 12, but there are only 10 defective laptops. Write the probability statement mathematically.
>
> **Solution** P(x ≤ 2)
>
> ![[c187-086.webp|585]]
>
> A gross of eggs contains 144 eggs. A particular gross is known to have 12 cracked eggs. An inspector randomly chooses 15 for inspection. She wants to know the probability that, among the 15, at most three are cracked. What is X, and what values does it take on?
>
> ![[c187-087.webp|88]]
>
> You are president of an on-campus special events organization. You need a committee of seven students to plan a special birthday party for the president of the college. Your organization consists of 18 women and 15 men. You are interested in the number of men on your committee. If the members of the committee are randomly selected, what is the probability that your committee has more than four men?
>
> This is a hypergeometric problem because you are choosing your committee from two groups (men and women).
>
> **Problem** a. Are you choosing with or without replacement?
>
> b. What is the group of interest?
>
> c. How many are in the group of interest?
>
> d. How many are in the other group?
>
> e. Let X = \_\_\_\_\_\_\_\_\_ on the committee. What values does X take on?
>
> f. The probability question is P(\_\_\_\_\_\_\_).
>
> **Solution** a. without b. the men d. 18 women e. Let X = the number of men on the committee. x = 0, 1, 2, …, 7.
>
> ![[c187-088.webp|585]]
>
> A palette has 200 milk cartons. Of the 200 cartons, it is known that ten of them have leaked and cannot be sold. A stock clerk randomly chooses 18 for inspection. He wants to know the probability that among the 18, no more than two are leaking. Give five reasons why this is a hypergeometric problem.
>
> #### Notation for the Hypergeometric: H = Hypergeometric Probability Distribution Function
>
> X ~ H(r, b, n)
>
> Read this as "X is a random variable with a hypergeometric distribution." The parameters are r, b, and n; r = the size of the group of interest (first group), b = the size of the second group, n = the size of the chosen sample.
>
> ![[c187-089.webp|88]]
>
> A school site committee is to be chosen randomly from six men and five women. If the committee consists of four members chosen randomly, what is the probability that two of them are men? How many men do you expect to be on the committee?
>
> Let X = the number of men on the committee of four. The men are the group of interest (first group).
>
> X takes on the values 0, 1, 2, 3, 4, where r = 6, b = 5, and n = 4. X ~ H(6, 5, 4)
>
> Find P(x = 2). P(x = 2) = 0.4545 (calculator or computer)
>
> ![[c187-090.webp|585]]
>
> The probability that there are two men on the committee is about 0.45.
>
> The graph of X ~ H(6, 5, 4) is:
>
> ![[c187-091.webp|296]]
>
> The y-axis contains the probability of X, where X = the number of men on the committee.
>
> You would expect m = 2.18 (about two) men on the committee.
>
> The formula for the mean is
>
> ![[c187-092.webp|585]]
>
> An intramural basketball team is to be chosen randomly from 15 boys and 12 girls. The team has ten slots. You want to know the probability that eight of the players will be boys. What is the group of interest and the sample?

## 4.6 Poisson Distribution

> [!sec]- Read 4.6
> There are two main characteristics of a Poisson experiment.
>
> 1. The Poisson probability distribution gives the probability of a number of events occurring in a fixed interval of time or space if these events happen with a known average rate and independently of the time since the last event. For example, a book editor might be interested in the number of words spelled incorrectly in a particular book. It might be that, on the average, there are five words spelled incorrectly in 100 pages. The interval is the 100 pages. 2. The Poisson distribution may be used to approximate the binomial if the probability of success is "small" (such as 0.01) and the number of trials is "large" (such as 1,000). You will verify the relationship in the homework exercises. n is the number of trials, and p is the probability of a "success."
>
> The random variable X = the number of occurrences in the interval of interest.
>
> ![[c187-093.webp|88]]
>
> The average number of loaves of bread put on a shelf in a bakery in a half-hour period is 12. Of interest is the number of loaves of bread put on the shelf in five minutes. The time interval of interest is five minutes. What is the probability that the number of loaves, selected randomly, put on the shelf in five minutes is three?
>
> Let X = the number of loaves of bread put on the shelf in five minutes. If the average number of loaves put on the shelf in 30 minutes (half-hour) is 12, then the average number of loaves put on the shelf in five minutes is (12) = 2 loaves of bread.
>
> The probability question asks you to find P(x = 3).
>
> ![[c187-094.webp|585]]
>
> The average number of fish caught in an hour is eight. Of interest is the number of fish caught in 15 minutes. The time interval of interest is 15 minutes. What is the average number of fish caught in 15 minutes?
>
> ![[c187-095.webp|88]]
>
> **Problem** A bank expects to receive six bad checks per day, on average. What is the probability of the bank getting fewer than five bad checks on any given day? Of interest is the number of checks the bank receives in one day, so the time interval of interest is one day. Let X = the number of bad checks the bank receives in one day. If the bank expects to receive six bad checks per day then the average is six checks per day. Write a mathematical statement for the probability question.
>
> **Solution** P(x < 5)
>
> ![[c187-096.webp|585]]
>
> An electronics store expects to have ten returns per day on average. The manager wants to know the probability of the store getting fewer than eight returns on any given day. State the probability question mathematically.
>
> ![[c187-097.webp|88]]
>
> You notice that a news reporter says "uh," on average, two times per broadcast. What is the probability that the news reporter says "uh" more than two times per broadcast.
>
> This is a Poisson problem because you are interested in knowing the number of times the news reporter says "uh" during a broadcast.
>
> **Problem** a. What is the interval of interest?
>
> b. What is the average number of times the news reporter says "uh" during one broadcast?
>
> c. Let X = \_\_\_\_\_\_\_\_\_\_\_\_. What values does X take on?
>
> d. The probability question is P(\_\_\_\_\_\_).
>
> **Solution** a. one broadcast c. Let X = the number of times the news reporter says "uh" during one broadcast. x = 0, 1, 2, 3, ...
>
> ![[c187-098.webp|585]]
>
> An emergency room at a particular hospital gets an average of five patients per hour. A doctor wants to know the probability that the ER gets more than five patients per hour. Give the reason why this would be a Poisson
>
> ![[c187-099.webp|585]]
>
> #### Notation for the Poisson: P = Poisson Probability Distribution Function
>
> Read this as "X is a random variable with a Poisson distribution." The parameter is μ (or λ); μ (or λ) = the mean for the interval of interest. The standard deviation of the Poisson distribution with mean µ is σ=√μ
>
> ![[c187-100.webp|88]]
>
> Leah receives about six telephone calls between 8 a.m. and 10 a.m. What is the probability that Leah receives more than one call in the next 15 minutes?
>
> Let X = the number of calls Leah receives in 15 minutes. (The interval of interest is 15 minutes or hour.)
>
> x = 0, 1, 2, 3, ...
>
> If Leah receives, on the average, six telephone calls in two hours, and there are eight 15 minute intervals in two hours, then Leah receives
>
> ![[c187-101.webp|585]]
>
> The Poisson distribution is discrete, and thus > 1 includes all whole numbers through infinity. The solution is to subtract the probability less than 1 thus
>
> ![[c187-102.webp|270]]
>
> ![[c187-103.webp|304]]
>
> The y-axis in Figure 4.6 contains the probability of x where X = the number of calls in 15 minutes.
>
> ![[c187-104.webp|585]]
>
> A customer service center receives about ten emails every half-hour. What is the probability that the customer service center receives more than four emails in the next six minutes?
>
> ![[c187-105.webp|88]]
>
> According to Baydin, an email management company, an email user gets, on average, 147 emails per day. Let X = the number of emails an email user receives per day. The discrete random variable X takes on the values x = 0, 1, 2 …. The random variable X has a Poisson distribution: X ~ P(147). The mean is 147 emails.
>
> **Problem** a. What is the probability that an email user receives exactly 160 emails per day? b. What is the probability that an email user receives at most 160 emails per day?
>
> c. What is the standard deviation?
>
> **Solution** a. P(x = 160) = poissonpdf(147, 160) ≈ 0.0180 b. P(x ≤ 160) = poissoncdf(147, 160) ≈ 0.8666 c. Standard Deviation =
>
> ![[c187-106.webp|585]]
>
> According to a recent poll by the Pew Internet Project, people between the ages of 14 and 17 send an average of 187 text messages each day. Let X = the number of texts that a girl aged 14 to 17 sends per day. The discrete random variable X takes on the values x = 0, 1, 2 …. The random variable X has a Poisson distribution: X ~ P(187). The mean is 187 text messages.
>
> ![[c187-107.webp|88]]
>
> Text message users receive or send an average of 41.5 text messages per day.
>
> **Problem** a. How many text messages does a text message user receive or send per hour? b. What is the probability that a text message user receives or sends two messages per hour?
>
> c. What is the probability that a text message user receives or sends more than two messages per hour?
>
> **Solution** a. Let X = the number of texts that a user sends or receives in one hour. The average number of texts received per hour is ≈ 1.7292.
>
> b. X ~ P(1.7292), so P(x = 2) = poissonpdf(1.7292, 2) ≈ 0.2653 c. P(x > 2) = 1 – P(x ≤ 2) = 1 – poissoncdf(1.7292, 2) ≈ 1 – 0.7495 = 0.2505
>
> ![[c187-108.webp|585]]
>
> ![[c187-109.webp|88]]
>
> **Problem** On a certain day in May starting at 4:30 PM, the probability of low seismic activity for the next 48 hours in Alaska was reported as about 1.02%. Use this information for the next 200 days to find the probability that there will be low seismic activity in ten of the next 200 days. Use both the binomial and Poisson distributions to calculate the probabilities. Are they close?
>
> **Solution** Let X = the number of days with low seismic activity.
>
> Using the binomial distribution:
>
> P(x = 10) = binompdf(200, .0102, 10) ≈ 0.000039
>
> Using the Poisson distribution:
>
> Calculate μ = np = 200(0.0102) ≈ 2.04 P(x = 10) = poissonpdf(2.04, 10) ≈ 0.000045
>
> We expect the approximation to be good because n is large (greater than 20) and p is small (less than 0.05). The results are close—both probabilities reported are almost 0.
>
> ![[c187-110.webp|585]]
>
> On a certain day in May starting at 4:30 PM, the probability of moderate seismic activity for the next 48 hours in the Kuril Islands off the coast of Japan was reported at about 1.43%. Use this information for the next 100 days to find the probability that there will be low seismic activity in five of the next 100 days. Use both the binomial and Poisson distributions to calculate the probabilities. Are they close?

## 4.7 Discrete Distribution (Playing Card Experiment)

> [!sec]- Read 4.7
> ![[c187-111.webp|720]]
>
> #### Stats Lab

## Discrete Distribution (Playing Card Experiment) Class Time:

> [!sec]- Read Discrete Distribution (Playing Card Ex…
> Student Learning Outcomes
>
> - The student will compare empirical data and a theoretical distribution to determine if an everyday experiment fits a discrete distribution.
>
> - The student will compare technology-generated simulation and a theoretical distribution.
>
> - The student will demonstrate an understanding of long-term probabilities.
>
> - One full deck of playing cards
>
> - One programming calculator
>
> **Procedure** The experimental procedure for empirical data is to pick one card from a deck of shuffled cards.
>
> 1. The theoretical probability of picking a diamond from a deck is \_\_\_\_\_\_\_\_\_. 2. Shuffle a deck of cards. 3. Pick one card from it. 4. Record whether it was a diamond or not a diamond. 5. Put the card back and reshuffle. 6. Do this a total of ten times. 7. Record the number of diamonds picked. 8. Let X = number of diamonds. Theoretically, X ~ B(\_\_\_\_\_,\_\_\_\_\_)
>
> Organize the Data
>
> 1. Record the number of diamonds picked for your class with playing cards in Table 4.16. Then calculate the relative frequency.
>
> ![[c187-112.webp|208]]
>
> Table 4.16
>
> ![[c187-113.webp|208]]
>
> Table 4.16
>
> 2. Calculate the following: a. = \_\_\_\_\_\_\_\_ b. s = \_\_\_\_\_\_\_\_
>
> 3. Construct a histogram of the empirical data.
>
> ![[c187-114.webp|399]]
>
> Theoretical Distribution a. Build the theoretical PDF chart based on the distribution in the Procedure section.
>
> ![[c187-115.webp|61]]
>
> Table 4.17
>
> ![[c187-116.webp|61]]
>
> Table 4.17 b. Calculate the following:
>
> a. μ = \_\_\_\_\_\_\_\_\_\_\_\_ b. σ = \_\_\_\_\_\_\_\_\_\_\_\_ c. Construct a histogram of the theoretical distribution.
>
> ![[c187-117.webp|396]]
>
> Using the Data
>
> ![[c187-118.webp|585]]
>
> Use the table from the Theoretical Distribution section to calculate the following answers. Round your answers to four decimal places.
>
> - P(x = 3) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> - P(1 < x < 4) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> - P(x ≥ 8) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> Use the data from the Organize the Data section to calculate the following answers. Round your answers to four decimal places.
>
> - RF(x = 3) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> - RF(1 < x < 4) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> - RF(x ≥ 8) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> **Discussion Questions** For questions 1 and 2, think about the shapes of the two graphs, the probabilities, the relative frequencies, the means, and the standard deviations.
>
> 1. Knowing that data vary, describe three similarities between the graphs and distributions of the theoretical, empirical, and simulation distributions. Use complete sentences. 2. Describe the three most significant differences between the graphs or distributions of the theoretical, empirical, and simulation distributions.
>
> 3. Using your answers from questions 1 and 2, does it appear that the two sets of data fit the theoretical distribution? In complete sentences, explain why or why not. 4. Suppose that the experiment had been repeated 500 times. Would you expect Table 4.16 or Table 4.17 to change, and how would it change? Why? Why wouldn’t the other table(s) change?

## 4.8 Discrete Distribution (Dice Experiment Using Three Regular Dice)

> [!sec]- Read 4.8
> ![[c187-119.webp|720]]
>
> #### Stats Lab

## Discrete Distribution (Dice Experiment Using Three Regular Dice) Class Time:

> [!sec]- Read Discrete Distribution (Dice Experiment…
> Student Learning Outcomes
>
> - The student will compare empirical data and a theoretical distribution to determine if a dice experiment game fits a discrete distribution.
>
> - The student will demonstrate an understanding of long-term probabilities.
>
> - Three regular six-sided dice
>
> Procedure
>
> Round answers to relative frequency and probability problems to four decimal places.
>
> 1. The experimental procedure is to bet on a specific number appearing on the dice. Then, roll three dice and count the number of matches. The number of matches will decide your profit. 2. What is the theoretical probability of one die matching the the specific number? 3. Choose one number to place a bet on. Roll the three dice. Count the number of matches. 4. Let X = number of matches. Theoretically, X ~ B(\_\_\_\_\_\_,\_\_\_\_\_\_) 5. Let Y = profit per game.
>
> **Organize the Data** In Table 4.18, fill in the y value that corresponds to each x value. Next, record the number of matches picked for your class. Then, calculate the relative frequency.
>
> 1. Complete the table.
>
> ![[c187-120.webp|223]]
>
> Table 4.18
>
> 2. Calculate the following: a. = \_\_\_\_\_\_\_ b. sx = \_\_\_\_\_\_\_\_ c. = \_\_\_\_\_\_\_ d. sy = \_\_\_\_\_\_\_
>
> 3. Explain what represents. 4. Explain what represents. 5. Based upon the experiment: a. What was the average profit per game? b. Did this represent an average win or loss per game?
>
> c. How do you know? Answer in complete sentences.
>
> 6. Construct a histogram of the empirical data.
>
> ![[c187-121.webp|399]]
>
> **Theoretical Distribution** Build the theoretical PDF chart for x and y based on the distribution from the Procedure section.
>
> ![[c187-122.webp|106]]
>
> 1. x y P(x) = P(y)
>
> Table 4.19
>
> 2. Calculate the following: a. μx = \_\_\_\_\_\_\_ b. σx = \_\_\_\_\_\_\_ c. μx = \_\_\_\_\_\_\_
>
> 3. Explain what μx represents. 4. Explain what μy represents. 5. Based upon theory: a. What was the expected profit per game? b. Did the expected profit represent an average win or loss per game?
>
> c. How do you know? Answer in complete sentences.
>
> 6. Construct a histogram of the theoretical distribution.
>
> ![[c187-123.webp|399]]
>
> Use the Data
>
> ![[c187-124.webp|585]]
>
> Use the data from the Theoretical Distribution section to calculate the following answers. Round your answers to four decimal places.
>
> 1. P(x = 3) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ 2. P(0 < x < 3) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ 3. P(x ≥ 2) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> Use the data from the Organize the Data section to calculate the following answers. Round your answers to four decimal places.
>
> 1. RF(x = 3) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ 2. RF(0 < x < 3) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ 3. RF(x ≥ 2) = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_
>
> **Discussion Question** For questions 1 and 2, consider the graphs, the probabilities, the relative frequencies, the means, and the standard deviations.
>
> 1. Knowing that data vary, describe three similarities between the graphs and distributions of the theoretical and empirical distributions. Use complete sentences. 2. Describe the three most significant differences between the graphs or distributions of the theoretical and empirical distributions. 3. Thinking about your answers to questions 1 and 2, does it appear that the data fit the theoretical distribution? In complete sentences, explain why or why not. 4. Suppose that the experiment had been repeated 500 times. Would you expect Table 4.18 or Table 4.19 to change, and how would it change? Why? Why wouldn’t the other table change?
>
> ![[c187-125.webp|46]]

## Key Terms

> [!sec]- Read Key Terms
> **Bernoulli Trials** an experiment with the following characteristics:
>
> 1. There are only two possible outcomes called “success” and “failure” for each trial. 2. The probability p of a success is the same for any trial (so the probability q = 1 − p of a failure is the same for any trial).
>
> **Binomial Experiment** a statistical experiment that satisfies the following three conditions:
>
> 1. There are a fixed number of trials, n. 2. There are only two possible outcomes, called "success" and, "failure," for each trial. The letter p denotes the probability of a success on one trial, and q denotes the probability of a failure on one trial. 3. The n trials are independent and are repeated using identical conditions.
>
> **Binomial Probability Distribution** a discrete random variable (RV) that arises from Bernoulli trials; there are a fixed number, n, of independent trials. “Independent” means that the result of any trial (for example, trial one) does not affect the results of the following trials, and all trials are conducted under the same conditions. Under these circumstances the binomial RV X is defined as the number of successes in n trials. The notation is: X ~ B(n, p). The mean is μ = np and the standard deviation is σ = . The probability of exactly x successes in n trials is
>
> P(X = x) = pxqn − x.
>
> **Expected Value** expected arithmetic average when an experiment is repeated many times; also called the mean.
>
> Notations: μ. For a discrete random variable (RV) with probability distribution function P(x),the definition can also be written in the form μ = xP(x).
>
> **Geometric Distribution** a discrete random variable (RV) that arises from the Bernoulli trials; the trials are repeated until the first success. The geometric variable X is defined as the number of trials until the first success. Notation: X ~
>
> ![[c187-126.webp|61]]
>
> G(p). The mean is μ = and the standard deviation is σ = . The probability of exactly x failures before the first success is given by the formula: P(X = x) = p(1 – p)x – 1. Geometric Experiment a statistical experiment with the following properties:
>
> 1. There are one or more Bernoulli trials with all failures except the last one, which is a success. 2. In theory, the number of trials could go on forever. There must be at least one trial. 3. The probability, p, of a success and the probability, q, of a failure do not change from trial to trial.
>
> **Hypergeometric Experiment** a statistical experiment with the following properties:
>
> 1. You take samples from two groups. 2. You are concerned with a group of interest, called the first group. 3. You sample without replacement from the combined groups. 4. Each pick is not independent, since sampling is without replacement. 5. You are not dealing with Bernoulli Trials.
>
> **Hypergeometric Probability** a discrete random variable (RV) that is characterized by:
>
> 1. A fixed number of trials. 2. The probability of success is not the same from trial to trial.
>
> We sample from two groups of items when we are interested in only one group. X is defined as the number of successes out of the total number of items chosen. Notation: X ~ H(r, b, n), where r = the number of items in the group of interest, b = the number of items in the group not of interest, and n = the number of items chosen. Mean a number that measures the central tendency; a common name for mean is ‘average.’ The term ‘mean’ is a shortened form of ‘arithmetic mean.’ By definition, the mean for a sample (detonated by ) is and the mean for a population (denoted by μ) is μ =
>
> ![[c187-127.webp|172]]
>
> **Mean of a Probability Distribution** the long-term average of many trials of a statistical experiment Poisson Probability Distribution a discrete random variable (RV) that counts the number of times a certain event will occur in a specific interval; characteristics of the variable:
>
> - The probability that the event occurs in a given interval is the same for all intervals.
>
> - The events occur with a known mean and independently of the time since the last event.
>
> The distribution is defined by the mean μ of the event in the interval. Notation: X ~ P(μ). The mean is μ = np. The standard deviation is . The probability of having exactly x successes in r trials is P(X = x ) = . The
>
> ![[c187-128.webp|46]]
>
> Poisson distribution is often used to approximate the binomial distribution, when n is “large” and p is “small” (a general rule is that n should be greater than or equal to 20 and p should be less than or equal to 0.05). Probability Distribution Function (PDF) a mathematical description of a discrete random variable (RV), given either in the form of an equation (formula) or in the form of a table listing all the possible outcomes of an experiment and the probability associated with each outcome. Random Variable (RV) a characteristic of interest in a population being studied; common notation for variables are upper case Latin letters X, Y, Z,...; common notation for a specific value from the domain (set of all possible values of a variable) are lower case Latin letters x, y, and z. For example, if X is the number of children in a family, then x represents a specific integer 0, 1, 2, 3,.... Variables in statistics differ from variables in intermediate algebra in the two following ways.
>
> - The domain of the random variable (RV) is not necessarily a numerical set; the domain may be expressed in words; for example, if X = hair color then the domain is {black, blond, gray, green, orange}.
>
> - We can tell what specific value x the random variable X takes only after performing the experiment.
>
> **Standard Deviation of a Probability Distribution** a number that measures how far the outcomes of a statistical experiment are from the mean of the distribution
>
> ![[c187-129.webp|136]]
>
> **The Law of Large Numbers** As the number of trials in a probability experiment increases, the difference between the theoretical probability of an event and the relative frequency probability approaches zero. Chapter Review
>
> #### 4.1 Probability Distribution Function (PDF) for a Discrete Random Variable
>
> The characteristics of a probability distribution function (PDF) for a discrete random variable are as follows:
>
> 1. Each probability is between zero and one, inclusive (inclusive means to include zero and one). 2. The sum of the probabilities is one.
>
> #### 4.2 Mean or Expected Value and Standard Deviation
>
> The expected value, or mean, of a discrete random variable predicts the long-term results of a statistical experiment that has been repeated many times. The standard deviation of a probability distribution is used to measure the variability of possible outcomes.
>
> #### 4.3 Binomial Distribution
>
> A statistical experiment can be classified as a binomial experiment if the following conditions are met:
>
> 1. There are a fixed number of trials, n. 2. There are only two possible outcomes, called "success" and, "failure" for each trial. The letter p denotes the probability of a success on one trial and q denotes the probability of a failure on one trial. 3. The n trials are independent and are repeated using identical conditions.
>
> The outcomes of a binomial experiment fit a binomial probability distribution. The random variable X = the number of successes obtained in the n independent trials. The mean of X can be calculated using the formula μ = np, and the standard deviation is given by the formula σ = .
>
> #### 4.4 Geometric Distribution
>
> There are three characteristics of a geometric experiment:
>
> 1. There are one or more Bernoulli trials with all failures except the last one, which is a success. 2. In theory, the number of trials could go on forever. There must be at least one trial. 3. The probability, p, of a success and the probability, q, of a failure are the same for each trial.
>
> In a geometric experiment, define the discrete random variable X as the number of independent trials until the first success. We say that X has a geometric distribution and write X ~ G(p) where p is the probability of success in a single trial.
>
> ![[c187-130.webp|61]]
>
> The mean of the geometric distribution X ~ G(p) is μ = and the standard deviation is = .
>
> ![[c187-131.webp|46]]
>
> #### 4.5 Hypergeometric Distribution
>
> A hypergeometric experiment is a statistical experiment with the following properties:
>
> 1. You take samples from two groups. 2. You are concerned with a group of interest, called the first group. 3. You sample without replacement from the combined groups. 4. Each pick is not independent, since sampling is without replacement. 5. You are not dealing with Bernoulli Trials.
>
> The outcomes of a hypergeometric experiment fit a hypergeometric probability distribution. The random variable X = the number of items from the group of interest. The distribution of X is denoted X ~ H(r, b, n), where r = the size of the group of interest (first group), b = the size of the second group, and n = the size of the chosen sample. It follows that n ≤ r + b. The mean of X is μ = and the standard deviation is σ =
>
> ![[c187-132.webp|101]]
>
> #### 4.6 Poisson Distribution
>
> A Poisson probability distribution of a discrete random variable gives the probability of a number of events occurring in a fixed interval of time or space, if these events happen at a known average rate and independently of the time since the last event. The Poisson distribution may be used to approximate the binomial, if the probability of success is "small" (less than or equal to 0.05) and the number of trials is "large" (greater than or equal to 20). Formula Review p = the probability of a success for any trial q = the probability of a failure for any trial p + q = 1 q = 1 – p
>
> #### 4.2 Mean or Expected Value and Standard Deviation
>
> The mean is μ = .
>
> ![[c187-133.webp|151]]
>
> Mean or Expected Value:
>
> ![[c187-134.webp|61]]
>
> The standard deviation is σ = = .
>
> Standard Deviation:
>
> #### 4.5 Hypergeometric Distribution
>
> X ~ H(r, b, n) means that the discrete random variable X has a hypergeometric probability distribution with r = the size of the group of interest (first group), b = the size of the second group, and n = the size of the chosen sample.
>
> #### 4.3 Binomial Distribution
>
> X ~ B(n, p) means that the discrete random variable X has a binomial probability distribution with n trials and probability of success p.
>
> X = the number of items from the group of interest that are in the chosen sample, and X may take on the values x = 0, 1, ..., up to the size of the group of interest. (The minimum value for X may be larger than zero in some instances.)
>
> X = the number of successes in n independent trials n = the number of independent trials
>
> X takes on the values x = 0, 1, 2, 3, ..., n p = the probability of a success for any trial q = the probability of a failure for any trial
>
> The mean of X is given by the formula μ = and the standard deviation is = .
>
> ![[c187-135.webp|113]]
>
> #### 4.6 Poisson Distribution
>
> The mean of X is μ = np. The standard deviation of X is σ =
>
> X ~ P(μ) means that X has a Poisson probability distribution where X = the number of occurrences in the interval of interest.
>
> #### 4.4 Geometric Distribution
>
> X ~ G(p) means that the discrete random variable X has a geometric probability distribution with probability of success in a single trial p.
>
> X takes on the values x = 0, 1, 2, 3, ...
>
> The mean μ is typically given.
>
> The variance is σ2 = μ, and the standard deviation is
>
> X = the number of independent trials until the first success
>
> X takes on the values x = 1, 2, 3, ...
>
> The probability of having exactly successes in trials is μ = np where n represents the number of independent trials and p represents the probability of success in a single trial. Practice
>
> ![[c187-136.webp|46]]
>
> When P(μ) is used to approximate a binomial distribution,
>
> #### 4.1 Probability Distribution Function (PDF) for a Discrete Random Variable
>
> Use the following information to answer the next five exercises: A company wants to evaluate its attrition rate, in other words, how long new hires stay with the company. Over the years, they have established the following probability distribution.
>
> Let X = the number of years a new hire will stay with the company.
>
> Let P(x) = the probability that a new hire will stay with the company x years.
>
> **1** . Complete Table 4.20 using the data provided.
>
> ![[c187-137.webp|58]]
>
> Table 4.20
>
> **2** . P(x = 4) = \_\_\_\_\_\_\_
>
> **3** . P(x ≥ 5) = \_\_\_\_\_\_\_
>
> **4** . On average, how long would you expect a new hire to stay with the company?
>
> **5** . What does the column “P(x)” sum to?
>
> Use the following information to answer the next six exercises: A baker is deciding how many batches of muffins to make to sell in his bakery. He wants to make enough to sell every one and no fewer. Through observation, the baker has established a probability distribution.
>
> ![[c187-138.webp|58]]
>
> Table 4.21
>
> ![[c187-139.webp|46]]
>
> **6** . Define the random variable X.
>
> **7** . What is the probability the baker will sell more than one batch? P(x > 1) = \_\_\_\_\_\_\_
>
> **8** . What is the probability the baker will sell exactly one batch? P(x = 1) = \_\_\_\_\_\_\_
>
> **9** . On average, how many batches should the baker make?
>
> Use the following information to answer the next four exercises: Ellen has music practice three days a week. She practices for all of the three days 85% of the time, two days 8% of the time, one day 4% of the time, and no days 3% of the time. One week is selected at random.
>
> **10** . Define the random variable X.
>
> **11** . Construct a probability distribution table for the data.
>
> **12** . We know that for a probability distribution function to be discrete, it must have two characteristics. One is that the sum of the probabilities is one. What is the other characteristic?
>
> Use the following information to answer the next five exercises: Javier volunteers in community events each month. He does not do more than five events in a month. He attends exactly five events 35% of the time, four events 25% of the time, three events 20% of the time, two events 10% of the time, one event 5% of the time, and no events 5% of the time.
>
> **13** . Define the random variable X.
>
> **14** . What values does x take on?
>
> **15** . Construct a PDF table.
>
> **16** . Find the probability that Javier volunteers for less than three events each month. P(x < 3) = \_\_\_\_\_\_\_
>
> **17** . Find the probability that Javier volunteers for at least one event each month. P(x > 0) = \_\_\_\_\_\_\_
>
> #### 4.2 Mean or Expected Value and Standard Deviation
>
> **18** . Complete the expected value table.
>
> ![[c187-140.webp|101]]
>
> Table 4.22
>
> **19** . Find the expected value from the expected value table.
>
> ![[c187-141.webp|124]]
>
> Table 4.23
>
> ![[c187-142.webp|46]]
>
> ![[c187-143.webp|124]]
>
> Table 4.23
>
> **20** . Find the standard deviation.
>
> ![[c187-144.webp|236]]
>
> Table 4.24
>
> **21** . Identify the mistake in the probability distribution table.
>
> ![[c187-145.webp|104]]
>
> Table 4.25
>
> **22** . Identify the mistake in the probability distribution table.
>
> ![[c187-146.webp|104]]
>
> Table 4.26
>
> ![[c187-147.webp|46]]
>
> ![[c187-148.webp|104]]
>
> Table 4.26
>
> Use the following information to answer the next five exercises: A physics professor wants to know what percent of physics majors will spend the next several years doing post-graduate research. They have the following probability distribution.
>
> ![[c187-149.webp|104]]
>
> Table 4.27
>
> **23** . Define the random variable X.
>
> **24** . Define P(x), or the probability of x.
>
> **25** . Find the probability that a physics major will do post-graduate research for four years. P(x = 4) = \_\_\_\_\_\_\_
>
> **26** . FInd the probability that a physics major will do post-graduate research for at most three years. P(x ≤ 3) = \_\_\_\_\_\_\_
>
> **27** . On average, how many years would you expect a physics major to spend doing post-graduate research?
>
> Use the following information to answer the next seven exercises: A ballet instructor is interested in knowing what percent of each year's class will continue on to the next, so that she can plan what classes to offer. Over the years, she has established the following probability distribution.
>
> - Let X = the number of years a student will study ballet with the teacher.
>
> - Let P(x) = the probability that a student will study ballet x years.
>
> **28** . Complete Table 4.28 using the data provided.
>
> ![[c187-150.webp|104]]
>
> Table 4.28
>
> ![[c187-151.webp|46]]
>
> ![[c187-152.webp|104]]
>
> Table 4.28
>
> **29** . In words, define the random variable X.
>
> **30** . P(x = 4) = \_\_\_\_\_\_\_
>
> **31** . P(x < 4) = \_\_\_\_\_\_\_
>
> **32** . On average, how many years would you expect a child to study ballet with this teacher?
>
> **33** . What does the column "P(x)" sum to and why?
>
> **34** . What does the column "x\*P(x)" sum to and why?
>
> **35** . You are playing a game by drawing a card from a standard deck and replacing it. If the card is a face card, you win \$30. If it is not a face card, you pay \$2. There are 12 face cards in a deck of 52 cards. What is the expected value of playing the game?
>
> **36** . You are playing a game by drawing a card from a standard deck and replacing it. If the card is a face card, you win \$30. If it is not a face card, you pay \$2. There are 12 face cards in a deck of 52 cards. Should you play the game?
>
> #### 4.3 Binomial Distribution
>
> Use the following information to answer the next eight exercises: The Higher Education Research Institute at UCLA collected data from 203,967 incoming first-time, full-time first-year students from 270 four-year colleges and universities in the U.S. 71.3% of those students replied that, yes, they believe that same-sex couples should have the right to legal marital status. Suppose that you randomly pick eight first-time, full-time first-year students from the survey. You are interested in the number that believes that same sex-couples should have the right to legal marital status.
>
> **37** . In words, define the random variable X.
>
> **38** . X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> **39** . What values does the random variable X take on?
>
> **40** . Construct the probability distribution function (PDF).
>
> ![[c187-153.webp|54]]
>
> Table 4.29
>
> ![[c187-154.webp|46]]
>
> **41** . On average (μ), how many would you expect to answer yes?
>
> **42** . What is the standard deviation (σ)?
>
> **43** . What is the probability that at most five of the first-year students reply “yes”?
>
> **44** . What is the probability that at least two of the first-year students reply “yes”?
>
> #### 4.4 Geometric Distribution
>
> Use the following information to answer the next six exercises: The Higher Education Research Institute at UCLA collected data from 203,967 incoming first-time, full-time first-year students from 270 four-year colleges and universities in the U.S. 71.3% of those students replied that, yes, they believe that same-sex couples should have the right to legal marital status. Suppose that you randomly select first-year students from the study until you find one who replies “yes.” You are interested in the number of first-year students you must ask.
>
> **45** . In words, define the random variable X.
>
> **46** . X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> **47** . What values does the random variable X take on?
>
> **48** . Construct the probability distribution function (PDF). Stop at x = 6.
>
> ![[c187-155.webp|56]]
>
> Table 4.30
>
> **49** . On average (μ), how many first-year students would you expect to have to ask until you found one who replies "yes?"
>
> **50** . What is the probability that you will need to ask fewer than three first-year students?
>
> #### 4.5 Hypergeometric Distribution
>
> Use the following information to answer the next five exercises: Suppose that a group of statistics students is divided into two groups: business majors and non-business majors. There are 16 business majors in the group and seven nonbusiness majors in the group. A random sample of nine students is taken. We are interested in the number of business majors in the sample.
>
> **51** . In words, define the random variable X.
>
> **52** . X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> **53** . What values does X take on?
>
> **54** . Find the standard deviation.
>
> **55** . On average (μ), how many would you expect to be business majors?
>
> ![[c187-156.webp|46]]
>
> #### 4.6 Poisson Distribution
>
> Use the following information to answer the next six exercises: On average, a clothing store gets 120 customers per day.
>
> **56** . Assume the event occurs independently in any given day. Define the random variable X.
>
> **57** . What values does X take on?
>
> **58** . What is the probability of getting 150 customers in one day?
>
> **59** . What is the probability of getting 35 customers in the first four hours? Assume the store is open 12 hours each day.
>
> **60** . What is the probability that the store will have more than 12 customers in the first hour?
>
> **61** . What is the probability that the store will have fewer than 12 customers in the first two hours?
>
> **62** . Which type of distribution can the Poisson model be used to approximate? When would you do this?
>
> Use the following information to answer the next six exercises: On average, eight teens in the U.S. die from motor vehicle injuries per day. As a result, states across the country are debating raising the driving age.
>
> **63** . Assume the event occurs independently in any given day. In words, define the random variable X.
>
> **64** . X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_)
>
> **65** . What values does X take on?
>
> **66** . For the given values of the random variable X, fill in the corresponding probabilities.
>
> **67** . Is it likely that there will be no teens killed from motor vehicle injuries on any given day in the U.S? Justify your answer numerically.
>
> **68** . Is it likely that there will be more than 20 teens killed from motor vehicle injuries on any given day in the U.S.? Justify your answer numerically. Homework
>
> #### 4.1 Probability Distribution Function (PDF) for a Discrete Random Variable
>
> **69** . Suppose that the PDF for the number of years it takes to earn a Bachelor of Science (B.S.) degree is given in Table 4.31.
>
> ![[c187-157.webp|58]]
>
> Table 4.31 a. In words, define the random variable X. b. What does it mean that the values zero, one, and two are not included for x in the PDF?
>
> #### 4.2 Mean or Expected Value and Standard Deviation
>
> **70** . A theater group holds a fund-raiser. It sells 100 raffle tickets for \$5 apiece. Suppose you purchase four tickets. The prize is two passes to a Broadway show, worth a total of \$150.
>
> a. What are you interested in here?
>
> ![[c187-158.webp|46]]
>
> b. In words, define the random variable X.
>
> c. List the values that X may take on. d. Construct a PDF. e. If this fund-raiser is repeated often and you always purchase four tickets, what would be your expected average winnings per raffle?
>
> **71** . A game involves selecting a card from a regular 52-card deck and tossing a coin. The coin is a fair coin and is equally likely to land on heads or tails.
>
> - If the card is a face card, and the coin lands on Heads, you win \$6
>
> - If the card is a face card, and the coin lands on Tails, you win \$2
>
> - If the card is not a face card, you lose \$2, no matter what the coin shows.
>
> a. Find the expected value for this game (expected net gain or loss). b. Explain what your calculations indicate about your long-term average profits and losses on this game.
>
> c. Should you play this game to win money?
>
> **72** . You buy a lottery ticket to a lottery that costs \$10 per ticket. There are only 100 tickets available to be sold in this lottery. In this lottery there are one \$500 prize, two \$100 prizes, and four \$25 prizes. Find your expected gain or loss.
>
> **73** . Complete the PDF and answer the questions.
>
> ![[c187-159.webp|95]]
>
> Table 4.32 a. Find the probability that x = 2. b. Find the expected value.
>
> **74** . Suppose that you are offered the following “deal.” You roll a die. If you roll a six, you win \$10. If you roll a four or five, you win \$5. If you roll a one, two, or three, you pay \$6.
>
> a. What are you ultimately interested in here (the value of the roll or the money you win)? b. In words, define the Random Variable X.
>
> c. List the values that X may take on. d. Construct a PDF. e. Over the long run of playing this game, what are your expected average winnings per game?
>
> f. Based on numerical values, should you take the deal? Explain your decision in complete sentences.
>
> **75** . A venture capitalist, willing to invest \$1,000,000, has three investments to choose from. The first investment, a software company, has a 10% chance of returning \$5,000,000 profit, a 30% chance of returning \$1,000,000 profit, and a 60% chance of losing the million dollars. The second company, a hardware company, has a 20% chance of returning \$3,000,000 profit, a 40% chance of returning \$1,000,000 profit, and a 40% chance of losing the million dollars. The third company, a biotech firm, has a 10% chance of returning \$6,000,000 profit, a 70% of no profit or loss, and a 20% chance of losing the million dollars.
>
> a. Construct a PDF for each investment. b. Find the expected value for each investment.
>
> c. Which is the safest investment? Why do you think so? d. Which is the riskiest investment? Why do you think so? e. Which investment has the highest expected return, on average?
>
> ![[c187-160.webp|46]]
>
> **76** . Suppose that 20,000 married adults in the United States were randomly surveyed as to the number of children they have. The results are compiled and are used as theoretical probabilities. Let X = the number of children married people have.
>
> ![[c187-161.webp|146]]
>
> Table 4.33 a. Find the probability that a married adult has three children. b. In words, what does the expected value in this example represent?
>
> c. Find the expected value. d. Is it more likely that a married adult will have two to three children or four to six children? How do you know?
>
> **77** . Suppose that the PDF for the number of years it takes to earn a Bachelor of Science (B.S.) degree is given as in Table 4.34.
>
> ![[c187-162.webp|58]]
>
> Table 4.34
>
> On average, how many years do you expect it to take for an individual to earn a B.S.?
>
> **78** . People visiting video game rental stores often rent more than one game at a time. The probability distribution for game rentals per customer at Game Stop is given in the following table. There is a five-game limit per customer at this store, so nobody ever rents more than five video games.
>
> ![[c187-163.webp|46]]
>
> ![[c187-164.webp|58]]
>
> Table 4.35 a. Describe the random variable X in words. b. Find the probability that a customer rents three video games.
>
> c. Find the probability that a customer rents at least four video games. d. Find the probability that a customer rents at most two video games.
>
> Another shop, Games Galore, also rents video games. The probability distribution for video game rentals per customer at this shop is given as follows. Games Galore also has a five-game limit per customer.
>
> ![[c187-165.webp|58]]
>
> Table 4.36 e. At which store is the expected number of video games rented per customer higher?
>
> f. If Game Stop estimates that they will have 300 customers next week, how many video games do they expect to rent next week? Answer in sentence form. g. If Game Stop expects 300 customers next week, and Games Galore projects that they will have 420 customers, for which store is the expected number of video game rentals for next week higher? Explain. h. Which of the two stores experiences more variation in the number of video game per customer? How do you know that?
>
> **79** . A “friend” offers you the following “deal.” For a \$10 fee, you may pick an envelope from a box containing 100 seemingly identical envelopes. However, each envelope contains a coupon for a free gift.
>
> - Ten of the coupons are for a free gift worth \$6.
>
> - Eighty of the coupons are for a free gift worth \$8.
>
> - Six of the coupons are for a free gift worth \$12.
>
> - Four of the coupons are for a free gift worth \$40.
>
> Based upon the financial gain or loss over the long run, should you play the game?
>
> a. Yes, I expect to come out ahead in money.
>
> ![[c187-166.webp|46]]
>
> b. No, I expect to come out behind in money.
>
> c. It doesn’t matter. I expect to break even.
>
> **80** . Florida State University has 14 statistics classes scheduled for its summer term. One class has space available for 30 students, eight classes have space for 60 students, one class has space for 70 students, and four classes have space for 100 students.
>
> a. What is the average class size assuming each class is filled to capacity? b. Space is available for 980 students. Suppose that each class is filled to capacity and select a statistics student at random. Let the random variable X equal the size of the student’s class. Define the PDF for X. c. Find the mean of X. d. Find the standard deviation of X.
>
> **81** . In a lottery, there are 250 prizes of \$5, 50 prizes of \$25, and ten prizes of \$100. Assuming that 10,000 tickets are to be issued and sold, what is a fair price to charge to break even?
>
> #### 4.3 Binomial Distribution
>
> **82** . According to a recent article the average number of babies born with significant hearing loss (deafness) is approximately two per 1,000 babies in a healthy baby nursery. The number climbs to an average of 30 per 1,000 babies in an intensive care nursery. Suppose that 1,000 babies from healthy baby nurseries were randomly surveyed. Find the probability that exactly two babies were born deaf.
>
> Use the following information to answer the next four exercises. Recently, a nurse commented that when a patient calls the medical advice line claiming to have the flu, the chance that they truly have the flu (and not just a nasty cold) is only about 4%. Of the next 25 patients calling in claiming to have the flu, we are interested in how many actually have the flu.
>
> **83** . Define the random variable and list its possible values.
>
> **84** . State the distribution of X.
>
> **85** . Find the probability that at least four of the 25 patients actually have the flu.
>
> **86** . On average, for every 25 patients calling in, how many do you expect to have the flu?
>
> **87** . People visiting a hot dog stand often purchase more than one hot dog. The probability distribution for purchases of number of hot dogs per customer at a hot dog stand is given Table 4.37.
>
> ![[c187-167.webp|58]]
>
> Table 4.37 a. Describe the random variable X in words. b. Find the probability that a customer purchases three hot dogs.
>
> c. Find the probability that a customer purchases at least four hot dogs. d. Find the probability that a customer purchases at most two hot dogs.
>
> **88** . A school newspaper reporter decides to randomly survey 12 students to see if they will attend Tet (Vietnamese New Year) festivities this year. Based on past years, she knows that 18% of students attend Tet festivities. We are interested in the number of students who will attend the festivities.
>
> ![[c187-168.webp|46]]
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many of the 12 students do we expect to attend the festivities? e. Find the probability that at most four students will attend.
>
> f. Find the probability that more than two students will attend.
>
> Use the following information to answer the next three exercises: The probability that the San Jose Sharks will win any given game is 0.3694 based on a 13-year win history of 382 wins out of 1,034 games played (as of a certain date). An upcoming monthly schedule contains 12 games.
>
> **89** . The expected number of wins for that upcoming month is: a. 1.67 b. 12
>
> Let X = the number of games won in that upcoming month.
>
> **90** . What is the probability that the San Jose Sharks win six games in that upcoming month? a. 0.1476 b. 0.2336 c. 0.7664 d. 0.8903
>
> **91** . What is the probability that the San Jose Sharks win at least five games in that upcoming month a. 0.3694 b. 0.5266 c. 0.4734 d. 0.2305
>
> **92** . A student takes a ten-question true-false quiz, but did not study and randomly guesses each answer. Find the probability that the student passes the quiz with a grade of at least 70% of the questions correct.
>
> **93** . A student takes a 32-question multiple-choice exam, but did not study and randomly guesses each answer. Each question has three possible choices for the answer. Find the probability that the student guesses more than 75% of the questions correctly.
>
> **94** . Six different colored dice are rolled. Of interest is the number of dice that show a one. a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. On average, how many dice would you expect to show a one? e. Find the probability that all six dice show a one.
>
> f. Is it more likely that three or that four dice will show a one? Use numbers to justify your answer numerically.
>
> **95** . More than 96 percent of the very largest colleges and universities (more than 15,000 total enrollments) have some online offerings. Suppose you randomly pick 13 such institutions. We are interested in the number that offer distance learning courses.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. On average, how many schools would you expect to offer such courses? e. Find the probability that at most ten offer such courses.
>
> f. Is it more likely that 12 or that 13 will offer such courses? Use numbers to justify your answer numerically and answer in a complete sentence.
>
> **96** . Suppose that about 85% of graduating students attend their graduation. A group of 22 graduating students is randomly chosen.
>
> ![[c187-169.webp|46]]
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many are expected to attend their graduation? e. Find the probability that 17 or 18 attend.
>
> f. Based on numerical values, would you be surprised if all 22 attended graduation? Justify your answer numerically.
>
> **97** . At The Fencing Center, 60% of the fencers use the foil as their main weapon. We randomly survey 25 fencers at The Fencing Center. We are interested in the number of fencers who do not use the foil as their main weapon.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many are expected to not to use the foil as their main weapon? e. Find the probability that six do not use the foil as their main weapon.
>
> f. Based on numerical values, would you be surprised if all 25 did not use foil as their main weapon? Justify your answer numerically.
>
> **98** . Approximately 8% of students at a local high school participate in after-school sports all four years of high school. A group of 60 seniors is randomly chosen. Of interest is the number who participated in after-school sports all four years of high school.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many seniors are expected to have participated in after-school sports all four years of high school? e. Based on numerical values, would you be surprised if none of the seniors participated in after-school sports all four years of high school? Justify your answer numerically. f. Based upon numerical values, is it more likely that four or that five of the seniors participated in after-school sports all four years of high school? Justify your answer numerically.
>
> **99** . The chance of an IRS audit for a tax return with over \$25,000 in income is about 2% per year. We are interested in the expected number of audits a person with that income has in a 20-year period. Assume each year is independent.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many audits are expected in a 20-year period? e. Find the probability that a person is not audited at all.
>
> f. Find the probability that a person is audited more than twice.
>
> **100** . It has been estimated that only about 30% of California residents have adequate earthquake supplies. Suppose you randomly survey 11 California residents. We are interested in the number who have adequate earthquake supplies.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. What is the probability that at least eight have adequate earthquake supplies? e. Is it more likely that none or that all of the residents surveyed will have adequate earthquake supplies? Why?
>
> f. How many residents do you expect will have adequate earthquake supplies?
>
> **101** . There are two similar games played for Chinese New Year and Vietnamese New Year. In the Chinese version, fair dice with numbers 1, 2, 3, 4, 5, and 6 are used, along with a board with those numbers. In the Vietnamese version, fair dice with pictures of a gourd, fish, rooster, crab, crayfish, and deer are used. The board has those six objects on it, also. We will play with bets being \$1. The player places a bet on a number or object. The “house” rolls three dice. If none of the dice show the number or object that was bet, the house keeps the \$1 bet. If one of the dice shows the number or object bet (and the other two do not show it), the player gets back their \$1 bet, plus \$1 profit. If two of the dice show the number or object bet (and the third die does not show it), the player gets back their \$1 bet, plus \$2 profit. If all three dice show the number or object bet, the player gets back their \$1 bet, plus \$3 profit. Let X = number of matches and Y = profit per game.
>
> ![[c187-170.webp|46]]
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. List the values that Y may take on. Then, construct one PDF table that includes both X and Y and their probabilities. e. Calculate the average expected matches over the long run of playing this game for the player.
>
> f. Calculate the average expected earnings over the long run of playing this game for the player. g. Determine who has the advantage, the player or the house.
>
> **102** . Only 9% of the population of Niger has access to the internet. Suppose we randomly sample 150 people in Niger. Let X = the number of people who have access to the internet.
>
> a. What is the probability distribution for X? b. Using the formulas, calculate the mean and standard deviation of X.
>
> c. Use your calculator to find the probability that 15 people in the sample have access to the internet. d. Find the probability that at most ten people in the sample have access to the internet. e. Find the probability that more than 25 people in the sample have access to the internet.
>
> **103** . The literacy rate for a nation measures the proportion of people age 15 and over that can read and write. The literacy rate in a certain country is 28.1%. Suppose you choose 15 people in that country at random. Let X = the number of people who are literate.
>
> a. Sketch a graph of the probability distribution of X. b. Using the formulas, calculate the (i) mean and (ii) standard deviation of X.
>
> c. Find the probability that more than five people in the sample are literate. Is it is more likely that three people or four people are literate.
>
> #### 4.4 Geometric Distribution
>
> **104** . A consumer looking to buy a used red Miata car will call dealerships until she finds a dealership that carries the car. She estimates the probability that any independent dealership will have the car will be 28%. We are interested in the number of dealerships she must call.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. On average, how many dealerships would we expect her to have to call until she finds one that has the car? e. Find the probability that she must call at most four dealerships.
>
> f. Find the probability that she must call three or four dealerships.
>
> **105** . Suppose that the probability that an adult in America will watch the Super Bowl is 40%. Each person is considered independent. We are interested in the number of adults in America we must survey until we find one who will watch the Super Bowl.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many adults in America do you expect to survey until you find one who will watch the Super Bowl? e. Find the probability that you must ask seven people.
>
> f. Find the probability that you must ask three or four people.
>
> **106** . It has been estimated that only about 30% of California residents have adequate earthquake supplies. Suppose we are interested in the number of California residents we must survey until we find a resident who does not have adequate earthquake supplies.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. What is the probability that we must survey just one or two residents until we find a California resident who does not have adequate earthquake supplies? e. What is the probability that we must survey at least three California residents until we find a California resident who does not have adequate earthquake supplies?
>
> ![[c187-171.webp|46]]
>
> f. How many California residents do you expect to need to survey until you find a California resident who does
>
> **not** have adequate earthquake supplies? g. How many California residents do you expect to need to survey until you find a California resident who does have adequate earthquake supplies?
>
> **107** . In one of its Spring catalogs, L.L. Bean® advertised footwear on 29 of its 192 catalog pages. Suppose we randomly survey 20 pages. We are interested in the number of pages that advertise footwear. Each page may be picked more than once.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many pages do you expect to advertise footwear on them? e. Is it probable that all twenty will advertise footwear on them? Why or why not?
>
> f. What is the probability that fewer than ten will advertise footwear on them? g. Reminder: A page may be picked more than once. We are interested in the number of pages that we must randomly survey until we find one that has footwear advertised on it. Define the random variable X and give its distribution. h. What is the probability that you only need to survey at most three pages in order to find one that advertises footwear on it? i. How many pages do you expect to need to survey in order to find one that advertises footwear?
>
> **108** . Suppose that you are performing the probability experiment of rolling one fair six-sided die. Let F be the event of rolling a four or a five. You are interested in how many times you need to roll the die in order to obtain the first four or five as the outcome.
>
> - p = probability of success (event F occurs)
>
> - q = probability of failure (event F does not occur)
>
> a. Write the description of the random variable X. b. What are the values that X can take on?
>
> c. Find the values of p and q. d. Find the probability that the first occurrence of event F (rolling a four or five) is on the second trial.
>
> **109** . Emery has music practice three days a week. They practice for all of the three days 85% of the time, two days 8% of the time, one day 4% of the time, and no days 3% of the time. One week is selected at random. What values does X take on?
>
> **110** . Medical researchers in a certain country have documented that the percentage of people ages 15 to 49 who are infected with a certain respiratory virus is 17.3%. Let X = the number of people you test until you find a person infected with the virus.
>
> a. Sketch a graph of the distribution of the discrete random variable X. b. What is the probability that you must test 30 people to find one with the virus?
>
> c. What is the probability that you must ask ten people? d. Find the (i) mean and (ii) standard deviation of the distribution of X.
>
> **111** . According to a recent Pew Research poll, 75% of millenials (people born between 1981 and 1995) have a profile on a social networking site. Let X = the number of millenials you ask until you find a person without a profile on a social networking site.
>
> a. Describe the distribution of X. b. Find the (i) mean and (ii) standard deviation of X.
>
> c. What is the probability that you must ask ten people to find one person without a social networking site? d. What is the probability that you must ask 20 people to find one person without a social networking site? e. What is the probability that you must ask at most five people?
>
> #### 4.5 Hypergeometric Distribution
>
> **112** . A group of Martial Arts students is planning on participating in an upcoming demonstration. Six are students of Tae Kwon Do; seven are students of Shotokan Karate. Suppose that eight students are randomly picked to be in the first demonstration. We are interested in the number of Shotokan Karate students in that first demonstration.
>
> ![[c187-172.webp|46]]
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many Shotokan Karate students do we expect to be in that first demonstration?
>
> **113** . In one of its Spring catalogs, L.L. Bean® advertised footwear on 29 of its 192 catalog pages. Suppose we randomly survey 20 pages. We are interested in the number of pages that advertise footwear. Each page may be picked at most once.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many pages do you expect to advertise footwear on them? e. Calculate the standard deviation.
>
> **114** . Suppose that a technology task force is being formed to study technology awareness among instructors. Assume that ten people will be randomly chosen to be on the committee from a group of 28 volunteers, 20 who are technically proficient and eight who are not. We are interested in the number on the committee who are not technically proficient.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many instructors do you expect on the committee who are not technically proficient? e. Find the probability that at least five on the committee are not technically proficient.
>
> f. Find the probability that at most three on the committee are not technically proficient.
>
> **115** . Suppose that nine Massachusetts athletes are scheduled to appear at a charity benefit. The nine are randomly chosen from eight volunteers from the Boston Celtics and four volunteers from the New England Patriots. We are interested in the number of Patriots picked.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. Are you choosing the nine athletes with or without replacement?
>
> **116** . A bridge hand is defined as 13 cards selected at random and without replacement from a deck of 52 cards. In a standard deck of cards, there are 13 cards from each suit: hearts, spades, clubs, and diamonds. What is the probability of being dealt a hand that does not contain a heart?
>
> a. What is the group of interest? b. How many are in the group of interest?
>
> c. How many are in the other group? d. Let X = \_\_\_\_\_\_\_\_\_. What values does X take on? e. The probability question is P(\_\_\_\_\_\_\_).
>
> f. Find the probability in question. g. Find the (i) mean and (ii) standard deviation of X.
>
> #### 4.6 Poisson Distribution
>
> **117** . The switchboard in a Minneapolis law office gets an average of 5.5 incoming phone calls during the noon hour on Mondays. Experience shows that the existing staff can handle up to six calls in an hour. Let X = the number of calls received at noon.
>
> a. Find the mean and standard deviation of X. b. What is the probability that the office receives at most six calls at noon on Monday?
>
> c. Find the probability that the law office receives six calls at noon. What does this mean to the law office staff who get, on average, 5.5 incoming phone calls at noon? d. What is the probability that the office receives more than eight calls at noon?
>
> **118** . The maternity ward at Dr. Jose Fabella Memorial Hospital in Manila in the Philippines is one of the busiest in the world with an average of 60 births per day. Let X = the number of births in an hour.
>
> a. Find the mean and standard deviation of X.
>
> ![[c187-173.webp|46]]
>
> b. Sketch a graph of the probability distribution of X.
>
> c. What is the probability that the maternity ward will deliver three babies in one hour? d. What is the probability that the maternity ward will deliver at most three babies in one hour? e. What is the probability that the maternity ward will deliver more than five babies in one hour?
>
> **119** . A manufacturer of Christmas tree light bulbs knows that 3% of its bulbs are defective. Find the probability that a string of 100 lights contains at most four defective bulbs using both the binomial and Poisson distributions.
>
> **120** . The average number of children a Japanese woman has in her lifetime is 1.37. Suppose that one Japanese woman is randomly chosen.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. Find the probability that she has no children. e. Find the probability that she has fewer children than the Japanese average.
>
> f. Find the probability that she has more children than the Japanese average.
>
> **121** . The average number of children a Spanish woman has in her lifetime is 1.47. Suppose that one Spanish woman is randomly chosen.
>
> a. In words, define the Random Variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. Find the probability that she has no children. e. Find the probability that she has fewer children than the Spanish average.
>
> f. Find the probability that she has more children than the Spanish average .
>
> **122** . Fertile, female cats produce an average of three litters per year. Suppose that one fertile, female cat is randomly chosen. In one year, find the probability she produces:
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_\_\_ d. Find the probability that she has no litters in one year. e. Find the probability that she has at least two litters in one year.
>
> f. Find the probability that she has exactly three litters in one year.
>
> **123** . The chance of having an extra fortune in a fortune cookie is about 3%. Given a bag of 144 fortune cookies, we are interested in the number of cookies with an extra fortune. Two distributions may be used to solve this problem, but only use one distribution to solve the problem.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many cookies do we expect to have an extra fortune? e. Find the probability that none of the cookies have an extra fortune.
>
> f. Find the probability that more than three have an extra fortune. g. As n increases, what happens involving the probabilities using the two distributions? Explain in complete sentences.
>
> **124** . For every 200 U.S. kids and teens, the average number who suffer from obsessive compulsive disorder is one. Out of a randomly chosen group of 600 U.S. kids and teens determine the following.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution ofX. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many are expected to suffer from obsessive compulsive disorder? e. Find the probability that no one suffers from obsessive compulsive disorder.
>
> f. Find the probability that more than four suffer from obsessive compulsive disorder.
>
> **125** . The chance of an IRS audit for a tax return with over \$25,000 in income is about 2% per year. Suppose that 100 people with tax returns over \$25,000 are randomly picked. We are interested in the number of people audited in one year. Use a Poisson distribution to anwer the following questions.
>
> ![[c187-174.webp|46]]
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many are expected to be audited? e. Find the probability that no one was audited.
>
> f. Find the probability that at least three were audited.
>
> **126** . Approximately 8% of students at a local high school participate in after-school sports all four years of high school. A group of 60 seniors is randomly chosen. Of interest is the number that participated in after-school sports all four years of high school.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. How many seniors are expected to have participated in after-school sports all four years of high school? e. Based on numerical values, would you be surprised if none of the seniors participated in after-school sports all four years of high school? Justify your answer numerically. f. Based on numerical values, is it more likely that four or that five of the seniors participated in after-school sports all four years of high school? Justify your answer numerically.
>
> **127** . On average, Pierre, an amateur chef, drops three pieces of egg shell into every two cake batters he makes. Suppose that you buy one of his cakes.
>
> a. In words, define the random variable X. b. List the values that X may take on.
>
> c. Give the distribution of X. X ~ \_\_\_\_\_(\_\_\_\_\_,\_\_\_\_\_) d. On average, how many pieces of egg shell do you expect to be in the cake? e. What is the probability that there will not be any pieces of egg shell in the cake?
>
> f. Let’s say that you buy one of Pierre’s cakes each week for six weeks. What is the probability that there will not be any egg shell in any of the cakes? g. Based upon the average given for Pierre, is it possible for there to be seven pieces of shell in the cake? Why?
>
> Use the following information to answer the next two exercises: The average number of times per week that Mrs. Plum’s cats wake her up at night because they want to play is ten. We are interested in the number of times her cats wake her up each week.
>
> **128** . In words, the random variable X = \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ a. the number of times Mrs. Plum’s cats wake her up each week. b. the number of times Mrs. Plum’s cats wake her up each hour.
>
> c. the number of times Mrs. Plum’s cats wake her up each night. d. the number of times Mrs. Plum’s cats wake her up.
>
> **129** . Find the probability that her cats will wake her up no more than five times next week. a. 0.5000 b. 0.9329 c. 0.0378 d. 0.0671

## References

> [!sec]- Read References
> #### 4.2 Mean or Expected Value and Standard Deviation
>
> Class Catalogue at the Florida State University. Available online at https://apps.oti.fsu.edu/RegistrarCourseLookup/
>
> SearchFormLegacy (accessed May 15, 2013).
>
> “World Earthquakes: Live Earthquake News and Highlights,” World Earthquakes, 2012. http://www.world- earthquakes.com/index.php?option=ethq\_prediction (accessed May 15, 2013).
>
> #### 4.3 Binomial Distribution
>
> “Access to electricity (% of population),” The World Bank, 2013. Available online at http://data.worldbank.org/indicator/
>
> EG.ELC.ACCS.ZS?order=wbapi\_data\_value\_2009%20wbapi\_data\_value%20wbapi\_data\_value-first&sort=asc (accessed May 15, 2015).
>
> ![[c187-175.webp|46]]
>
> “Distance Education.” Wikipedia. Available online at http://en.wikipedia.org/wiki/Distance\_education (accessed May 15,
>
> “NBA Statistics – 2013,” ESPN NBA, 2013. Available online at http://espn.go.com/nba/statistics/\_/seasontype/2 (accessed
>
> May 15, 2013).
>
> Newport, Frank. “Americans Still Enjoy Saving Rather than Spending: Few demographic differences seen in these views other than by income,” GALLUP® Economy, 2013. Available online at http://www.gallup.com/poll/162368/americansenjoy-saving-rather-spending.aspx (accessed May 15, 2013).
>
> Pryor, John H., Linda DeAngelo, Laura Palucki Blake, Sylvia Hurtado, Serge Tran. The American Freshman: National Norms
>
> Fall 2011. Los Angeles: Cooperative Institutional Research Program at the Higher Education Research Institute at UCLA, 2011. Also available online at http://heri.ucla.edu/PDFs/pubs/TFS/Norms/Monographs/ TheAmericanFreshman2011.pdf (accessed May 15, 2013).
>
> “The World FactBook,” Central Intelligence Agency. Available online at https://www.cia.gov/library/publications/the- world-factbook/geos/af.html (accessed May 15, 2013).
>
> “What are the key statistics about pancreatic cancer?” American Cancer Society, 2013. Available online at http://www.cancer.org/cancer/pancreaticcancer/detailedguide/pancreatic-cancer-key-statistics (accessed May 15, 2013).
>
> #### 4.4 Geometric Distribution
>
> “Millennials: A Portrait of Generation Next,” PewResearchCenter. Available online at http://www.pewsocialtrends.org/ files/2010/10/millennials-confident-connected-open-to-change.pdf (accessed May 15, 2013).
>
> “Millennials: Confident. Connected. Open to Change.” Executive Summary by PewResearch Social & Demographic Trends,
>
> 2013. Available online at http://www.pewsocialtrends.org/2010/02/24/millennials-confident-connected-open-tochange/ (accessed May 15, 2013).
>
> “Prevalence of HIV, total (% of populations ages 15-49),” The World Bank, 2013. Available online at http://data.worldbank.org/indicator/ SH.DYN.AIDS.ZS?order=wbapi\_data\_value\_2011+wbapi\_data\_value+wbapi\_data\_value-last&sort=desc (accessed May 15, 2013).
>
> Pryor, John H., Linda DeAngelo, Laura Palucki Blake, Sylvia Hurtado, Serge Tran. The American Freshman: National Norms
>
> Fall 2011. Los Angeles: Cooperative Institutional Research Program at the Higher Education Research Institute at UCLA, 2011. Also available online at http://heri.ucla.edu/PDFs/pubs/TFS/Norms/Monographs/ TheAmericanFreshman2011.pdf (accessed May 15, 2013).
>
> “Summary of the National Risk and Vulnerability Assessment 2007/8: A profile of Afghanistan,” The European Union and
>
> ICON-Institute. Available online at http://ec.europa.eu/europeaid/where/asia/documents/ afgh\_brochure\_summary\_en.pdf (accessed May 15, 2013).
>
> “The World FactBook,” Central Intelligence Agency. Available online at https://www.cia.gov/library/publications/the- world-factbook/geos/af.html (accessed May 15, 2013).
>
> “UNICEF reports on Female Literacy Centers in Afghanistan established to teach women and girls basic resading [sic] and writing skills,” UNICEF Television. Video available online at http://www.unicefusa.org/assets/video/afghan-femaleliteracy-centers.html (accessed May 15, 2013).
>
> #### 4.6 Poisson Distribution
>
> “ATL Fact Sheet,” Department of Aviation at the Hartsfield-Jackson Atlanta International Airport, 2013. Available online at http://www.atl.com/about-atl/atl-factsheet/ (accessed February 18, 2019).
>
> Center for Disease Control and Prevention. “Teen Drivers: Fact Sheet,” Injury Prevention & Control: Motor Vehicle Safety,
>
> October 2, 2012. Available online at http://www.cdc.gov/Motorvehiclesafety/Teen\_Drivers/teendrivers\_factsheet.html (accessed May 15, 2013).
>
> “Children and Childrearing,” Ministry of Health, Labour, and Welfare. Available online at http://www.mhlw.go.jp/english/ policy/children/children-childrearing/index.html (accessed May 15, 2013).
>
> “Eating Disorder Statistics,” South Carolina Department of Mental Health, 2006. Available online at http://www.state.sc.us/dmh/anorexia/statistics.htm (accessed May 15, 2013).
>
> ![[c187-176.webp|46]]
>
> “Giving Birth in Manila: The maternity ward at the Dr Jose Fabella Memorial Hospital in Manila, the busiest in the
>
> Philippines, where there is an average of 60 births a day,” theguardian, 2013. Available online at http://www.theguardian.com/world/gallery/2011/jun/08/philippines-health#/?picture=375471900&index=2 (accessed May 15, 2013).
>
> “How Americans Use Text Messaging,” Pew Internet, 2013. Available online at http://pewinternet.org/Reports/2011/Cell-
>
> Phone-Texting-2011/Main-Report.aspx (accessed May 15, 2013).
>
> Lenhart, Amanda. “Teens, Smartphones & Testing: Texting volum is up while the frequency of voice calling is down.
>
> About one in four teens say they own smartphones,” Pew Internet, 2012. Available online at http://www.pewinternet.org/~/media/Files/Reports/2012/PIP\_Teens\_Smartphones\_and\_Texting.pdf (accessed May 15, 2013).
>
> “One born every minute: the maternity unit where mothers are THREE to a bed,” MailOnline. Available online at http://www.dailymail.co.uk/news/article-2001422/Busiest-maternity-ward-planet-averages-60-babies-day-mothersbed.html (accessed May 15, 2013).
>
> Vanderkam, Laura. “Stop Checking Your Email, Now.” CNNMoney, 2013. Available online at http://management.fortune.cnn.com/2012/10/08/stop-checking-your-email-now/ (accessed May 15, 2013).
>
> “World Earthquakes: Live Earthquake News and Highlights,” World Earthquakes, 2012. http://www.world- earthquakes.com/index.php?option=ethq\_prediction (accessed May 15, 2013). Solutions
>
> **1** . x P(x)
>
> ![[c187-177.webp|58]]
>
> Table 4.38
>
> **3** . 0.10 + 0.05 = 0.15
>
> **7** . 0.35 + 0.40 + 0.10 = 0.85
>
> **9** . 1(0.15) + 2(0.35) + 3(0.40) + 4(0.10) = 0.15 + 0.70 + 1.20 + 0.40 = 2.45
>
> ![[c187-178.webp|46]]
>
> **11** . x P(x)
>
> ![[c187-179.webp|58]]
>
> Table 4.39
>
> **13** . Let X = the number of events Javier volunteers for each month.
>
> **15** . x P(x)
>
> ![[c187-180.webp|58]]
>
> Table 4.40
>
> **17** . 1 – 0.05 = 0.95
>
> **19** . 0.2 + 1.2 + 2.4 + 1.6 = 5.4
>
> **21** . The values of P(x) do not sum to one.
>
> **23** . Let X = the number of years a physics major will spend doing post-graduate research.
>
> **25** . 1 – 0.35 – 0.20 – 0.15 – 0.10 – 0.05 = 0.15
>
> **27** . 1(0.35) + 2(0.20) + 3(0.15) + 4(0.15) + 5(0.10) + 6(0.05) = 0.35 + 0.40 + 0.45 + 0.60 + 0.50 + 0.30 = 2.6 years
>
> **29** . X is the number of years a student studies ballet with the teacher.
>
> **31** . 0.10 + 0.05 + 0.10 = 0.25
>
> **33** . The sum of the probabilities sum to one because it is a probability distribution.
>
> **37** . X = the number that reply “yes”
>
> **39** . 0, 1, 2, 3, 4, 5, 6, 7, 8
>
> ![[c187-181.webp|46]]
>
> **43** . 0.4151
>
> **45** . X = the number of first-year students selected from the study until one replied "yes" that same-sex couples should have the right to legal marital status.
>
> **51** . X = the number of business majors in the sample.
>
> **53** . 2, 3, 4, 5, 6, 7, 8, 9
>
> **57** . 0, 1, 2, 3, 4, …
>
> **59** . 0.0485
>
> **61** . 0.0214
>
> **63** . X = the number of U.S. teens who die from motor vehicle injuries per day.
>
> **65** . 0, 1, 2, 3, 4, ...
>
> **71** . The variable of interest is X, or the gain or loss, in dollars. The face cards jack, queen, and king. There are (3)(4) = 12 face cards and 52 – 12 = 40 cards that are not face cards. We first need to construct the probability distribution for X. We use the card and coin events to determine the probability for each outcome, but we use the monetary value of X to determine the expected value.
>
> ![[c187-182.webp|346]]
>
> Table 4.41
>
> - Expected value = –\$0.62, rounded to the nearest cent
>
> - If you play this game repeatedly, over a long string of games, you would expect to lose 62 cents per game, on average.
>
> - You should not play this game to win money because the expected value indicates an expected average loss.
>
> **73** . a. 0.1 b. 1.6
>
> ![[c187-183.webp|46]]
>
> ![[c187-184.webp|111]]
>
> Table 4.42
>
> ![[c187-185.webp|116]]
>
> Table 4.43
>
> ![[c187-186.webp|105]]
>
> Table 4.44 b. \$200,000; \$600,000; \$400,000 c. third investment because it has the lowest probability of loss d. first investment because it has the highest probability of loss e. second investment
>
> **77** . 4.85 years
>
> **81** . Let X = the amount of money to be won on a ticket. The following table shows the PDF for X.
>
> ![[c187-187.webp|46]]
>
> ![[c187-188.webp|118]]
>
> Table 4.45
>
> Calculate the expected value of X. 0(0.969) + 5(0.025) + 25(0.005) + 100(0.001) = 0.35 A fair price for a ticket is \$0.35. Any price over \$0.35 will enable the lottery to raise money.
>
> **83** . X = the number of patients calling in claiming to have the flu, who actually have the flu. X = 0, 1, 2, ...25
>
> **85** . 0.0165
>
> **87** . a. X = the number of hot dogs a person at a hot dog stand eats b. 0.12
>
> **89** . d. 4.43
>
> **93** .
>
> - X = number of questions answered correctly
>
> - X ~ B
>
> - We are interested in MORE THAN 75% of 32 questions correct. 75% of 32 is 24. We want to find P(x > 24). The event "more than 24" is the complement of "less than or equal to 24."
>
> - Using your calculator's distribution menu: 1 – binomcdf
>
> - P(x > 24) = 0
>
> - The probability of getting more than 75% of the 32 questions correct when randomly guessing is very small and practically zero.
>
> **95** . a. X = the number of college and universities that offer online offerings. b. 0, 1, 2, …, 13 c. X ~ B(13, 0.96) d. 12.48 e. 0.0135 f. P(x = 12) = 0.3186 P(x = 13) = 0.5882 More likely to get 13.
>
> **97** . a. X = the number of fencers who do not use the foil as their main weapon b. 0, 1, 2, 3,... 25 c. X ~ B(25,0.40) d. 10 e. 0.0442 f. The probability that all 25 not use the foil is almost zero. Therefore, it would be very surprising.
>
> ![[c187-189.webp|46]]
>
> **99** . a. X = the number of audits in a 20-year period b. 0, 1, 2, …, 20 c. X ~ B(20, 0.02) d. 0.4 e. 0.6676 f. 0.0071
>
> **101** . 1. X = the number of matches 2. 0, 1, 2, 3 3. X ~ B
>
> 4. In dollars: −1, 1, 2, 3 5.
>
> 6. Multiply each Y value by the corresponding X probability from the PDF table. The answer is −0.0787. You lose about eight cents, on average, per game. 7. The house has the advantage.
>
> **103** . a. X ~ B(15, 0.281)
>
> ![[c187-190.webp|468]]
>
> b. i. Mean = μ = np = 15(0.281) = 4.215 ii. Standard Deviation = σ = = = 1.7409 c. P(x > 5) = 1 – P(x ≤ 5) = 1 – binomcdf(15, 0.281, 5) = 1 – 0.7754 = 0.2246
>
> P(x = 3) = binompdf(15, 0.281, 3) = 0.1927 P(x = 4) = binompdf(15, 0.281, 4) = 0.2259 It is more likely that four people are literate that three people are.
>
> **105** . a. X = the number of adults in America who are surveyed until one says they will watch the Super Bowl. b. X ~ G(0.40)
>
> c. 2.5 d. 0.0187 e. 0.2304
>
> **107** . a. X = the number of pages that advertise footwear b. X takes on the values 0, 1, 2, ..., 20 c. X ~ B(20, )
>
> ![[c187-191.webp|46]]
>
> f. 0.9997 g. X = the number of pages we must survey until we find one that advertises footwear. X ~ G( )
>
> h. 0.3881 i. 6.6207 pages
>
> **109** . 0, 1, 2, and 3
>
> **111** . a. X ~ G(0.25) b. i. Mean = μ = = = 4 ii. Standard Deviation = σ = = ≈ 3.4641 c. P(x = 10) = geometpdf(0.25, 10) = 0.0188 d. P(x = 20) = geometpdf(0.25, 20) = 0.0011 e. P(x ≤ 5) = geometcdf(0.25, 5) = 0.7627
>
> **113** . a. X = the number of pages that advertise footwear b. 0, 1, 2, 3, ..., 20 c. X ~ H(29, 163, 20); r = 29, b = 163, n = 20 d. 3.03 e. 1.5197
>
> **115** . a. X = the number of Patriots picked b. 0, 1, 2, 3, 4 c. X ~ H(4, 8, 9) d. Without replacement
>
> **117** . a. X ~ P(5.5); μ = 5.5; ≈ 2.3452 b. P(x ≤ 6) = poissoncdf(5.5, 6) ≈ 0.6860 c. There is a 15.7% probability that the law staff will receive more calls than they can handle. d. P(x > 8) = 1 – P(x ≤ 8) = 1 – poissoncdf(5.5, 8) ≈ 1 – 0.8944 = 0.1056
>
> **119** . Let X = the number of defective bulbs in a string. Using the Poisson distribution:
>
> - μ = np = 100(0.03) = 3
>
> - X ~ P(3)
>
> - P(x ≤ 4) = poissoncdf(3, 4) ≈ 0.8153
>
> Using the binomial distribution:
>
> - X ~ B(100, 0.03)
>
> - P(x ≤ 4) = binomcdf(100, 0.03, 4) ≈ 0.8179
>
> The Poisson approximation is very good—the difference between the probabilities is only 0.0026.
>
> **121** . a. X = the number of children for a Spanish woman b. 0, 1, 2, 3,...
>
> c. X ~ P(1.47) d. 0.2299 e. 0.5679 f. 0.4321
>
> **123** . a. X = the number of fortune cookies that have an extra fortune b. 0, 1, 2, 3,... 144 c. X ~ B(144, 0.03) or P(4.32) d. 4.32 e. 0.0124 or 0.0133 f. 0.6300 or 0.6264 g. As n gets larger, the probabilities get closer together.
>
> ![[c187-192.webp|46]]
>
> **125** . a. X = the number of people audited in one year b. 0, 1, 2, ..., 100 c. X ~ P(2) d. 2 e. 0.1353 f. 0.3233
>
> **127** . a. X = the number of shell pieces in one cake b. 0, 1, 2, 3,...
>
> c. X ~ P(1.5) d. 1.5 e. 0.2231 f. 0.0001 g. Yes

> [!pagefoot]
> [[187 Simple Notes|Simple notes →]] [[00 Home|⌂ Home]]
