import type { Question } from '../types'

// Sourced from the official College Board Question Bank export (Hard difficulty, SAT Math).
// `images` are cropped page images from the original PDF, showing the question exactly as
// typeset (through the answer choices, cropped before the correct answer / rationale).
export const questions: Question[] = [
  {
    id: '85939da5',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/85939da5-1.jpg'],
    prompt: `Texting | Talks on cell | Does not talk on
behavior | phone daily | cell phone daily | Total
Medium [139 | 16 —| 0s
In a study of cell phone use, 799 randomly selected US teens were asked how often they talked on a cell phone and about their texting behavior.
The data are summarized in the table above. Based on the data from the study, an estimate of the percent of US teens who are heavy texters is
30% and the associated margin of error is 3%. Which of the following is a correct statement based on the given margin of error?`,
    choices: [
      `Approximately 3% of the teens in the study who are classified as heavy texters are not really heavy texters.`,
      `It is not possible that the percent of all US teens who are heavy texters is less than 27%.`,
      `The percent of all US teens who are heavy texters is 33%.`,
      `It is doubtful that the percent of all US teens who are heavy texters is 35%.`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The given margin of error of 3% indicates that the actual percent of all US teens who are heavy texters is likely within 3% of
the estimate of 30%, or between 27% and 33%. Therefore, it is unlikely, or doubtful, that the percent of all US teens who are heavy texters would
be 35%.
Choice A is incorrect. The margin of error doesn’t provide any information about the accuracy of reporting in the study. Choice B is incorrect.
Based on the estimate and given margin of error, it is unlikely that the percent of all US teens who are heavy texters would be less than 27%, but it
is possible. Choice C is incorrect. While the percent of all US teens who are heavy texters is likely between 27% and 33%, any value within this
interval is equally likely. We can't be certain that the value is exactly 33%.`,
  },
  {
    id: 'd3b9c8d8',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/d3b9c8d8-1.jpg'],
    prompt: `Group1 -t___ | +4
Group 2 t+ }-——_
—+—+—_+—+++"+} +++"
20 22 24 26 28 30 32
Mass (kilograms)

The box plots summarize the masses, in kilograms, of two groups of gazelles. Based on the box plots, which of the following statements must
be true?`,
    choices: [
      `The mean mass of group 1 is greater than the mean mass of group 2.`,
      `The mean mass of group 1 is less than the mean mass of group 2.`,
      `The median mass of group 1 is greater than the median mass of group 2.`,
      `The median mass of group 1 is less than the median mass of group 2.`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. The median of a data set represented in a box plot is represented by the vertical line within the box. It follows that the
median mass of the gazelles in group 1 is 25 kilograms, and the median mass of the gazelles in group 2 is 24 kilograms. Since 25 kilograms is
greater than 24 kilograms, the median mass of group 1 is greater than the median mass of group 2.
Choice A is incorrect. The mean mass of each of the two groups cannot be determined from the box plots.
Choice B is incorrect. The mean mass of each of the two groups cannot be determined from the box plots.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'd4413871',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.5'],
    images: ['/questions/d4413871-1.jpg'],
    prompt: `ee ee
ee eee
Human blood can be classified into four common blood types—A, B, AB, and O. It is also characterized by the presence (+) or absence (-) of
the rhesus factor. The table above shows the distribution of blood type and rhesus factor for a group of people. If one of these people who is
1
rhesus negative (-) is chosen at random, the probability that the person has blood type B is 9 . What is the value of x ?`,
    correctAnswer: `8`,
    rationale: `1

The correct answer is 8. In this group, 9° of the people who are rhesus negative have blood type B. The total number of people who are rhesus

— ; a 2 1
negative in the group is / +2 +1 +, and there are 2 people who are rhesus negative with blood type B. Therefore, —————- = —..

(7+2+1+x) 9

ar ; Ce 2 1 a ; ; ; ;

Combining like terms on the left-hand side of the equation yields Tio+x) = 0 Multiplying both sides of this equation by 9 yields
+X)
18 _ ; ; ; ; ; ; ; ;

Wo+x) = 1, and multiplying both sides of this equation by a 0 +x) yields 18 = 10 +x. Subtracting 10 from both sides of this equation

+X)
yields 8 = x.`,
  },
  {
    id: 'f6c18a66',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/f6c18a66-1.jpg'],
    prompt: `For data set A, the table summarizes the distribution of the number of deliveries received by an office each day during a period of 11 days.

Deliveries | Days
| of 2 |
| 6 | 1 |

The data value 13 was recorded in error and is removed from data set A to create data set B, which consists of the remaining 10 data values.
Which statement best compares the median of data set A and the median of data set B?`,
    choices: [
      `The median of data set B is less than the median of data set A.`,
      `The median of data set B is greater than the median of data set A.`,
      `The median of data set B is equal to the median of data set A.`,
      `There is not enough information to compare the medians of the two data sets.`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It's given that for data set A, the table summarizes the number of deliveries received by an office each day over a period of
11 days. If a data set contains an odd number of data values, the median is represented by the middle data value in the list when the data values
are listed in ascending or descending order. Since data set A contains 11 data values in ascending order, the median of data set A is the 6th
value. Based on the number of days for each value shown in the table, the 6th value is 4, so the median of data set A is 4. It’s also given that the
data value 13 was recorded in error and is removed from data set A to create data set B. It follows that data set B contains 10 data values in
ascending order. If a data set contains an even number of data values, the median is between the two middle data values when the values are
listed in ascending or descending order. It follows that the median of data set B is between the 5th and 6th values. Based on the number of
days for each value shown in the table, the 5th and 6th values are both 4, so the median of data set B is 4. Therefore, the median of data set B is
equal to the median of data set A.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '190be2fc',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/190be2fc-1.jpg'],
    prompt: `Data set A consists of 10 positive integers less than 60. The list shown gives 9 of the integers from data set A.

43, 45, 44, 43, 38, 39, 40, 46, 40

The mean of these 9 integers is 42. If the mean of data set A is an integer that is greater than 42, what is the value of the largest integer from
data set A?`,
    correctAnswer: `52`,
    rationale: `The correct answer is 52. The mean of a data set is calculated by dividing the sum of the data values by the number of values. It’s given that data
set A consists of 10 values, 9 of which are shown. Let x represent the 10th data value in data set A, which isn't shown. The mean of data set A
can be found using the expression ASHAS EAP HAS ESS ESO FAO HAG HAO or Site It's given that the mean of the 9 values shown is 42 and that the
mean of all 10 numbers is greater than 42. Consequently, the 10th data value, z, is larger than 42. It’s also given that the data values in data set
Aare positive integers less than 60. Thus, 42 < x < 60. Finally, it's given that the mean of data set A is an integer. This means that the sum of
the 10 data values, 378 + z, is divisible by 10. Thus, 378 + a must have a ones digit of 0. It follows that 2 must have a ones digit of 2. Since 42
< x < 60 and z has a ones digit of 2, the only possible value of x is 52. Since 52 is larger than any of the integers shown, the largest integer
from data set Ais 52.`,
  },
  {
    id: 'c178d4da',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/c178d4da-1.jpg'],
    prompt: `Data set A Data set B
Value
frequency frequency
ee
ee ee ee ee

Data set A and data set B each consist of 27 values. The table shows the frequencies of the values for each data set. Which of the following
statements best compares the means of the two data sets?`,
    choices: [
      `The mean of data set A is greater than the mean of data set B.`,
      `The mean of data set A is less than the mean of data set B.`,
      `The mean of data set A is equal to the mean of data set B.`,
      `There is not enough information to compare the means of the data sets.`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. The mean value of a data set is the sum of the values of the data set divided by the number of values in the data set. When a
data set is represented in a frequency table, the sum of the values in the data set is the sum of the products of each value and its frequency. For
data set A, the sum of products of each value and its frequency is 30(2) + 34(4) + 38(5) + 42(7) + 46(9), or 1,094. It's given that there are
27 values in data set A. Therefore, the mean of data set Ais 1” or approximately 40.52. Similarly, the mean of data B is 8 or approximately
35.48. Therefore, the mean of data set A is greater than the mean of data set B.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '457d2f2c',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/457d2f2c-1.jpg'],
    prompt: `A data set of 27 different numbers has a mean of 33 and a median of 33. A new data set is created by adding 7 to each number in the original
data set that is greater than the median and subtracting 7 from each number in the original data set that is less than the median. Which of the
following measures does NOT have the same value in both the original and new data sets?`,
    choices: [
      `Median`,
      `Mean`,
      `Sum of the numbers`,
      `Standard deviation`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. When a data set has an odd number of elements, the median can be found by ordering the values from least to greatest and
determining the middle value. Out of the 27 different numbers in this data set, 13 numbers are below the median, one number is exactly 33, and
13 numbers are above the median. When 7 is subtracted from each number below the median and added to each number above the median, the
data spread out from the median. Since the median of this data set, 33, is equivalent to the mean of the data set, the data also spread out from
the mean. Since standard deviation is a measure of how spread out the data are from the mean, a greater spread from the mean indicates an
increased standard deviation.
Choice A is incorrect. All the numbers less than the median decrease and all the numbers greater than the median increase, but the median itself
doesn't change. Choices B and C are incorrect. The mean of a data set is found by dividing the sum of the values by the number of values. The
net change from subtracting 7 from 13 numbers and adding 7 to 13 numbers is zero. Therefore, neither the mean nor the sum of the numbers
changes.`,
  },
  {
    id: 'd6af3572',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/d6af3572-1.jpg'],
    prompt: `a ¥ Minimum Wage
3
B8
37 *
a
26
3 5
‘of =
2 3 fo
B2 <
él
80 4
= 0 10 20 30 40 50 60 70 80
Years since 1940
The scatterplot above shows the federal-mandated minimum wage every 10 years between 1940 and 2010. A line of best fit is shown, and its
equation is y = 0.096x — 0.488. What does the line of best fit predict about the increase in the minimum wage over the 70-year period?`,
    choices: [
      `Each year between 1940 and 2010, the average increase in minimum wage was 0.096 dollars.`,
      `Each year between 1940 and 2010, the average increase in minimum wage was 0.49 dollars.`,
      `Every 10 years between 1940 and 2010, the average increase in minimum wage was 0.096 dollars.`,
      `Every 10 years between 1940 and 2010, the average increase in minimum wage was 0.488 dollars.`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. The given equation is in slope-intercept form, or Y= MX + D, where m is the value of the slope of the line of best fit.
Therefore, the slope of the line of best fit is 0.096. From the definition of slope, it follows that an increase of 1 in the x-value corresponds to an
increase of 0.096 in the y-value. Therefore, the line of best fit predicts that for each year between 1940 and 2010, the minimum wage will
increase by 0.096 dollar per hour.
Choice B is incorrect and may result from using the y-coordinate of the y-intercept as the average increase, instead of the slope. Choice C is
incorrect and may result from using the 10-year increments given on the x-axis to incorrectly interpret the slope of the line of best fit. Choice D is
incorrect and may result from using the y-coordinate of the y-intercept as the average increase, instead of the slope, and from using the 10-year
increments given on the x-axis to incorrectly interpret the slope of the line of best fit.`,
  },
  {
    id: '89ff6a0a',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/89ff6a0a-1.jpg'],
    prompt: `For 100 buttons, the table summarizes the distribution by group and diameter.
Diameter (millimeters)
Less than | 99 Greater
to 30
20 than 30

group | 12 | 8 |

lGroup2 | oo | 7 | 8s

[groups | io | 32 |
One of these buttons will be selected at random. What is the probability of selecting a button with a diameter that is less than or equal to 30
millimeters, given that it is not in group 2? (Express your answer as a decimal or fraction, not as a percent.)`,
    correctAnswer: `9538,62/65`,
    rationale: `The correct answer is a. It's given that one button will be selected at random out of a total of 100 buttons and that the table shows the
distribution of buttons by group and diameter. The probability of selecting a button with a diameter less than or equal to 30 millimeters, given
that it is not in group 2, is the number of buttons with a diameter less than or equal to 30 millimeters that are not in group 2 divided by the total
number of buttons not in group 2. Based on the table, the buttons not in group 2 are those in group 1 and group 3. In group 1, there are 12
buttons with a diameter less than 20 millimeters and 8 buttons with a diameter from 20 to 30 millimeters, which yields 12 + 8, or 20, buttons
with a diameter less than or equal to 30 millimeters. In group 3, there are 10 buttons with a diameter less than 20 millimeters and 32 buttons
with a diameter from 20 to 30 millimeters, which yields 10 + 32, or 42, buttons with a diameter less than or equal to 30 millimeters. Therefore,
the total number of buttons with a diameter less than or equal to 30 millimeters that are not in group 2 is 20 + 42, or 62. The total number of
buttons that are not in group 2 is the sum of all buttons in group 1 and group 3. There are 12 + 8 + 3, or 23, buttons in group 1 and 10 + 32
+ 0, or 42, buttons in group 3. Therefore, the total number of buttons in groups 1 and 3 is 23 + 42, or 65. It follows that the probability of
selecting a button with a diameter less than or equal to 30 millimeters, given that it is not in group 2, is a Note that 62/65 or .9538 are
examples of ways to enter a correct answer.`,
  },
  {
    id: '3638f413',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['G-MG.2'],
    images: ['/questions/3638f413-1.jpg'],
    prompt: `Jeremy deposited x dollars in his investment account on January 1, 2001. The amount of money in the account doubled each year until
Jeremy had 480 dollars in his investment account on January 1, 2005. What is the value of x ?`,
    correctAnswer: `30`,
    rationale: `The correct answer is 30. The situation can be represented by the equation x(24) = 480, where the 2 represents the fact that the amount of
money in the account doubled each year and the 4 represents the fact that there are 4 years between January 1, 2001, and January 1, 2005.
Simplifying x(2*) =480 gives 16x = 480. Therefore, x = 30.`,
  },
  {
    id: '1142af44',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/1142af44-1.jpg'],
    prompt: `Value | Frequency
pt toa
| 5 | oa
The frequency distribution above summarizes a set of data, where a is a positive integer. How much greater is the mean of the set of data than
the median?`,
    choices: [
      `0`,
      `1`,
      `2`,
      `3`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. Since the frequencies of values less than the middle value, 3, are the same as the frequencies of the values greater than 3,
the set of data has a symmetric distribution. When a set of data has a symmetric distribution, the mean and median values are equal. Therefore,
the mean is 0 greater than the median.
Choices B, C, and D are incorrect and may result from misinterpreting the set of data.`,
  },
  {
    id: '1e8ccffd',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/1e8ccffd-1.jpg'],
    prompt: `The mean score of 8 players in a basketball game was 14.5 points. If the highest individual score is removed, the mean score of the remaining 7
players becomes 12 points. What was the highest score?`,
    choices: [
      `20`,
      `24`,
      `32`,
      `36`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. If the mean score of 8 players is 14.5, then the total of all 8 scores is 14.5 8 = 116. If the mean of 7 scores is 12, then
the total of all 7 scores is 12 x 7 = 84. Since the set of 7 scores was made by removing the highest score of the set of 8 scores, then the
difference between the total of all 8 scores and the total of all 7 scores is equal to the removed score: 116 —84 = 32.
Choice A is incorrect because if 20 is removed from the group of 8 scores, then the mean score of the remaining 7 players is
(14.5x8)—20_ a a
a is approximately 13.71, not 12. Choice B is incorrect because if 24 is removed from the group of 8 scores, then the mean
_ — (14.5x8)-24 © a a
score of the remaining 7 players is a is approximately 13.14, not 12. Choice D is incorrect because if 36 is removed from the
7 — (14.5x8)-36
group of 8 scores, then the mean score of the remaining 7 players is a or approximately 11.43, not 12.`,
  },
  {
    id: '1e1027a7',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/1e1027a7-1.jpg'],
    prompt: `Ice Cream Sales
1,000
ool | | TT tT Tt Tol
2 ml... 1 et]
ee
ZS ool | [elt | | T |
© sol tee? TTT
* wet
300
10 12 14 16 18 20 22 24 26
Temperature (°C)
The scatterplot above shows a company’s ice cream sales d, in dollars, and the high temperature t, in degrees Celsius (°C), on 12 different days.
A line of best fit for the data is also shown. Which of the following could be an equation of the line of best fit?`,
    choices: [
      `d=0.03f+402`,
      `=10t+402`,
      `d=33t+300`,
      `=33t+84`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. On the line of best fit, d increases from approximately 480 to 880 between f = 12 and f = 24. The slope of the line of best
_ ; ; ; ; 880-480 _ 400 ; 7
fit is the difference in d-values divided by the difference in t-values, which gives 4-12, = 72" or approximately 33. Writing the
equation of the line of best fit in slope-intercept form gives ¢ = 33f+ D, where b is the y-coordinate of the y-intercept. This equation is
satisfied by all points on the line, so d = 480 when f = 12. Thus, 480 = 33(12) +b, which is equivalent to 480 = 396 + D. Subtracting
396 from both sides of this equation gives D = 84. Therefore, an equation for the line of best fit could be d = 33f+84.
Choice A is incorrect and may result from an error in calculating the slope and misidentifying the y-coordinate of the y-intercept of the graph as
the value of d at f= 10 rather than the value of d at t = O. Choice B is incorrect and may result from using the smallest value of t on the graph
as the slope and misidentifying the y-coordinate of the y-intercept of the graph as the value of d at f = 10 rather than the value of d att = 0.
Choice C is incorrect and may result from misidentifying the y-coordinate of the y-intercept as the smallest value of d on the graph.`,
  },
  {
    id: '8637294f',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['G-MG.2'],
    images: ['/questions/8637294f-1.jpg'],
    prompt: `If 4 = 6.7 and th = 26.8, what is the value of n?`,
    correctAnswer: `0625,1/16`,
    rationale: `The correct answer is .0625. It's given that 4a = 6.7 and 7 = 26.8. The equation 4a = 6.7 can be rewritten as (4)(4) = 6.7. Dividing both
sides of this equation by 4 yields + = 1.675. The equation he = 26.8 can be rewritten as (#)(4) = 26.8. Substituting 1.675 for + in this
equation yields (1.675) (4) = 26.8, or 1875, = 26.8. Multiplying both sides of this equation by n yields 1.675 = 26.8n. Dividing both sides of
this equation by 26.8 yields n = 0.0625. Therefore, the value of n is 0.0625. Note that .0625, 0.062, 0.063, and 1/16 are examples of ways to
enter a correct answer.`,
  },
  {
    id: '308084c5',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/308084c5-1.jpg'],
    prompt: `Sample | Percent in favor | Margin of error
ee
The results of two random samples of votes for a proposition are shown above. The samples were selected from the same population, and the
margins of error were calculated using the same method. Which of the following is the most appropriate reason that the margin of error for
sample A is greater than the margin of error for sample B?`,
    choices: [
      `Sample A had a smaller number of votes that could not be recorded.`,
      `Sample A had a higher percent of favorable responses.`,
      `Sample A had a larger sample size.`,
      `Sample A had a smaller sample size.`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. Sample size is an appropriate reason for the margin of error to change. In general, a smaller sample size increases the
margin of error because the sample may be less representative of the whole population.
Choice A is incorrect. The margin of error will depend on the size of the sample of recorded votes, not the number of votes that could not be
recorded. In any case, the smaller number of votes that could not be recorded for sample A would tend to decrease, not increase, the
comparative size of the margin of error. Choice B is incorrect. Since the percent in favor for sample A is the same distance from 50% as the
percent in favor for sample B, the percent of favorable responses doesn't affect the comparative size of the margin of error for the two samples.
Choice C is incorrect. If sample A had a larger margin of error than sample B, then sample A would tend to be less representative of the
population. Therefore, sample A is not likely to have a larger sample size.`,
  },
  {
    id: '7d721177',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['G-MG.2'],
    images: ['/questions/7d721177-1.jpg'],
    prompt: `The density of a certain type of wood is 353 kilograms per cubic meter. A sample of this type of wood is in the shape of a cube and has a mass
of 345 kilograms. To the nearest hundredth of a meter, what is the length of one edge of this sample?`,
    choices: [
      `0.98`,
      `0.99`,
      `1.01`,
      `1.02`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It's given that the density of a certain type of wood is 353 kilograms per cubic meter (kg/m*), and a sample of this type of
wood has a mass of 345 kg. Let x represent the volume, in m, of the sample. It follows that the relationship between the density, mass, and
volume of this sample can be written
as Sg = 3o8 or 353 = 38 Multiplying both sides of this equation by x yields 353a = 345. Dividing both sides of this equation by 353
yields x = 8. Therefore, the volume of this sample is 36 m3. Since it's given that the sample of this type of wood is a cube, it follows that
the length of one edge of this sample can be found using the volume formula for a cube, V = s°, where V represents the volume, in m3, and s
represents the length, in m, of one edge of the cube. Substituting 38 for V in this formula yields 38 = 5%. Taking the cube root of both sides of
this equation yields ,'/ 36 = 8,or S © 0.99. Therefore, the length of one edge of this sample to the nearest hundredth of a meter is 0.99.
Choices A, C, and D are incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '585de39a',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/585de39a-1.jpg'],
    prompt: `On May 10, 2015, there were 83 million Internet subscribers in Nigeria. The major Internet providers were MTN, Globacom, Airtel, Etisalat, and
Visafone. By September 30, 2015, the number of Internet subscribers in Nigeria had increased to 97 million. If an Internet subscriber in Nigeria on
September 30, 2015, is selected at random, the probability that the person selected was an MTN subscriber is 0.43. There were p million MTN
subscribers in Nigeria on September 30, 2015. To the nearest integer, what is the value of p ?`,
    correctAnswer: `42`,
    rationale: `The correct answer is 42. It's given that in Nigeria on September 30, 2015, the probability of selecting an MTN subscriber from all Internet
subscribers is 0.43, that there were p million, or pti ,000,000), MTN subscribers, and that there were 97 million, or 97,000,000, Internet
subscribers. The probability of selecting an MTN subscriber from all Internet subscribers can be found by dividing the number of MTN
p(1,000,000)
subscribers by the total number of Internet subscribers. Therefore, the equation ————————- = 9). 43. can be used to solve for p. Dividing
97,000,000
1,000,000 from the numerator and denominator of the expression on the left-hand side yields w = 0.43. Multiplying both sides of this
equation by 97 yields p = (0.43)(97) = 41.71, which, to the nearest integer, is 42.`,
  },
  {
    id: '4ff597db',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/4ff597db-1.jpg'],
    prompt: `The mean amount of time that the 20 employees of a construction company have worked for the company is 6.7 years. After one of the
employees leaves the company, the mean amount of time that the remaining employees have worked for the company is reduced to 6.25 years.
How many years did the employee who left the company work for the company?`,
    choices: [
      `0.45`,
      `2.30`,
      `9.00`,
      `15.25`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The mean amount of time that the 20 employees worked for the company is 6.7 years. This means that the total number of
years all 20 employees worked for the company is (6.7)(20) = 134 years. After the employee left, the mean amount of time that the remaining 19
employees worked for the company is 6.25 years. Therefore, the total number of years all 19 employees worked for the company is (6.25)(19) =
118.75 years. It follows that the number of years that the employee who left had worked for the company is 134 - 118.75 = 15.25 years.
Choice A is incorrect; this is the change in the mean, which isn’t the same as the amount of time worked by the employee who left. Choice B is
incorrect and likely results from making the assumption that there were still 20 employees, rather than 19, at the company after the employee left
and then subtracting the original mean of 6.7 from that result. Choice C is incorrect and likely results from making the assumption that there
were still 20 employees, rather than 19, at the company after the employee left.`,
  },
  {
    id: '6a715bed',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/6a715bed-1.jpg'],
    prompt: `The table summarizes the distribution of age and assigned group for 90 participants in a study.
0-9 10-19 20+
Total
years years years
croup | 7 | 4 | 9 | 80
One of these participants will be selected at random. What is the probability of selecting a participant from group A, given that the participant is
at least 10 years of age? (Express your answer as a decimal or fraction, not as a percent.)`,
    correctAnswer: `3833,23/60`,
    rationale: `The correct answer is 2B. It's given that one of the participants will be selected at random. The probability of selecting a participant from group
A given that the participant is at least 10 years of age is the number of participants in group A who are at least 10 years of age divided by the
total number of participants who are at least 10 years of age. The table shows that in group A, there are 14 participants who are 10-19 years of
age and 9 participants who are 20+ years of age. Therefore, there are 14 + 9, or 23, participants in group A who are at least 10 years of age.
The table also shows that there are a total of 30 participants who are 10-19 years of age and 30 participants who are 20+ years of age.
Therefore, there are a total of 30 + 30, or 60, participants who are at least 10 years of age. It follows that the probability of selecting a
participant from group A given that the participant is at least 10 years of age is e. Note that 23/60, .3833, and 0.383 are examples of ways to
enter a correct answer.`,
  },
  {
    id: 'ed6b7e5f',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/ed6b7e5f-1.jpg'],
    prompt: `The table gives the distribution of topping and type of crust for customer orders at a pizza place.
Type of crust
Topping Thin Thick
Extra 30
cheese
If one of these customer orders is selected at random, what is the probability of selecting an order with thin crust, given the topping is pepperoni?
(Express your answer as a decimal or fraction, not as a percent.)`,
    correctAnswer: `0.4,2/5`,
    rationale: `The correct answer is 2. Since the order will be selected at random, the probability of selecting an order with thin crust, given the topping is
pepperoni, is equal to the number of orders with thin crust where the topping is pepperoni divided by the total number of orders where the
topping is pepperoni. According to the table, there are 20 orders with thin crust where the topping is pepperoni. According to the table, there are
30 orders with thick crust where the topping is pepperoni. Therefore, there are a total of 20 + 30, or 50, orders where the topping is pepperoni.
Thus, the probability of selecting an order with thin crust, given the topping is pepperoni, is 20, or 2. Note that 2/5 and .4 are examples of ways
to enter a correct answer.`,
  },
  {
    id: '61f61789',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['G-MG.2'],
    images: ['/questions/61f61789-1.jpg'],
    prompt: `To study the moisture content in a group of trees, samples from the trunk of each tree were taken from 25 trees and cut in the shape of a cube.
The length of the edge of one of these cubes is 2.00 centimeters. If this cube has a mass of 2.56 grams, what is the density of this cube, in
grams per cubic centimeter?`,
    correctAnswer: `0.32,8/25`,
    rationale: `The correct answer is .32. The volume of a cube is given by the formula V = s°, where s is the length of an edge of the cube. It’s given that each
edge of the cube has a length of 2.00 centimeters. Substituting 2.00 centimeters for s in the formula V = s? yields V
= (2.00 centimeters)’, or V = 8.00 cubic centimeters. It's given that the cube has a mass of 2.56 grams. Dividing the mass, in grams, of the
cube by the volume, in cubic centimeters, of the cube gives its density, in grams per cubic centimeters. Therefore, the density of the cube is
ee Ly or .32 grams per cubic centimeter. Note that .32 and 8/25 are examples of ways to enter a correct answer.
.00 cubic centimeters`,
  },
  {
    id: '1b96c116',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['G-MG.2'],
    images: ['/questions/1b96c116-1.jpg'],
    prompt: `Arectangle has an area of 3,168 square inches. What is the area, in square feet, of this rectangle? (1 foot = 12 inches)`,
    choices: [
      `22`,
      `56.3`,
      `264`,
      `675.4`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It’s given that 1 foot = 12 inches. It follows that 17 square foot = 12? square inches, or 1 square foot
= 144 square inches. Thus, 3,168 square inches is equivalent to (3,168 square inches) (SS): or 22 square feet.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect. This is the value of 38 not 3788 |
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '5dc386fb',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/5dc386fb-1.jpg'],
    prompt: `The table below shows the distribution of US states according to whether they have a state-level sales tax and a state-level income tax.

2013 State-Level Taxes
fs State sales tax} No state sales tax
To the nearest tenth of a percent, what percent of states with a state-level sales tax do not have a state-level income tax?`,
    choices: [
      `6.0%`,
      `12.0%`,
      `13.3%`,
      `14.0%`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. The sum of the number of states with a state-level sales tax is 39 + 6 = 45. Of these states, 6 don't have a state-level
6

income tax. Therefore, 5 = 0.1333..., or about 13.3%, of states with a state-level sales tax don't have a state-level income tax.
Choice A is incorrect. This is the number of states that have a state-level sales tax and no state-level income tax. Choice B is incorrect. This is the
percent of states that have a state-level sales tax and no state-level income tax. Choice D is incorrect. This is the percent of states that have no
state-level income tax.`,
  },
  {
    id: '014c47ab',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/014c47ab-1.jpg'],
    prompt: `| [site a] siteB | Total
The table shows the distribution of two types of flowers at two different sites. If a flower represented in the table is selected at random, what is
the probability of selecting a flower from site A, given that the flower is a tulip? (Express your answer as a decimal or fraction, not as a percent.)`,
    correctAnswer: `0.7,7/10`,
    rationale: `The correct answer is 3 Based on the table, there are a total of 50 tulips, and 35 of these tulips are from site A. The probability of selecting at
random a flower from site A, given that the flower is a tulip, is equal to the number of tulips from site A divided by the total number of tulips,
which can be written as 3, or a Note that 35/50, 7/10, and .7 are examples of ways to enter a correct answer.`,
  },
  {
    id: '98958ae8',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/98958ae8-1.jpg'],
    prompt: `Data set A consists of the heights of 75 objects and has a mean of 25 meters. Data set B consists of the heights of 50 objects and has a mean
of 65 meters. Data set C consists of the heights of the 125 objects from data sets A and B. What is the mean, in meters, of data set C?`,
    correctAnswer: `41`,
    rationale: `The correct answer is 41. The mean of a data set is computed by dividing the sum of the values in the data set by the number of values in the
data set. It's given that data set A consists of the heights of 75 objects and has a mean of 25 meters. This can be represented by the equation
7 = 25, where x represents the sum of the heights of the objects, in meters, in data set A. Multiplying both sides of this equation by 75 yields
x = 75(25), or z = 1,875 meters. Therefore, the sum of the heights of the objects in data set A is 1,875 meters. It’s also given that data set B
consists of the heights of 50 objects and has a mean of 65 meters. This can be represented by the equation 4 = 65, where y represents the
sum of the heights of the objects, in meters, in data set B. Multiplying both sides of this equation by 50 yields y = 50(65), or y = 3,250 meters.
Therefore, the sum of the heights of the objects in data set B is 3,250 meters. Since it's given that data set C consists of the heights of the 125
objects from data sets A and B, it follows that the mean of data set C is the sum of the heights of the objects, in meters, in data sets A and B
divided by the number of objects represented in data sets A and B, or pL which is equivalent to 41 meters. Therefore, the mean, in
meters, of data set Cis 41.`,
  },
  {
    id: 'f496d2c0',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/f496d2c0-1.jpg'],
    prompt: `The table shows the distribution of rooms in a certain facility by seating capacity.
Seatin .
19 Proportion
capacity

Less than 18 26%

seats °

18-40 seats 21%

Greater than 65 24%

seats °
If a room in this facility is selected at random, which of the following is closest to the probability of selecting a room that has a seating capacity
greater than 65 seats, given that the room has a seating capacity of at least 18 seats?`,
    choices: [
      `0.24`,
      `0.32`,
      `c. 0.50`,
      `0.92`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It's given that the proportion of rooms with less than 18 seats is 26%, which is equivalent to 0.26. It’s also given that the
proportion of rooms with 18-40 seats is 21%, or 0.21; that the proportion of rooms with 41-65 seats is 29%, or 0.29; and that the proportion
of rooms with greater than 65 seats is 24%, or 0.24. The probability of selecting a room that has a seating capacity greater than 65 seats given
that the room has a seating capacity of at least 18 seats is equal to the proportion of rooms that have a seating capacity of greater than 65
seats divided by the proportion of rooms that have a seating capacity of at least 18 seats. Rooms with a seating capacity of at least 18 seats
include the categories 18-40 seats, 41-65 seats, and greater than 65 seats, so the total proportion for this condition can be written as 0.21
+ 0.29 + 0.24, or 0.74. Therefore, the probability of selecting a room that has a seating capacity greater than 65 seats given that it has a
seating capacity of at least 18 seats is oe or approximately 0.324. Of the given choices, 0.32 is closest to 0.324.
Choice A is incorrect. This is the probability of selecting a room that has a seating capacity greater than 65 seats from all rooms in the facility,
not just rooms that meet the condition of having a seating capacity of at least 18 seats.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'e821a26d',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/e821a26d-1.jpg'],
    prompt: `The scatterplot below shows the amount of electric energy generated, in millions of megawatt-hours, by nuclear sources over a 10-year period.
Electric Energy
y Generated by Nuclear Sources
820
£ s00 ae
2 ee °
= 780
Pe 760—* °
aE
= 740
720
700 x
0 2 4 6 8 10 12
Time (years)
Of the following equations, which best models the data in the scatterplot?`,
    choices: [
      `y =1.674x2 +19.76x —745.73`,
      `y= —1.674x?—19.76x —745.73`,
      `y=1.674x2 +19.76x + 745.73`,
      `y= —1.674x2+19.76x+745.73`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The data in the scatterplot roughly fall in the shape of a downward-opening parabola; therefore, the coefficient for the x?
term must be negative. Based on the location of the data points, the y-intercept of the parabola should be somewhere between 740 and 760.
Therefore, of the equations given, the best model is y= — 1 674x? +19.76x + 745.73.
Choices A and C are incorrect. The positive coefficient of the x? term means that these equations each define upward-opening parabolas,
whereas a parabola that fits the data in the scatterplot must open downward. Choice B is incorrect because it defines a parabola with a y-
intercept that has a negative y-coordinate, whereas a parabola that fits the data in the scatterplot must have a y-intercept with a positive y-
coordinate.`,
  },
  {
    id: '9d935bd8',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/9d935bd8-1.jpg'],
    prompt: `Percent of Residents Who Earned
a Bachelor's Degree or Higher
State | Percent of residents
State A 21.9%
State B 27.9%
State C 25.9%
State D 19.5%
State E 30.1%
State F | 36.4%
State G 35.5%
A survey was given to residents of all 50 states asking if they had earned a bachelor's degree or higher. The results from 7 of the states are given
in the table above. The median percent of residents who earned a bachelor’s degree or higher for all 50 states was 26.95%. What is the difference
between the median percent of residents who earned a bachelor’s degree or higher for these 7 states and the median for all 50 states?`,
    choices: [
      `0.05%`,
      `0.95%`,
      `1.22%`,
      `7.45%`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. The median of a set of numbers is the middle value of the set values when ordered from least to greatest. If the percents in
the table are ordered from least to greatest, the middle value is 27.9%. The difference between 27.9% and 26.95% is 0.95%.
Choice A is incorrect and may be the result of calculation errors or not finding the median of the data in the table correctly. Choice C is incorrect
and may be the result of finding the mean instead of the median. Choice D is incorrect and may be the result of using the middle value of the
unordered list.`,
  },
  {
    id: 'da978ee6',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/da978ee6-1.jpg'],
    prompt: `A researcher surveyed a random sample of 1,020 people from a certain city to estimate the percentage of people who support a recently
announced proposal. From the survey, the researcher estimated that 86% of people from the city support this proposal, with an associated
margin of error of 2.13%. The researcher repeated the survey with a random sample of people from the city that was double the original sample
size. Assuming the margins of error were calculated in the same way, which of the following is true about the margin of error associated with the
estimate from the larger sample?`,
    choices: [
      `The margin of error is between 2.13% and 3.13%.`,
      `The margin of error is between 4.13% and 5.13%.`,
      `The margin of error is greater than 5.13%.`,
      `The margin of error is less than 2.13%.`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that from the initial survey, the margin of error associated with the estimate was 2.13%. A larger sample size
generally leads to a smaller margin of error. Therefore, assuming the margins of error were calculated in the same way, the margin of error
associated with the estimate from the larger sample is less than 2.13%.
Choice A is incorrect and may result from conceptual errors.
Choice B is incorrect and may result from conceptual errors.
Choice C is incorrect and may result from conceptual errors.`,
  },
  {
    id: '9ba3e283',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/9ba3e283-1.jpg'],
    prompt: `In State X, Mr. Camp's eighth-grade class consisting of 26 students was surveyed and 34.6 percent of the students reported that they had at least
two siblings. The average eighth-grade class size in the state is 26. If the students in Mr. Camp's class are representative of students in the
state’s eighth-grade classes and there are 1,800 eighth-grade classes in the state, which of the following best estimates the number of
eighth-grade students in the state who have fewer than two siblings?`,
    choices: [
      `16,200`,
      `23,400`,
      `30,600`,
      `46,800`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It is given that 34.6% of 26 students in Mr. Camp's class reported that they had at least two siblings. Since 34.6% of 26 is
8.996, there must have been 9 students in the class who reported having at least two siblings and 17 students who reported that they had fewer
than two siblings. It is also given that the average eighth-grade class size in the state is 26 and that Mr. Camp's class is representative of all
eighth-grade classes in the state. This means that in each eighth-grade class in the state there are about 17 students who have fewer than two
siblings. Therefore, the best estimate of the number of eighth-grade students in the state who have fewer than two siblings is 17 x (number of
eighth-grade classes in the state), or 17 x 1,800 = 30,600.
Choice A is incorrect because 16,200 is the best estimate for the number of eighth-grade students in the state who have at least, not fewer than,
two siblings. Choice B is incorrect because 23,400 is half of the estimated total number of eighth-grade students in the state; however, since the
students in Mr. Camp's class are representative of students in the eighth-grade classes in the state and more than half of the students in Mr.
Camp's class have fewer than two siblings, more than half of the students in each eighth-grade class in the state have fewer than two siblings,
too. Choice D is incorrect because 46,800 is the estimated total number of eighth-grade students in the state.`,
  },
  {
    id: '79137c1b',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/79137c1b-1.jpg'],
    prompt: `Size and Sale Price
y of Houses in Town H
¥ 400
Dieseeas
S 300
4 aot _| [eet |
peecaee
= 150
2 50 |__| |
° 0 + ey
0 1 2 3
Size (thousands of square feet)
The scatterplot above shows the size x and the sale price y of 25 houses for sale in Town H. Which of the following could be an equation for a
line of best fit for the data?`,
    choices: [
      `y=200x +100`,
      `y=100x+100`,
      `y=50x +100`,
      `y= 100x`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. From the shape of the cluster of points, the line of best fit should pass roughly through the points a 200) and (2.5350).
Therefore, these two points can be used to find an approximate equation for the line of best fit. The slope of this line of best fit is therefore
Y2-¥1 _ 350-200 ; . 7 . F i
——_ = > 0 100. The equation for the line of best fit, in slope-intercept form, is ¥Y = 100x + D for some value of b. Using
Xo—X4 2.5-1
the point (1,200), 1 can be substituted for x and 200 can be substituted for y: 200 = 100(1) +b, or b = 100. Substituting this value into
the slope-intercept form of the equation gives Y = 100x +100.
Choice A is incorrect. The line defined by y = 200x + 100 passes through the points (4 300) and (2,500), both of which are well above
the cluster of points, so it cannot be a line of best fit. Choice C is incorrect. The line defined by ¥ = 50x + 100 passes through the points
a A 50) and (2,200), both of which lie at the bottom of the cluster of points, so it cannot be a line of best fit. Choice D is incorrect and may
result from correctly calculating the slope of a line of best fit but incorrectly assuming the y-intercept is at (0,0).`,
  },
  {
    id: '54d93874',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/54d93874-1.jpg'],
    prompt: `ia Masses (kilograms)
fnarew] 24 [25 | 36 | a1 | 25 | 27 |
‘wera |x | 91 | 27 [29 | a8 | 28 |
Andrew and Maria each collected six rocks, and the masses of the rocks are shown in the table above. The mean of the masses of the rocks
Maria collected is 0.1 kilogram greater than the mean of the masses of the rocks Andrew collected. What is the value of x ?`,
    correctAnswer: `2.6`,
    rationale: `The correct answer is 2.6. Since the mean of a set of numbers can be found by adding the numbers together and dividing by how many numbers
2.442.54+3.643.142.5+2.7 | 16.8
there are in the set, the mean mass, in kilograms, of the rocks Andrew collected is a = e or 2.8.
Since the mean mass of the rocks Maria collected is 0.1 kilogram greater than the mean mass of rocks Andrew collected, the mean mass of the
rocks Maria collected is 2.8 +0.1 =2.9 kilograms. The value of x can be found by writing an equation for finding the mean:
X+3.142.74+2.9+3.3+2.8 CS
rr = 2.9. Solving this equation gives X = 2.6. Note that 2.6 and 13/5 are examples of ways to enter a
correct answer.`,
  },
  {
    id: 'af142f8d',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/af142f8d-1.jpg'],
    prompt: `| Amount invested | Balance increase

Account A $500 6% annual interest

Account B $1,000 $25 per year

Two investments were made as shown in the table above. The interest in Account A is compounded once per year. Which of the following is true
about the investments?`,
    choices: [
      `Account A always earns more money per year than Account B.`,
      `Account A always earns less money per year than Account B.`,
      `Account A earns more money per year than Account B at first but eventually earns less money per year.`,
      `Account A earns less money per year than Account B at first but eventually earns more money per year.`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. Account A starts with $500 and earns interest at 6% per year, so in the first year Account A earns (500)(0.06) = $30, which is
greater than the $25 that Account B earns that year. Compounding interest can be modeled by an increasing exponential function, so each year
Account A will earn more money than it did the previous year. Therefore, each year Account A earns at least $30 in interest. Since Account B
always earns $25 each year, Account A always earns more money per year than Account B.

Choices B and D are incorrect. Account A earns $30 in the first year, which is greater than the $25 Account B earns in the first year. Therefore,
neither the statement that Account A always earns less money per year than Account B nor the statement that Account A earns less money than
Account B at first can be true. Choice C is incorrect. Since compounding interest can be modeled by an increasing exponential function, each
year Account A will earn more money than it did the previous year. Therefore, Account A always earns at least $30 per year, which is more than
the $25 per year that Account B earns.`,
  },
  {
    id: '20b69297',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['G-MG.2'],
    images: ['/questions/20b69297-1.jpg'],
    prompt: `Anita created a batch of green paint by mixing 2 ounces of blue paint with 3 ounces of yellow paint. She must mix a second batch using the
same ratio of blue and yellow paint as the first batch. If she uses 5 ounces of blue paint for the second batch, how much yellow paint should
Anita use?`,
    choices: [
      `Exactly 5 ounces`,
      `3 ounces more than the amount of yellow paint used in the first batch`,
      `1.5 times the amount of yellow paint used in the first batch`,
      `1.5 times the amount of blue paint used in the second batch`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that Anita used a ratio of 2 ounces of blue paint to 3 ounces of yellow paint for the first batch. For any batch of
3
paint that uses the same ratio, the amount of yellow paint used will be by or 1.5, times the amount of blue paint used in the batch. Therefore,
the amount of yellow paint Anita will use in the second batch will be 1.5 times the amount of blue paint used in the second batch.
Alternate approach: It's given that Anita used a ratio of 2 ounces of blue paint to 3 ounces of yellow paint for the first batch and that she will use
5 ounces of blue paint for the second batch. A proportion can be set up to solve for x, the amount of yellow paint she will use for the second
2/9, ; ; ; 15 a ; ;
batch: 3 = —. Multiplying both sides of this equation by 3 yields 2 = ——, and multiplying both sides of this equation by x yields 2X = 15.
x x

Dividing both sides of this equation by 2 yields X = 7.5. Since Anita will use 7.5 ounces of yellow paint for the second batch, this is

7.5 ; ; ;
> = 1.5 times the amount of blue paint (5 ounces) used in the second batch.
Choices A, B, and C are incorrect and may result from incorrectly interpreting the ratio of blue paint to yellow paint used.`,
  },
  {
    id: '94237701',
    type: 'gridin',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/94237701-1.jpg'],
    prompt: `For a certain computer game, individuals receive an integer score that ranges from 2 through 10. The table below shows the frequency
distribution of the scores of the 9 players in group A and the 11 players in group B.

Score
Frequencies

p2] 1 fo
Ps] 1 | o |
pa | 2 fo
Ps fot ft a4
pe | 3 | 2 |
P7 ] oo fo
pe | oo | 2
pot tft
pio | oo | 2
The median of the scores for group B is how much greater than the median of the scores for group A?`,
    correctAnswer: `1`,
    rationale: `The correct answer is 1. When there are an odd number of values in a data set, the median of the data set is the middle number when the data
values are ordered from least to greatest. The scores for group A, ordered from least to greatest, are 2, 3, 4, 4, 5, 6, 6, 6, and 9. The median of the
scores for group A is therefore 5. The scores for group B, ordered from least to greatest, are 5, 5, 5, 5, 6, 6, 8, 8, 9, 10, and 10. The median of the
scores for group B is therefore 6. The median score for group B is 6 — 5 = 1 more than the median score for group A.`,
  },
  {
    id: '9d95e7ad',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    images: ['/questions/9d95e7ad-1.jpg'],
    prompt: `Total Protein and Total Fat
for Eight Sandwiches

sh a
= 60 se a ee
a
S39 | oe
sox [Te] TT
Zi} 7 [ fT

of [| |

0 10 20 30 40 50
Total protein (grams)
The scatterplot above shows the numbers of grams of both total protein and total fat for eight sandwiches on a restaurant menu. The line of best
fit for the data is also shown. According to the line of best fit, which of the following is closest to the predicted increase in total fat, in grams, for
every increase of 1 gram in total protein?`,
    choices: [
      `2.5`,
      `2.0`,
      `1.5`,
      `1.0`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. The predicted increase in total fat, in grams, for every increase of 1 gram in total protein is represented by the slope of the
line of best fit. Any two points on the line can be used to calculate the slope of the line as the change in total fat over the change in total protein.
For instance, it can be estimated that the points (20,34) and (30,48) are on the line of best fit, and the slope of the line that passes through
48-34 _ 14 ; ; ; ; ;
them is ————— = ——,, or 14. Of the choices given, 1.5 is the closest to the slope of the line of best fit.
30-20 10

Choices A, B, and D are incorrect and may be the result of incorrectly finding ordered pairs that lie on the line of best fit or of incorrectly
calculating the slope.`,
  },
  {
    id: '11b06e35',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['G-MG.2'],
    images: ['/questions/11b06e35-1.jpg'],
    prompt: `The density of a certain solid substance is 813 kilograms per cubic meter. A sample of this substance is in the shape of a cube, where each edge
has a length of 0.60 meters. To the nearest whole number, what is the mass, in kilograms, of this sample?`,
    choices: [
      `176`,
      `488`,
      `1,355`,
      `3,764`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that the sample is in the shape of a cube with edge lengths of 0.60 meters. Therefore, the volume of the sample is
0.60°, or 0.216, cubic meters. It's also given that the sample has a density of 813 kilograms per 1 cubic meter. Therefore, the mass of this
sample is (0.216 cubic meters) (ee ), or 175.608 kilograms. Rounding this mass to the nearest whole number gives 176 kilograms.
Therefore, to the nearest whole number, the mass, in kilograms, of this sample is 176.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'cf2be18d',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['S-ID.3'],
    images: ['/questions/cf2be18d-1.jpg'],
    prompt: `a, 26, 29, b, 31, 47,

For the given data set, the data values are listed in ascending order, where a, b, and care constants. For this data set, the mean is 36, the median
is 29, and the range is 72. What is the value of c?`,
    choices: [
      `54`,
      `72`,
      `81`,
      `98`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It's given that the data set containing a, 26, 29, b, 31, 47, and cis listed in ascending order and has a mean of 36, a median
of 29, and a range of 72. Since there are 7 values in the given data set, it follows that the median is the value in the fourth position. It's given that
bis in the fourth position in the given data set, so it follows that b = 29. Since the mean of the data set is 36, it follows that
Lerner por err arte) = 36. Multiplying both sides of this equation by 7 yields a + 26 + 29 + 29+ 31 + 47+ c = 252, which is equivalent
toa+c+ 162 = 252. Subtracting 162 from both sides of this equation yields a + c= 90. The range is the difference between the greatest
and least values in a data set. Since c is the greatest value and a is the least value in the given data set, it follows that c— a = 72, or —a+c
= 72. Adding the equations a + c = 90 and —a + c= 72 yields 2c = 162. Dividing both sides of this equation by 2 yields c = 81.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'd6456c7a',
    type: 'mcq',
    topic: 'data-analysis',
    difficulty: 'hard',
    standardIds: ['G-MG.2'],
    images: ['/questions/d6456c7a-1.jpg'],
    prompt: `A certain park has an area of 11,863,808 square yards. What is the area, in square miles, of this park? (1 mile = 1,760 yards)`,
    choices: [
      `1.96`,
      `3.83`,
      `3,444.39`,
      `6,740.8`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Since 1 mile is equal to 1,760 yards, 1 square mile is equal to 1,760, or 3,097,600, square yards. It's given that the park
has an area of 11,863,808 square yards. Therefore, the park has an area of (11,863,808 square yards) (sare) or ar a0o.
square miles. Thus, the area, in square miles, of the park is 3.83.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect. This is the square root of the area of the park in square yards, not the area of the park in square miles.
Choice D is incorrect and may result from converting 11,863,808 yards to miles, rather than converting 11,863,808 square yards to square
miles.`,
  },
  {
    id: '2c3aefc9',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/2c3aefc9-1.jpg'],
    prompt: `Q R
P Ss
Note: Figure not drawn to scale.
In rectangle PQRS, the length of line segment QS is \\/ 2,344 and the length of side PS'is 8 more than the length of side R.S. What is the
length of side QR?`,
    correctAnswer: `38`,
    rationale: `The correct answer is 38. It's given that in rectangle PQRS, the length of side PS is 8 more than the length of side RS. In a rectangle, opposite
sides are congruent. Since side Q Ris opposite side PS, it follows that side Q Ris congruent to side PS. Thus, the length of side QR is 8 more
than the length of side RS. Let x represent the length of side RS. It follows that the length of side QR is represented by the expression x + 8.
Since all angles in a rectangle are right angles, angle F is a right angle. It follows that side QR, side RS, and line segment QS form a right
triangle, where line segment QS is the hypotenuse and sides QR and RS are the legs. It's given that the length of line segment QS is \\/ 2,344.
By the Pythagorean theorem, if a right triangle has a hypotenuse with length c and legs with lengths a and b, then a” + b? = c”. Substituting z
2

for a, x + 8 for b, and \\/2,344 for cin this equation yields x? + (a + 8)? = (Vv 2,344) ort? + (a +8)” = 2,344. Expanding the left-hand
side of this equation yields x” + x? + 16x + 64 = 2,344, or 2a? + 16x + 64 = 2,344. Dividing both sides of this equation by 2 yields x?
+ 8x + 32 = 1,172. To complete the square, subtracting 16 from both sides of this equation yields a? + 82 + 16 = 1,156. Since the left-
hand side of this equation is a perfect square trinomial, it follows that x2 + 82 + 16 = 1,156 is equivalent to (a+ 4)? = 1,156. Taking the
positive square root of both sides of this equation yields x + 4 = 34. Subtracting 4 from both sides of this equation yields x = 30. Since the
length of side QR is represented by the expression x + 8, it follows that the length of side QR is 30 + 8, or 38.`,
  },
  {
    id: 'e10d8313',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/e10d8313-1.jpg'],
    prompt: `PQ R S T OV
W
x
U
Note: Figure not drawn to scale.
In the figure shown, points Q, R, S, and T lie on line segment PV, and line segment RU intersects line segment SX at point W. The measure
of ZSQX is 48°, the measure of ZS.XQ is 86°, the measure of ZSWU is 85°, and the measure of ZVTU is 162°. What is the measure, in
degrees, of ZTU R?`,
    correctAnswer: `123`,
    rationale: `The correct answer is 123. The triangle angle sum theorem states that the sum of the measures of the interior angles of a triangle is
180 degrees. It's given that the measure of 7.SQ.X is 48° and the measure of 7S.XQ is 86°. Since points S, Q, and X form a triangle, it
follows from the triangle angle sum theorem that the measure, in degrees, of ZQS.X is 180 — 48 — 86, or 46. It's also given that the measure
of ZSWU is 85°. Since ZSWU and Z,SW R are supplementary angles, the sum of their measures is 180 degrees. It follows that the
measure, in degrees, of 7SW R is 180 — 85, or 95. Since points R, S, and W form a triangle, and ZRSW is the same angle as ZQSX, it
follows from the triangle angle sum theorem that the measure, in degrees, of ZW RS is 180 — 46 — 95, or 39. It's given that the measure of
ZVTU is 162°. Since ZVTU and ZSTU are supplementary angles, the sum of their measures is 180 degrees. It follows that the measure, in
degrees, of ZSTU is 180 — 162, or 18. Since points R, T, and U form a triangle, and ZU RT is the same angle as ZW RS, it follows from the
triangle angle sum theorem that the measure, in degrees, of 7TU R is 180 — 39 — 18, or 123.`,
  },
  {
    id: 'f88f27e5',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/f88f27e5-1.jpg'],
    prompt: `Intersecting lines r, s, and t are shown below.
106°
x
t
What is the value of x ?`,
    correctAnswer: `97`,
    rationale: `The correct answer is 97. The intersecting lines form a triangle, and the angle with measure of X° is an exterior angle of this triangle. The
measure of an exterior angle of a triangle is equal to the sum of the measures of the two nonadjacent interior angles of the triangle. One of these
angles has measure of 23° and the other, which is supplementary to the angle with measure 106°, has measure of 180° —-106° = 74°.
Therefore, the value of xis 23+ /4=9/7.`,
  },
  {
    id: '947a3cde',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/947a3cde-1.jpg'],
    prompt: `N Q
M L-— TM| R
In the figure above, (/Q and IVR intersect at point P WP = QP, and MMP = PR. what is the measure, in degrees, of Z Q//R ? (Disregard
the degree symbol when gridding your answer.)`,
    correctAnswer: `30`,
    rationale: `The correct answer is 30. It is given that the measure of Z QPR is 60°. Angle MPR and Z QPR are collinear and therefore are
supplementary angles. This means that the sum of the two angle measures is 180°, and so the measure of Z MPR is 120°. The sum of
the angles in a triangle is 180°. Subtracting the measure of Z MPR from 180° yields the sum of the other angles in the triangle MPR.
Since 180 — 120 = 60, the sum of the measures of Z QR and ZNRM is 60°. Itis given that MP = PR, so it follows that triangle
MPR is isosceles. Therefore 7 Q/MR and ZNRIM must be congruent. Since the sum of the measure of these two angles is 60°, it follows
that the measure of each angle is 30°.
An alternate approach would be to use the exterior angle theorem, noting that the measure of QPR is equal to the sum of the measures of
ZQMR and ZNRM. Since both angles are equal, each of them has a measure of 30°.`,
  },
  {
    id: 'deff8a2f',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/deff8a2f-1.jpg'],
    prompt: `The circumference of the base of a right circular cylinder is 207 meters, and the height of the cylinder is 6 meters. What is the volume, in cubic
meters, of the cylinder?`,
    choices: [
      `607`,
      `1207`,
      `6007`,
      `2,4007`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. The volume, V, of a right circular cylinder is given by the formula V = mr7h, where ris the radius of the base of the cylinder
and his the height of the cylinder. It's given that a right circular cylinder has a height of 6 meters. Therefore, h = 6. It's also given that the right
circular cylinder has a base with a circumference of 20 meters. The circumference, C, of a circle is given by C' = 27r, where r is the radius of
the circle. Substituting 20z for C’ in the formula C = 2zr yields 207 = 2zr. Dividing each side of this equation by 27 yields 10 = r.
Substituting 10 for r and 6 for h in the formula V = mr?h yields V = a(10)*(6), or V = 6007. Therefore, the volume, in cubic meters, of the
cylinder is 6007.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect. This is the lateral surface area, not the volume, of the cylinder.
Choice D is incorrect. This is the result of using the diameter, not the radius, for the value of r in the formula V = arh,`,
  },
  {
    id: '1fe41c6b',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-MG.1', 'G-SRT.1'],
    images: ['/questions/1fe41c6b-1.jpg'],
    prompt: `The table gives the areas and perimeters of two similar rectangles, where n is a constant.
Area (square Perimeter
inches) (inches)
What is the value of 1?`,
    choices: [
      `2,100`,
      `1,680`,
      `840`,
      `420`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that rectangle A and rectangle B are similar. Therefore, there is a positive constant k such that the length of each
side of rectangle B is k times the length of the corresponding side of rectangle A and the area of rectangle B is k? times the area of rectangle A.
It's also given that the area of rectangle A is 630 square inches and that the area of rectangle B is 2,520 square inches. It follows that 2,520
= 630k?. Dividing both sides of this equation by 630 yields 4 = k?, or k? = 4. Taking the positive square root of each side of this equation
yields k = 2. Therefore, the length of each side of rectangle B is 2 times the length of the corresponding side of rectangle A. It follows that the
perimeter of rectangle B is 2 times the perimeter of rectangle A. Since the perimeter of rectangle A is 210 inches, the perimeter of rectangle B is
2(210), or 420, inches. Therefore, n = 420.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from using the area scale factor instead of the side length scale factor.`,
  },
  {
    id: '27d075d8',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/27d075d8-1.jpg'],
    prompt: `For two acute angles, 7Q and ZR, cos (Q) = sin (R). The measures, in degrees, of Q and ZR are x + 52 and 4a + 13, respectively. What
is the value of 2?`,
    choices: [
      `5`,
      `13`,
      `23`,
      `38`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that for two acute angles, 7Q and 7R, cos(Q) = sin(R). For two acute angles, if the sine of one angle is equal
to the cosine of the other, the angles are complementary. Therefore, the sum of the measures, in degrees, of ZQ and Z Ris 90. It's given that
the measures, in degrees, of ZQ and ZRare x + 52 and 4x + 13, respectively. Therefore, (x +52) + (4x + 13) = 90. Combining like
terms in this equation yields 5a + 65 = 90. Subtracting 65 from each side of this equation results in 52 = 25. Dividing each side of this
equation by 5 yields x = 5.
Choice B is incorrect. This would be the value of x if 7@ and ZR were congruent rather than complementary.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '1dc7e423',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/1dc7e423-1.jpg'],
    prompt: `In triangle ABC, the measure of angle A is 52° and AC' = 30. In triangle PQ R, the measure of angle P is 52° and PR = 120. Which
additional piece of information is sufficient to prove that triangle ABC is similar to triangle PQ. R?`,
    choices: [
      `AB = 50 and PQ = 50.`,
      `AB = 50 and QR = 200.`,
      `The measures of angle Band angle R are 32° and 96°, respectively.`,
      `The measures of angle B and angle Q are 52° and 32°, respectively.`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It's given that the measure of angle A is 52° and the measure of angle Pis 52°. Therefore, angle A is congruent to angle P.
Choice C states that the measures of angle B and angle R are 32° and 96°, respectively. The triangle sum theorem states that the measures of
the angles in a triangle sum to 180°. In triangle ABC, if the measure of angle B is 32°, it follows that the measure of angle Cis (180 — (52
+ 32))°, or 96°. In triangle PQR, if the measure of angle Ris 96°, it follows that the measure of angle Q is (180 — (52 + 96))°, or 32°.
Therefore, in triangles ABC and PQR, angle Bis congruent to angle Q, and angle C is congruent to angle R. If two triangles have three pairs
of congruent angles, then the triangles are similar. Therefore, the additional piece of information that is sufficient to prove that triangle ABC is
similar to triangle PQ R is that the measures of angle B and angle R are 32° and 96°, respectively.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect. If the measure of angle Bis 52°, it follows that the measure of angle C is (180 — (52 + 52))°, or 76°. If the measure of
angle Q is 32°, which isn’t equal to any angle measure in triangle A BC, the triangles can’t be similar.`,
  },
  {
    id: 'bd87bc09',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/bd87bc09-1.jpg'],
    prompt: `B

/

A c
- 5 =F

Triangle ABC above is a right triangle, and sin(B) = 3° What is the length of side BC?`,
    correctAnswer: `24`,
    rationale: `The correct answer is 24. The sine of an acute angle in a right triangle is equal to the ratio of the length of the side opposite the angle to the
length of the hypotenuse. In the triangle shown, the sine of angle B, or sin(B), is equal to the ratio of the length of side AC to the length of side
aa ; Fa. - 5 5 AB _ ; ; ;
AB. It's given that the length of side AB is 26 and that sin(B) = 73° Therefore, 73 = 6 Multiplying both sides of this equation by
26 yields AC = 10.
By the Pythagorean Theorem, the relationship between the lengths of the sides of triangle ABC is as follows: 262 =1 0? + BC, or
676=100+ BC?. Subtracting 100 from both sides of 676 = 100+ BC? yields 576 = BC2. Taking the square root of both sides of
576 = BC? yields 24 = BC.`,
  },
  {
    id: 'f7dbde16',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/f7dbde16-1.jpg'],
    prompt: `In triangles LM N and RST, angles L and Reach have measure 60°, LN = 10, and RT’ = 30. Which additional piece of information is
sufficient to prove that triangle [MN is similar to triangle RST?`,
    choices: [
      `MN =T7and ST =7`,
      `MN = 7and ST = 21`,
      `The measures of angles M and S'are 70° and 60°, respectively.`,
      `The measures of angles M and T are 70° and 50°, respectively.`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. Two triangles are similar if they have three pairs of congruent corresponding angles. It's given that angles L and R each
measure 60°, and so these corresponding angles are congruent. If angle 1/ is 70°, then angle NV must be 50° so that the sum of the angles in
triangle LM N is 180°. If angle T is 50°, then angle S must be 70° so that the sum of the angles in triangle RST is 180°. Therefore, if the
measures of angles M and T are 70° and 50°, respectively, then corresponding angles M and S are both 70°, and corresponding angles NV and
T are both 50°. It follows that triangles LM N and RST have three pairs of congruent corresponding angles, and so the triangles are similar.
Therefore, the additional piece of information that is sufficient to prove that triangle LM N is similar to triangle RST is that the measures of
angles M and T are 70° and 50°, respectively.
Choice A is incorrect. If the measures of two sides in one triangle are proportional to the corresponding sides in another triangle and the included
angles are congruent, then the triangles are similar. However, the two sides given are not proportional and the angle given is not included by the
given sides.
Choice B is incorrect. If the measures of two sides in one triangle are proportional to the corresponding sides in another triangle and the included
angles are congruent, then the triangles are similar. However, the angle given is not included between the proportional sides.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '1429dcdf',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/1429dcdf-1.jpg'],
    prompt: `Note: Figure not drawn to scale.

In the triangle shown, what is the value of sin 2°?`,
    correctAnswer: `6956,.6957,16/23`,
    rationale: `The correct answer is 3. In a right triangle, the sine of an acute angle is defined as the ratio of the length of the side opposite the angle to the
length of the hypotenuse. In the triangle shown, the length of the side opposite the angle with measure x° is 16 units and the length of the
hypotenuse is 23 units. Therefore, the value of sin x° is 3. Note that 16/23, .6956, .6957, 0.695, and 0.696 are examples of ways to enter a
correct answer.`,
  },
  {
    id: 'c4a9c94d',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/c4a9c94d-1.jpg'],
    prompt: `B
—-—
A C
Note: Figure not drawn to scale.
In the figure, AD and BC intersect at point D. If the length of BD is 5 and the tangent of angle CAD is 1.3, what is the length of AD?`,
    correctAnswer: `6.5,13/2`,
    rationale: `The correct answer is 6.5. The figure shows that A BAC is a right triangle. In the figure, AD is perpendicular to BC, which forms two
additional right triangles: A BDA and AADC. If two pairs of corresponding angles in two triangles are congruent, then the triangles are
similar. A BDA shares angle Bwith A BAC and A ADC shares angle C' with A BAC. Therefore, the figure contains three similar right
triangles: ABAC, ABDA, and AADC. In similar triangles, the tangents of corresponding angles are equivalent. It's given that the tangent of
angle CADis 1.3. Since angle CAD in AADC corresponds to angle ABD in ABDA, it follows that the tangent of angle ABD is also 1.3.
The tangent of an acute angle in a right triangle is equal to the length of the leg opposite the angle divided by the length of the leg adjacent to the
angle. Therefore, tan ABD = Ap. It's given that the length of BD is 5. Substituting 5 for BD and 1.3 for tan ABD in the equation
tan ABD= 4p yields 1.3 = AD Multiplying both sides of this equation by 5 yields 6.5 = AD. Therefore, the length of AD is 6.5. Note
that 6.5 and 13/2 are examples of ways to enter a correct answer.`,
  },
  {
    id: '4c95c7d4',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/4c95c7d4-1.jpg'],
    prompt: `Agraphic designer is creating a logo for a company. The logo is shown in the figure above. The logo is in the shape of a trapezoid and consists
of three congruent equilateral triangles. If the perimeter of the logo is 20 centimeters, what is the combined area of the shaded regions, in square
centimeters, of the logo?`,
    choices: [
      `2/3`,
      `4/3`,
      `83`,
      `16`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It's given that the logo is in the shape of a trapezoid that consists of three congruent equilateral triangles, and that the
perimeter of the trapezoid is 20 centimeters (cm). Since the perimeter of the trapezoid is the sum of the lengths of 5 of the sides of the triangles,
20
the length of each side of an equilateral triangle is a = 4 CM. Dividing up one equilateral triangle into two right triangles yields a pair of
congruent 30°-60°-90° triangles. The shorter leg of each right triangle is half the length of the side of an equilateral triangle, or 2 cm. Using the
Pythagorean Theorem, a + b? = ce, the height of the equilateral triangle can be found. Substituting @ = 2 and C = 4 and solving for b yields
1
Vv 42 22 =,4/ 12 =2,/ 3 cm. The area of one equilateral triangle is > bh. where ) = 2 and h = 2./ 3. Therefore, the area of one
1
equilateral triangle is 5 lev 3)= 4/3 cm?. The shaded area consists of two such triangles, so its area is (2)(4)./ 3 =8/3 cm?.
; ; _ I ;

Alternate approach: The area of a trapezoid can be found by evaluating the expression > bh + bo)h, where Djis the length of one base, bo
is the length of the other base, and h is the height of the trapezoid. Substituting by =8, Do = 4, and h = 2.,/ 3 yields the expression

1 1
78 + 4)(2,/ 3 ), or rae 2)(2/ 3 ), which gives an area of 12,/ 3 cm? for the trapezoid. Since two-thirds of the trapezoid is shaded, the

2

area of the shaded region is 3 x12./3 =8/3.

Choice A is incorrect. This is the height of the trapezoid. Choice B is incorrect. This is the area of one of the equilateral triangles, not two. Choice
D is incorrect and may result from using a height of 4 for each triangle rather than the height of 2,/ 3.`,
  },
  {
    id: 'f389569d',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/f389569d-1.jpg'],
    prompt: `What is the perimeter of an equilateral triangle with a height of 39\\/3?`,
    choices: [
      `117`,
      `117V3`,
      `234`,
      `1,521V3`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It’s given that the equilateral triangle has a height of 39,/3. In equilateral triangles, all three angles have a measure of 60°
and the height is equal to the length of an altitude from one vertex to the midpoint of the side across from the vertex. Thus, an altitude in this
equilateral triangle has a length of 39/3. The altitude divides the equilateral triangle into two congruent 30-60-90 right triangles, where the
altitude is the side across from the 60° angle in each 30-60-90 right triangle. Since the altitude has a length of 393, it follows from the
properties of 30-60-90 right triangles that the side across from each 30° angle has a length of 39 and each hypotenuse has a length of 2(39), or
78. Therefore, each side of the equilateral triangle has a length of 78. In equilateral triangles, all three sides have equal length. Therefore, the
perimeter of this equilateral triangle is 78 + 78 + 78, or 234.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'e3158182',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/e3158182-1.jpg'],
    prompt: `Acute angle P has a measure of p radians, and acute angle T has a measure of t radians. The function gis defined by g(x) = p(8)” + 6t. If
sin p = cost, which of the following represents the value g(0) in terms of t?`,
    choices: [
      `6t+7`,
      `6t`,
      `ot+a`,
      `5¢+ 5`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that acute angle P has a measure of p radians and that acute angle T has a measure of t radians. If sin p = cost,
it follows that p+ t= 4, or p= 4 —t. It's also given that function gis defined by g(x) = p(8)” + 6t. To determine the value of g(0) in
terms of ¢, substituting 0 for and 5 — t for pin the equation g(x) = p(8)” + 6t yields 9(0) = (¢-2#) (8)° + 6¢, or g(0) = (¥-4)(1)
+ 6t. This is equivalent to g(0) =F —t+t 6t,or g(0) = 5t+ J. Therefore, 5t + > represents the value of g(0) in terms of t.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '740bf79f',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/740bf79f-1.jpg'],
    prompt: `N

NX
M o FB
In the figure above, what is the length of VQ?`,
    choices: [
      `2.2`,
      `2.3`,
      `2.4`,
      `2.5`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. First, |/P is the hypotenuse of right AA MNP, whose legs have lengths 3 and 4. Therefore, (MP)? = 3? + 42 so
(MP)? = 25 and IMP =5. Second, because Z MNP corresponds to Z VOP and because Z MPN corresponds to ZVPQ,

a ; a a ; NQ _NP | ;
L\\MNP is similar to A NQP.. The ratio of corresponding sides of similar triangles is constant, so TIN = TP Since MP =5 and it’s
NQ_ 4 12

given that MN = 3 and NP =4, 3 = 5. Solving for NQ results in NQ= 3" or 2.4.
Choices A, B, and D are incorrect and may result from setting up incorrect ratios.`,
  },
  {
    id: '179edb12',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/179edb12-1.jpg'],
    prompt: `Aright circular cone has a height of 22 centimeters (cm) and a base with a diameter of 18 cm. The volume of this cone is nz cm. What is
the value of n?`,
    correctAnswer: `594`,
    rationale: `The correct answer is 594. It's given that the right circular cone has a height of 22 cm anda base with a diameter of 18 cm. Since the diameter
of the base of the cone is 18 cm, the radius of the base is 9 cm. The volume V, in cm}, of a right circular cone can be found using the formula
V= $7r-h, where his the height, in cm, of the cone and r is the radius, in cm, of the base of the cone. Substituting 22 for h and 9 for rin this
formula yields V = 4n(9)? (22), or V = 5947. Therefore, the volume of the cone is 5947 cm®. It's given that the volume of the cone is
nm cm’. Therefore, the value of nis 594.`,
  },
  {
    id: '55bb437a',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/55bb437a-1.jpg'],
    prompt: `B
\\.
A Cc 3
In the figure above, tan B = 1. if BC = 15 and DA = 4, what is the length of DE ?`,
    correctAnswer: `6`,
    rationale: `3
The correct answer is 6. Since tan B = 7a L\\ABC and ADBE are both similar to 3-4-5 triangles. This means that they are both similar
to the right triangle with sides of lengths 3, 4, and 5. Since BC = 15, which is 3 times as long as the hypotenuse of the 3-4-5 triangle, the
similarity ratio of A ABC to the 3-4-5 triangle is 3:1. Therefore, the length of AC (the side opposite to ZB) is 33 =9Q, and the length of
AB (the side adjacent to ZB) is 4X3 =12 Itis also given that DA = 4. Since AB = DA + DB and AB = 12 it follows that
DB = 8, which means that the similarity ratio of ZA DBE to the 3-45 triangle is 2:1 (DB is the side adjacent to ZB). Therefore, the length
of DE, whichis the side opposite to ZB, is3x2=6.`,
  },
  {
    id: 'fecc446d',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/fecc446d-1.jpg'],
    prompt: `Aline intersects two parallel lines, forming four acute angles and four obtuse angles. The measure of one of these eight angles is (7z — 250)°.

The sum of the measures of four of the eight angles is k°. Which of the following could NOT be equivalent to k, for all values of x?`,
    choices: [
      `—14x + 1,540`,
      `14% — 320`,
      `—28x + 1,720`,
      `360`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that a line intersects two parallel lines, forming four acute angles and four obtuse angles. Since there are two

parallel lines intersected by a transversal, all four acute angles have the same measure and all four obtuse angles have the same measure.

Additionally, each acute angle is supplementary to each obtuse angle. It's given that the measure of one of these eight angles is (72 — 250)°. It

follows that a supplementary angle has measure (180 — (7x — 250))°, or (—7x + 430)°. It's also given that the sum of the measures of four

of the eight angles is k°. It follows that the possible values of k are 4(7a% — 250); (7x — 250) + 3(—7x + 430); 2(7x — 250) + 2(—7x

+ 430); 3(7 — 250) + (—7x + 430); and 4(—72 + 430). These values are equivalent to 282 — 1,000; —14% + 1,040; 360; 142 — 320;

and —28z + 1,720, respectively. It follows that of the given choices, only —14a + 1,540 could NOT be equivalent to k, for all values of 2.

Choice B is incorrect. This is the sum of three angles with measure (7x — 250)° and one angle with measure (—7z + 430)°.

Choice C is incorrect. This is the sum of four angles with measure (—7zx + 430)°.

Choice D is incorrect. This is the sum of two angles with measure (7x _ 250)° and two angles with measure (-Ta + 430)°.`,
  },
  {
    id: 'bd7f6e30',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/bd7f6e30-1.jpg'],
    prompt: `Ss

>
Ry U
In the figure above, RT = TU. what is the value of x ?`,
    choices: [
      `72`,
      `66`,
      `64`,
      `58`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. Since RT = TU, it follows that A RTU is an isosceles triangle with base RU. Therefore, Z 7 RU and Z TUR are the
base angles of an isosceles triangle and are congruent. Let the measures of both Z TRU and Z TUR be f°. According to the triangle sum
theorem, the sum of the measures of the three angles of a triangle is 180°. Therefore, 11 4°+2t° =1 80°, sot =33.
Note that Z TUR is the same angle as Z SUV. Thus, the measure of Z SUV is 33°. According to the triangle exterior angle theorem, an
external angle of a triangle is equal to the sum of the opposite interior angles. Therefore, xis equal to the sum of the measures of Z VSU
and Z SUV; that is, 31° +33° =64°. Thus, the value of xis 64.
Choice B is incorrect. This is the measure of Z STR, but Z STR is not congruent to Z SVR. Choices A and D are incorrect and may result
from a calculation error.`,
  },
  {
    id: '6708546e',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/6708546e-1.jpg'],
    prompt: `Parallelogram ABC Dis similar to parallelogram PQ RS. The length of each side of parallelogram PQ RS is 2 times the length of its
corresponding side of parallelogram ABCD. The area of parallelogram ABC'D is 5 square centimeters. What is the area, in square
centimeters, of parallelogram PQ RS?`,
    choices: [
      `7`,
      `10`,
      `c. 20`,
      `25`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It’s given that parallelogram ABCD is similar to parallelogram PQ RS. When two parallelograms are similar, if the scale
factor between their corresponding side lengths is k, the scale factor between their areas is k. It's given that the length of each side of
parallelogram PQRS is 2 times the length of its corresponding side of parallelogram ABCD, so the scale factor between their corresponding
side lengths is 2. It follows that the scale factor between their areas is 22, or 4. It’s given that the area, in square centimeters, of parallelogram
ABCDis 5. It follows that the area, in square centimeters, of parallelogram PQ RS is 5(4), or 20.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '98e02472',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/98e02472-1.jpg'],
    prompt: `In right triangle XY Z, angles X and Z are acute angles. Point R lies on XZ such that Y Ris perpendicular to XZ. The measure of ZX ZY is
a®, the measure of 7XY Ris b°, and the length of XY is 19. If sin a°= 3, what is the value of tan b°?`,
    correctAnswer: `2.4,12/5`,
    rationale: `The correct answer is 2. It's given that in right triangle XY Z, ZX and ZZ are acute angles. It follows that ZY is a right angle. It's given that
point R lies on XZ such that Y Ris perpendicular to XZ. Since ZY isa right angle and is comprised of ZXY R and ZZYR, it follows that
the sum of the measures of ZX YR and ZZY R is 90°. It's given that the measure of ZXY Ris b°. It follows that the measure of 7ZZY Ris
(90 — b)°. Since ¥Y Ris perpendicular to XZ, it follows that ZX RY and ZZRY are right angles. It follows that AX RY and AZRY are right
triangles. It's given that the measure of 7X ZY is a°. Because the sum of the measures of the interior angles of a triangle is 180°, it follows that
the measures of ZZRY, ZX ZY, and ZZY Rhave a sum of 180°. Since the measure of ZZ RY is 90°, the measure of ZY ZR is a®, and the
measure of ZZY R is (90 — b)°, it follows that 90 + a+ 90 — b= 180, or a — b+ 180 = 180. Subtracting 180 from both sides of this
equation yields a — b= 0. Adding b to both sides of this equation yields a = b. It's given that sin a°= +. Since a = 8, it follows that sin b°
= 3. In a right triangle, the sine of an acute angle is the ratio of the length of the leg opposite the angle to the length of the hypotenuse. It
follows that, for a positive constant k, 12k represents the length of the leg opposite 7X Y R and 13k represents the length of the hypotenuse of
AX RY. The Pythagorean theorem states that in a right triangle, the square of the length of the hypotenuse is equal to the sum of the squares
of the lengths of the other two sides. Let nk represent the length of the leg adjacent to ZXY R.. It follows that (13k)? = (12k)? + (nk)?, or
169k? = 144k? + n?k?. Subtracting 144k? from both sides of this equation yields 25k? = n?k?. Taking the positive square root of both sides
of this equation yields 5k = nk. Therefore, the length of the leg adjacent to ZX Y Ris 5k. In a right triangle, the tangent of an acute angle is the
ratio of the length of the leg opposite the angle to the length of the leg adjacent to the angle. It follows that tan b°= BE, or tan b°= 2. Note
that 12/5 and 2.4 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'e6c557f9',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-MG.1', 'G-SRT.1'],
    images: ['/questions/e6c557f9-1.jpg'],
    prompt: `The edge length, in inches, of cube Y is 4 the edge length, in inches, of cube X. The surface area, in square inches, of cube Y is n times the
surface area, in square inches, of cube X. What is the value of n?`,
    choices: [
      `7,744
27`,
      `3,872
3`,
      `c. ae
9`,
      `ua`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. Since all cubes are similar to each other, cube X and cube Y are similar figures. In similar figures, if lengths differ by a scale
factor of k, then areas differ by a scale factor of k”. It's given that the edge length, in inches, of cube Y is 4 the edge length, in inches, of cube X.
It follows that the surface area, in square inches, of cube Y is (2), or aa times the surface area, in square inches, of cube X. Therefore, the
; 9 ,
value of nis Tn:
Alternate approach: The surface area of a cube is 6s”, where s is the edge length. Let x represent the edge length, in inches, of cube X.
Substituting x for s in 6s” yields 6x”. Therefore, the surface area, in square inches, of cube X can be expressed as 62”. It's given that the edge
length, in inches, of cube Y is 4 the edge length, in inches, of cube X. Therefore, the edge length, in inches, of cube Y can be expressed as
(4)2 or 32. Substituting 32 for sin 682 yields 6(22)’, which is equivalent to 6 (fez): or pica Therefore, the surface area, in square
inches, of cube Y can be expressed as Piet It's given that the surface area, in square inches, of cube Y is n times the surface area, in square
inches, of cube X. It follows that pices = n(6x?). Dividing both sides of this equation by 6x” yields ey = n, which is equivalent to
gt =n,or aa = n. Therefore, the value of n is a:
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '568d66a7',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/568d66a7-1.jpg'],
    prompt: `An isosceles right triangle has a perimeter of 94 + 94,/2 inches. What is the length, in inches, of one leg of this triangle?`,
    choices: [
      `47`,
      `47/2`,
      `c. 94`,
      `94/2`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It's given that the right triangle is isosceles. In an isosceles right triangle, the two legs have equal lengths, and the length of
the hypotenuse is /2 times the length of one of the legs. Let 7 represent the length, in inches, of each leg of the isosceles right triangle. It
follows that the length of the hypotenuse is CV/2 inches. The perimeter of a figure is the sum of the lengths of the sides of the figure. Therefore,
the perimeter of the isosceles right triangle is 7 + £ + 2/2 inches. It's given that the perimeter of the triangle is 94 + 94/2 inches. It follows
that 2+ 2+ 2/2 = 94+ 94/2. Factoring the left-hand side of this equation yields (1 +1+4+ V2)¢ = 94 + 94,/2, or (2 + v2)¢ = 94
+ 94/2. Dividing both sides of this equation by 2 + /2 yields 7 = re Rationalizing the denominator of the right-hand side of this
_ 94+94,/2) (2-2
equation by multiplying the right-hand side of the equation by 22 yields 7 = aa seeing the distributive property to the
F ae F F a __ 188—94,/2+4188/2-94V4 FL: F — 942
numerator and to the denominator of the right-hand side of this equation yields 2 = TL VataJa_vt . This is equivalent to 7 =*, or
C= 47/2. Therefore, the length, in inches, of one leg of the isosceles right triangle is 47/2.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect. This is the length, in inches, of the hypotenuse.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '322a6dfe',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/322a6dfe-1.jpg'],
    prompt: `Quadrilaterals PQRS and W XY Z are similar, where P, Q, and R correspond to W, X, and Y, respectively. The measure of 7S’ is 135°,
PS = 45,and WZ = 9. What is the measure of 7 Z?`,
    choices: [
      `5°`,
      `27°`,
      `45°`,
      `135°`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. Corresponding angles in similar figures have equal measure. It's given that quadrilaterals PQRS and WXY Z are similar
and that P, Q, and R correspond to W, X, and Y. It follows that 7S corresponds to ZZ. It's also given that the measure of 7S is 135°.
Therefore, the measure of ZZ is 135°.
Choice A is incorrect and may result from conceptual errors.
Choice B is incorrect and may result from conceptual errors.
Choice C is incorrect. This is the supplement of the measure of ZZ, not the measure of 7Z.`,
  },
  {
    id: '5b2b8866',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/5b2b8866-1.jpg'],
    prompt: `A rectangular poster has an area of 360 square inches. A copy of the poster is made in which the length and width of the original poster are each
increased by 20%. What is the area of the copy, in square inches?`,
    correctAnswer: `2592/5,518.4`,
    rationale: `The correct answer is 518.4. It's given that the area of the original poster is 360 square inches. Let @ represent the length, in inches, of the
original poster, and let w represent the width, in inches, of the original poster. Since the area of a rectangle is equal to its length times its width, it
follows that 360 = @w. It's also given that a copy of the poster is made in which the length and width of the original poster are each increased
by 20%. It follows that the length of the copy is the length of the original poster plus 20% of the length of the original poster, which is equivalent
to?+ ae inches. This length can be rewritten as 7 + 0.27 inches, or 1.27 inches. Similarly, the width of the copy is the width of the original
poster plus 20% of the width of the original poster, which is equivalent to w + aw inches. This width can be rewritten as w + 0.2w inches, or
1.2w inches. Since the area of a rectangle is equal to its length times its width, it follows that the area, in square inches, of the copy is equal to
(1.22) (1.2w), which can be rewritten as (1.2)(1.2)(fw). Since 360 = Zw, the area, in square inches, of the copy can be found by substituting
360 for Zw in the expression (1.2)(1.2)(@w), which yields (1.2)(1.2)(360), or 518.4. Therefore, the area of the copy, in square inches, is
518.4.`,
  },
  {
    id: 'dc71597b',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-MG.1', 'G-SRT.1'],
    images: ['/questions/dc71597b-1.jpg'],
    prompt: `1
Aright circular cone has a volume of 3 JT cubic feet and a height of 9 feet. What is the radius, in feet, of the base of the cone?`,
    choices: [
      `S
3
1`,
      `——
V3`,
      `V/3`,
      `3`,
    ],
    answerIndex: 0,
    rationale: `1
Choice A is correct. The equation for the volume of a right circular cone is V = 3 mh. It's given that the volume of the right circular cone is
1 ; a —_ ; 4 1 a ;
3 TT cubic feet and the height is 9 feet. Substituting these values for V and h, respectively, gives 3 T= 3 m-(9). Dividing both sides of
; 1 a: ; ; oJ ; ; ;
the equation by 3 TT gives 1 = r°(Q). Dividing both sides of the equation by 9 gives 9° = r. Taking the square root of both sides results in
; ; 1 1 ; ; ; 1
two possible values for the radius, 9° or — 9° . Since the radius can't have a negative value, that leaves 9° as the only
_ ; ; aja ; v1 1
possibility. Applying the quotient property of square roots, ,/ —- = ———, results in! = ——,orf=—.
b /b i) 3
Choices B and C are incorrect and may result from incorrectly evaluating ry . Choice D is incorrect and may result from solving Pr =9
1
instead of 7 = 0`,
  },
  {
    id: '7ce2e728',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/7ce2e728-1.jpg'],
    prompt: `For triangles ABC and FGH, angles B and G each measure 51°, the length of AB is 6, and the length of FG is 18. Which additional piece(s)
of information is(are) sufficient to prove that triangle ABC is similar to triangle FG H?
|. The measure of angle Ais equal to the measure of angle F’.
Il. The measure of angle C’'is equal to the measure of angle H.
Ill. The length of F'H is 3times the length of AC.`,
    choices: [
      `lis sufficient, Il is sufficient, and III is sufficient.`,
      `lis sufficient and II is sufficient, but III is not.`,
      `Ilis sufficient and Ill is sufficient, but | is not.`,
      `Ill is sufficient, but | is not and II is not.`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It’s given that in triangles ABC and FGH, angles B and G each measure 51°, the length of ABis 6, and the length of
FG is 18. For statement I, if the measure of angle A is equal to the measure of angle F, then triangles ABC and FGH have two pairs of
congruent angles, angles A and F' and angles B and G. When 2 pairs of angles in 2 triangles are congruent, the triangles are similar, so
statement | is sufficient. For statement Il, if the measure of angle C'is equal to the measure of angle H, then triangles ABC and FGH have 2
pairs of congruent angles, angles C and H and angles Band G. When 2 pairs of angles in 2 triangles are congruent, the triangles are similar, so
statement II is sufficient. For statement Ill, if the length of FH is 3 times the length of AC, then the ratio of the length of F'H to the length of
‘AC is 3. It’s given that the length of FG is 18 and the length of AB is 6. Therefore, the ratio of the length of FG to the length of ABis also 3,
so there are two pairs of sides in proportion. However, angle B isn’t between sides AB and AC, and angle G isn't between sides F'G and F'H.
Since the given angle measures aren't between the proportional sides, this information isn't sufficient to prove that the triangles are similar.
Therefore, statements | and II are each sufficient, but statement III isn't sufficient.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '6933b3d9',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/6933b3d9-1.jpg'],
    prompt: `s
12 a | 5

R 1
In triangle RST above, point W (not shown) lies on RT. What is the value of cos(ZRSW) _ sin(Z WST) ?`,
    correctAnswer: `0`,
    rationale: `The correct answer is 0. Note that no matter where point Wis on RT, the sum of the measures of ZRSW and ZWST is equal to the
measure of Z RST, whichis 90°. Thus, ZRSW and ZWST are complementary angles. Since the cosine of an angle is equal to the
sine of its complementary angle, Cos( 7 RSW) = sin(Z WST). Therefore, cos( 7 RSW) —sin(ZWST) =0.`,
  },
  {
    id: '6ab30ce3',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/6ab30ce3-1.jpg'],
    prompt: `Triangle ABC is similar to triangle DEF, where A corresponds to D and C' corresponds to F’. Angles C and F are right angles. If tan(A)
= V3 and DF = 125, what is the length of DE?`,
    choices: [
      `1258`,
      `125-3`,
      `125/3`,
      `250`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. Corresponding angles in similar triangles have equal measures. It's given that triangle ABC is similar to triangle DEF,
where A corresponds to D, so the measure of angle A is equal to the measure of angle D. Therefore, if tan(A) = V3, then tan(D) = V3. It's
given that angles C'and F are right angles, so triangles ABC and DEF are right triangles. The adjacent side of an acute angle in a right
triangle is the side closest to the angle that is not the hypotenuse. It follows that the adjacent side of angle D is side DF’. The opposite side of
an acute angle in a right triangle is the side across from the acute angle. It follows that the opposite side of angle D is side EF’. The tangent of
an acute angle in a right triangle is the ratio of the length of the opposite side to the length of the adjacent side. Therefore, tan(D) = x. If
DF = 125, the length of side EF can be found by substituting \\/3 for tan(D) and 125 for DF in the equation tan(D) = aE, which yields
V3= coe Multiplying both sides of this equation by 125 yields 125\\/3 = EF. Since the length of side EF is \\/3 times the length of side
DF, it follows that triangle DEF is a special right triangle with angle measures 30°, 60°, and 90°. Therefore, the length of the hypotenuse, DE,
is 2 times the length of side DF, or DE = 2(DF). Substituting 125 for DF in this equation yields DE = 2(125), or DE = 250. Thus, if
tan(A) = V3and DF = 125, the length of DE is 250.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect. This is the length of EF, not DE.`,
  },
  {
    id: '73e1b793',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/73e1b793-1.jpg'],
    prompt: `Right rectangular prism P is similar to right rectangular prism Q. The volume of prism P is 972 cubic centimeters (cm3), and the volume of
prism Q is 36 cm®. One edge of prism P has a length of 12 cm. What is the length, in cm, of the corresponding edge of prism Q?`,
    correctAnswer: `4`,
    rationale: `The correct answer is 4. It's given that right rectangular prism P is similar to right rectangular prism Q. Therefore, there is a positive constant k
such that the length of each edge of prism P is k times the length of the corresponding edge of prism Q and the volume of prism P is k? times
the volume of prism Q. It’s given that the volume of prism P is 972 cm? and the volume of prism Q is 36 cm?. It follows that 972 = 36k.
Dividing both sides of this equation by 36 yields 92 = k3, or k? = 27. Taking the cube root of both sides of this equation yields k = 3. It
follows that the length of each edge of prism P is 3 times the length of the corresponding edge of prism Q. It's given that one edge of prism P
has a length of 12 cm. It follows that 12 cm is 3 times the length of the corresponding edge of prism Q. Thus, the length, in cm, of the edge of
prism Q corresponding to the edge of prism P with a length of 12 cmis 2, or 4.`,
  },
  {
    id: '5b4757df',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/5b4757df-1.jpg'],
    prompt: `In triangle RST, angle T is a right angle, point L lies on RS, point K lies on ST, and LK is parallel to RT. If the length of RT is 72 units, the
length of LK is 24 units, and the area of triangle RST is 792 square units, what is the length of KT, in units?`,
    correctAnswer: `14.66,14.67,44/3`,
    rationale: `The correct answer is 4. It's given that in triangle RST, angle T is a right angle. The area of a right triangle can be found using the formula A
= Sbily where A represents the area of the right triangle, 7, represents the length of one leg of the triangle, and 7, represents the length of
the other leg of the triangle. In triangle RST, the two legs are RT and ST. Therefore, if the length of RT is 72 and the area of triangle RST is
792, then 792 = $+ (72) (ST), or 792 = (36) (ST). Dividing both sides of this equation by 36 yields 22 = ST’. Therefore, the length of ST is
22. It's also given that point L lies on RS, point K lies on ST, and LK is parallel to RT. tt follows that angle L.K'S'is a right angle. Since
triangles RST and LSK share angle S and have right angles T and K, respectively, triangles RST and LK are similar triangles. Therefore,
the ratio of the length of RT to the length of LK is equal to the ratio of the length of ST to the length of SK. If the length of RT is 72 and the
length of LK is 24, it follows that the ratio of the length of RT to the length of LK is #, or 3, so the ratio of the length of ST to the length of
‘SK is 3. Therefore, $e = 3. Multiplying both sides of this equation by SK yields 22 = (3)(S'K). Dividing both sides of this equation by 3
yields 2 = SK. Since the length of ST, 22, is the sum of the length of SK, 2 and the length of KT, it follows that the length of KTis 22
— BY or s Note that 44/3, 14.66, and 14.67 are examples of ways to enter a correct answer.`,
  },
  {
    id: '9fdc4eaa',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/9fdc4eaa-1.jpg'],
    prompt: `A right square pyramid has a total surface area of 70,560 square inches, and the combined surface area of the four lateral faces of this pyramid
is 38,160 square inches. What is the height, in inches, of this pyramid?`,
    choices: [
      `56`,
      `90`,
      `c. 106`,
      `180`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. The total surface area of a right square pyramid is the sum of the combined surface area of its four lateral faces and the area
of its square base. It's given that the right square pyramid has a total surface area of 70,560 square inches, and the combined surface area of
the four lateral faces of this pyramid is 38,160 square inches. It follows that the area of the square base is the difference between the total
surface area and the combined surface area of the four lateral faces, or (70,560 — 38,160) square inches, which is equal to 32,400 square
inches. The area, B, of the base of a square pyramid is given by the equation B = s”, where sis the side length of the base. Substituting 32,400
for B in this equation yields 32,400 = s”. Taking the positive square root of both sides of this equation yields 180 = s. The four lateral faces of
a square pyramid are congruent triangles. It follows that the area of each lateral face is 38,060 , or 9,540, square inches. The area, A, of each
lateral face of a square pyramid is given by the equation Math output error, where s is the side length of the pyramid’s base and Math output error
is the pyramid’s slant height. Substituting 9,540 for A and 180 for s in this equation yields Math output error, or Math output error. Dividing both
sides of this equation by 90 yields Math output error. In the right square pyramid, a right triangle can be drawn, where the lengths of the legs
correspond to the pyramid's height, h, and half the side length of its base, $5, and the length of the hypotenuse corresponds to the pyramid's
slant height, Math output error. It follows that the relationship between h, s, and Math output error is given by the equation Math output error.
Substituting 180 for s and 106 for Math output error in this equation yields h? + ((4) (180))” = (106)?, or h? + 8,100 = 11,236.
Subtracting 8,100 from both sides of this equation yields h? = 3,136. Taking the positive square root of both sides of the equation yields h
= 56. Therefore, the height, in inches, of this pyramid is 56.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect. This is the pyramid's slant height, not its height, in inches.
Choice D is incorrect. This is the side length of the pyramid's base, not its height, in inches.`,
  },
  {
    id: 'f6ca90cc',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/f6ca90cc-1.jpg'],
    prompt: `A right prism has a square base with side lengths of 10 inches. The height of the prism is 58 inches. What is the volume, in cubic inches, of the
prism?`,
    correctAnswer: `5800`,
    rationale: `The correct answer is 5,800. The volume, V, of a right prism with a square base is given by the formula V = sh, where s is the side length of
the square base and h is the height of the prism. It's given that a right prism has a square base with side lengths of 10 inches. It's also given that
the height of the prism is 58 inches. Substituting 10 for s and 58 for hin the formula V = sh yields V = (10)? (58), or V = 5,800.
Therefore, the volume, in cubic inches, of the prism is 5,800.`,
  },
  {
    id: '7a11ceea',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/7a11ceea-1.jpg'],
    prompt: `¢ m
B
A
Cc
D
E
Note: Figure not drawn to scale.
In the figure, segment AD and segment BE intersect at point C. Segment AD is perpendicular to line Math output error at point A. Which of
the following additional pieces of information is(are) sufficient to determine that triangle ABC is congruent to triangle DEC?
I. Segment AD is perpendicular to line m at point D.
I. AC = 13 and DC = 13`,
    choices: [
      `Lis sufficient by itself, but Il is not.`,
      `ll is sufficient by itself, but | is not.`,
      `lis sufficient by itself, and Il is sufficient by itself.`,
      `Neither I nor Il is sufficient by itself.`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. In the figure, it's given that segment AD is perpendicular to line Math output error at point A. Statement | is that segment
AD is perpendicular to line m at point D. It follows that angles BAC and EDC are right angles. Therefore, triangles ABC and DEC are
right triangles. At least one pair of congruent corresponding sides is needed to determine triangle congruence by the side-angle-side (SAS)
condition or the angle-side-angle (ASA) condition, so statement | is not sufficient to determine that triangle ABC is congruent to triangle DEC.
Statement Il is that AC = 13 and DC = 13. It follows that triangles ABC and DEC share one pair of congruent corresponding sides. Two
additional pairs of congruent corresponding parts are needed to determine triangle congruence by SAS condition, ASA condition, or side-side-
side (SSS) condition, so statement II is not sufficient to determine that triangle ABC is congruent to triangle DEC. Therefore, neither | nor Il is
sufficient by itself to determine that triangle ABC is congruent to triangle DEC.
Choice A is incorrect and may result from conceptual errors.

Choice B is incorrect and may result from conceptual errors.
Choice C is incorrect and may result from conceptual errors.`,
  },
  {
    id: '858809e7',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/858809e7-1.jpg'],
    prompt: `’ A B
|
.
Ie D
Note: Figure not drawn to scale.
In the figure, EG and AD intersect at point F, and line Math output error is parallel to line 7. If EF = 0.5CD and FG = 2.25CD, which of
the following must be true?
| AB=2.25EF
ll. FG =0.5AB
ww, 22 = AE
‘FG ~~ FD`,
    choices: [
      `lonly`,
      `ll only`,
      `land Il`,
      `Iland Ill`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. In the figure, AE intersects line Math output error and EG, and alternate interior angles are both marked °. It follows that
EG is parallel to line Math output error. It's given that line Math output error is parallel to line 9, so EG is also parallel to line j. Thus, the
following angles also have measure «7°: ZEFA, ZACD, ZBAD, and ZGFD. Triangles AEF and ACD each have two angles with
measure x°, so triangles AEF and AC D are similar. It’s also given that FF = 0.5C'D,so AF = 0.5AD. It follows that AF = FD.
Triangles DFG and DAB each have one angle with measure x° and share 7F' DG, so triangles DFG and DAB are similar. Since AF
= FD, it follows that AD = 2F.D,so AB = 2FG. Substituting 2F'G for AB in statement | yields 2FG = 2.25EF. It's given that FG
= 2.25CD. Substituting 2.25C'D for FG and 0.5C’D for EF in the equation 2FG = 2.25EF yields 2(2.25CD) = 2.25(0.5CD), or
4.5CD = 1.125CD. Thus, statement | is not true. Since AB = 2FG, it follows that 0.54 B = FG, or FG = 0.5AB. Therefore, statement II

must be true. Substituting 0.5C'D for EF, 2.25C'D for FG, and F'D for AF in statement Ill yields ep = #2, or 2 = 1. Thus, statement
Ill is not true. Therefore, statement II only must be true.

Choice A is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '7c25b0dc',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7'],
    images: ['/questions/7c25b0dc-1.jpg'],
    prompt: `The length of a rectangle’s diagonal is 3\\/ 17, and the length of the rectangle’s shorter side is 3. What is the length of the rectangle’s longer side?`,
    correctAnswer: `12`,
    rationale: `The correct answer is 12. The diagonal of a rectangle forms a right triangle, where the shorter side and the longer side of the rectangle are the
legs of the triangle and the diagonal of the rectangle is the hypotenuse of the triangle. It's given that the length of the rectangle's diagonal is
317 and the length of the rectangle's shorter side is 3. Thus, the length of the hypotenuse of the right triangle formed by the diagonal is 3/17
and the length of one of the legs is 3. By the Pythagorean theorem, if a right triangle has a hypotenuse with length cand legs with lengths a and
2

b, then a? + b? = c*. Substituting 3/17 for c and 3 for b in this equation yields a? + (3)? = (3v 17) ,or a2 + 9 = 153. Subtracting 9 from
both sides of this equation yields a2 = 144. Taking the square root of both sides of this equation yields a = +144, or a = +12. Since a
represents a length, which must be positive, the value of a is 12. Thus, the length of the rectangle's longer side is 12.`,
  },
  {
    id: '4fb972f2',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/4fb972f2-1.jpg'],
    prompt: `In right triangle QRS, the length of hypotenuse SQ is 4\\/82 and the length of side Q Ris 4. What is the length of side RS?`,
    correctAnswer: `36`,
    rationale: `The correct answer is 36. It’s given that side SQ is the hypotenuse of right triangle Q RS. It's also given that the length of side SQ is 4/82 and
the length of side QR is 4. It follows that sides QR and RS are the legs of triangle QRS. The Pythagorean theorem states that for a right
triangle, the sum of the squares of the lengths of the two legs is equal to the square of the length of the hypotenuse. Let b represent the length of
2

side RS. By the Pythagorean theorem, V4p= (4v 82) ,or 16 +b? — 1,312. Subtracting 16 from both sides of this equation yields b2
= 1,296. Taking the positive square root of both sides of this equation yields b = 36. Therefore, the length of side RS is 36.`,
  },
  {
    id: '93de3f84',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/93de3f84-1.jpg'],
    prompt: `The volume of right circular cylinder A is 22 cubic centimeters. What is the volume, in cubic centimeters, of a right circular cylinder with twice the
radius and half the height of cylinder A?`,
    choices: [
      `11`,
      `22`,
      `44`,
      `66`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. The volume of right circular cylinder A is given by the expression mh, where r is the radius of its circular base and h is its
; a ; ; ; a 2f 1 hie aa

height. The volume of a cylinder with twice the radius and half the height of cylinder A is given by m2r) > hh, which is equivalent to

1
4 mt h=2 mh. Therefore, the volume is twice the volume of cylinder A, or 2x 22 = 44.
Choice A is incorrect and likely results from not multiplying the radius of cylinder A by 2. Choice B is incorrect and likely results from not squaring
the 2 in 2r when applying the volume formula. Choice D is incorrect and likely results from a conceptual error.`,
  },
  {
    id: 'c6dff223',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/c6dff223-1.jpg'],
    prompt: `Triangle ABC is similar to triangle DEF, where angle A corresponds to angle D and angles C and F are right angles. The length of ABis 2.9
times the length of DE. If tan A = a, what is the value of sin .D?`,
    correctAnswer: `7241,21/29`,
    rationale: `The correct answer is x. It's given that triangle ABC is similar to triangle DEF, where angle A corresponds to angle D and angles Cand F’
are right angles. In similar triangles, the tangents of corresponding angles are equal. Therefore, if tan A = oo then tan D= 3 In aright
triangle, the tangent of an acute angle is the ratio of the length of the leg opposite the angle to the length of the leg adjacent to the angle.
Therefore, in triangle DEF, if tan D = x, the ratio of the length of EF to the length of DF is e. If the lengths of EF and DF are 21 and
20, respectively, then the ratio of the length of EF to the length of DF is o. In a right triangle, the sine of an acute angle is the ratio of the
length of the leg opposite the angle to the length of the hypotenuse. Therefore, the value of sin D is the ratio of the length of EF to the length
of DE. The length of DE can be calculated using the Pythagorean theorem, which states that if the lengths of the legs of a right triangle are a
and b and the length of the hypotenuse is c, then a? + b? = c*. Therefore, if the lengths of EF and DF are 21 and 20, respectively, then (21)?
+ (20)° = (DE)’, or 841 = (DE). Taking the positive square root of both sides of this equation yields 29 = DE. Therefore, if the lengths
of EF and DF are 21 and 20, respectively, then the length of DE is 29 and the ratio of the length of EF to the length of DE is oo Thus, if
tan A = a the value of sin Dis . Note that 21/29, .7241, and 0.724 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'eb70d2d0',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/eb70d2d0-1.jpg'],
    prompt: `y
10
Lf | ft tg f | EP tt
Lf it igh | PP
Lf i | iE TP
| fi | cet PP
| | i | tet | ET |
Lt ft rt tT tT EE TT
Lt Tt izt | | Et gt
Lf i | ip EE
Lf i | yt PEP
| | | 7 Ppt
-5 -4-3 -2 -1 1_2_3_4 5 _6_7.
12
3/711) tt
Ziti tt tt ft
igf- |) fi) i} tl
What is the area, in square units, of the triangle formed by connecting the three points shown?`,
    correctAnswer: `24.5,49/2`,
    rationale: `The correct answer is 24.5. It's given that a triangle is formed by connecting the three points shown, which are (—3, 4), (5, 3), and (4, —3). Let
this triangle be triangle A. The area of triangle A can be found by calculating the area of the rectangle that circumscribes it and subtracting the
areas of the three triangles that are inside the rectangle but outside triangle A. The rectangle formed by the points (—3, 4), (5, 4), (5, —3), and
(-3, —3) circumscribes triangle A. The width, in units, of this rectangle can be found by calculating the distance between the points (5, 4) and
(5, —3). This distance is 4 — (—3), or 7. The length, in units, of this rectangle can be found by calculating the distance between the points
(5, 4) and (—3, 4). This distance is 5 — (—3), or 8. It follows that the area, in square units, of the rectangle is (7) (8), or 56. One of the triangles
that lies inside the rectangle but outside triangle A is formed by the points (—3, 4), (5, 4), and (5, 3). The length, in units, of a base of this
triangle can be found by calculating the distance between the points (5, 4) and (5, 3). This distance is 4 — 3, or 1. The corresponding height, in
units, of this triangle can be found by calculating the distance between the points (5, 4) and (-3, 4). This distance is 5 — (—3), or 8. It follows
that the area, in square units, of this triangle is $(8)(1), or 4. A second triangle that lies inside the rectangle but outside triangle A is formed by
the points (4, —3), (5, 3), and (5, —3). The length, in units, of a base of this triangle can be found by calculating the distance between the
points (5, 3) and (5, —3). This distance is 3 — (—3) , or 6. The corresponding height, in units, of this triangle can be found by calculating the
distance between the points (5, —3) and (4, —3). This distance is 5 — 4, or 1. It follows that the area, in square units, of this triangle is
+ (1)(6), or 3. The third triangle that lies inside the rectangle but outside triangle A is formed by the points (—3, 4), (—3, —3), and (4, —3). The
length, in units, of a base of this triangle can be found by calculating the distance between the points (4, —3) and (—3, —3). This distance is 4
— (—8), or 7. The corresponding height, in units, of this triangle can be found by calculating the distance between the points (—3, 4) and
(-3, —8). This distance is 4 — (—3), or 7. It follows that the area, in square units, of this triangle is $(7) (7), or 24.5. Thus, the area, in square

units, of the triangle formed by connecting the three points shown is 56 — 4 — 3 — 24.5, or 24.5. Note that 24.5 and 49/2 are examples of ways
to enter a correct answer.`,
  },
  {
    id: '4757123b',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/4757123b-1.jpg'],
    prompt: `Trapezoid A and trapezoid B are similar. The length of each side of trapezoid A is 41 times the length of the corresponding side of trapezoid B.
The area of trapezoid A is how many times as large as the area of trapezoid B?`,
    correctAnswer: `1681`,
    rationale: `The correct answer is 1,681. It’s given that trapezoid A and trapezoid B are similar. When two trapezoids are similar, the scale factor between
their corresponding side lengths is k, and the scale factor between their areas is k. It's given that the length of each side of trapezoid A is 41
times the length of the corresponding side of trapezoid B, so the scale factor between their corresponding side lengths is 41. It follows that the
scale factor between the areas is 412, or 1,681. Therefore, the area of trapezoid A is 1,681 times as large as the area of trapezoid B.`,
  },
  {
    id: '92eb236a',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/92eb236a-1.jpg'],
    prompt: `ea _ v3 ;
In a right triangle, the tangent of one of the two acute angles is 30 What is the tangent of the other acute angle?`,
    choices: [
      `v3
; 3
3`,
      `—-——
v3`,
      `V3
3
3`,
      `——
v3`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The tangent of a nonright angle in a right triangle is defined as the ratio of the length of the leg opposite the angle to the
length of the leg adjacent to the angle. Using that definition for tangent, in a right triangle with legs that have lengths a and b, the tangent of one
a b
acute angle is > and the tangent for the other acute angle is ——. It follows that the tangents of the acute angles in a right triangle are
a
V3 3
reciprocals of each other. Therefore, the tangent of the other acute angle in the given triangle is the reciprocal of ——— or ——.
3 V3
Choice A is incorrect and may result from assuming that the tangent of the other acute angle is the negative of the tangent of the angle
described. Choice B is incorrect and may result from assuming that the tangent of the other acute angle is the negative of the reciprocal of the
tangent of the angle described. Choice C is incorrect and may result from interpreting the tangent of the other acute angle as equal to the
tangent of the angle described.`,
  },
  {
    id: '17912810',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/17912810-1.jpg'],
    prompt: `r Ss
a
v°
q
t fe}
WwW ‘we
Note: Figure not drawn to scale.

In the figure, parallel lines g and ¢ are intersected by lines r and s. If a = 43 and b = 122, what is the value of w?`,
    correctAnswer: `101/2,50.5`,
    rationale: `The correct answer is 43. In the figure, lines g, 7, and s form a triangle. One interior angle of this triangle is vertical to the angle marked a°;
therefore, the interior angle also has measure a°. It's given that a = 43. Therefore, the interior angle of the triangle has measure 43°. A second
interior angle of the triangle forms a straight line, g, with the angle marked 6°. Therefore, the sum of the measures of these two angles is 180°.
It's given that b = 122. Therefore, the angle marked b° has measure 122° and the second interior angle of the triangle has measure
(180 — 122)°, or 58°. The sum of the interior angles of a triangle is 180°. Therefore, the measure of the third interior angle of the triangle is
(180 — 43 — 58)°, or 79°. It's given that parallel lines q and ¢ are intersected by line r. It follows that the triangle's interior angle with measure
79° is congruent to the same side interior angle between lines g and t formed by lines ¢ and r. Since this angle is supplementary to the two
angles marked w®, the sum of 79°, w®, and w° is 180°. It follows that 79 + w+ w = 180, or 79 + 2w = 180. Subtracting 79 from both sides
of this equation yields 2w = 101. Dividing both sides of this equation by 2 yields w = 4h. Note that 101/2 and 50.5 are examples of ways to
enter a correct answer.`,
  },
  {
    id: 'a67b9f88',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/a67b9f88-1.jpg'],
    prompt: `Z|
T S
Note: Figure not drawn to scale.
In the triangle shown, R.S = 105. What is the value of sin R?`,
    correctAnswer: `9811,52/53`,
    rationale: `The correct answer is 2. In a right triangle, the square of the length of the hypotenuse is equal to the sum of the squares of the lengths of the
two legs. The length of the hypotenuse of the right triangle shown is 53. It’s given that RS = 105. Therefore, the length of one of the legs of
2
the triangle shown is 105. Let x represent 7'S, the length of the other leg of the triangle shown. Therefore, 53? = (Vv 105) + x”, or 2,809
= 105 + x”. Subtracting 105 from both sides of this equation yields 2,704 = :?. Taking the positive square root of both sides of this equation
yields 52 = a. Therefore, T'S, the length of the other leg of the triangle shown, is 52. The sine of an acute angle in a right triangle is defined as
the ratio of the length of the leg opposite the angle to the length of the hypotenuse. The length of the leg opposite angle FR is 52, and the length
of the hypotenuse is 53. Therefore, the value of sin Ris 2. Note that 52/53 or .9811 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'f7e626b2',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-MG.1', 'G-SRT.1'],
    images: ['/questions/f7e626b2-1.jpg'],
    prompt: `The dimensions of a right rectangular prism are 4 inches by 5 inches by 6 inches. What is the surface area, in square inches, of the prism?`,
    choices: [
      `30`,
      `74`,
      `c. 120`,
      `148`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The surface area is found by summing the area of each face. A right rectangular prism consists of three pairs of congruent
rectangles, so the surface area is found by multiplying the areas of three adjacent rectangles by 2 and adding these products. For this prism, the
surface area is equal to 2(4 . 5) + 2(5 . 6) + 2(4 . 6), or 2(20) + 2(30) + 2(24), which is equal to 148.
Choice A is incorrect. This is the area of one of the faces of the prism. Choice B is incorrect and may result from adding the areas of three
adjacent rectangles without multiplying by 2. Choice C is incorrect. This is the volume, in cubic inches, of the prism.`,
  },
  {
    id: '2be01bd9',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/2be01bd9-1.jpg'],
    prompt: `Triangle ABC is similar to triangle DEF, where angle A corresponds to angle D and angle C’ corresponds to angle F’. Angles Cand F are
right angles. If tan(A) = *2, what is the value of tan(E)?`,
    correctAnswer: `14,7/50`,
    rationale: `The correct answer is <. It's given that triangle ABC is similar to triangle DEF, where angle A corresponds to angle D and angle C
corresponds to angle LF’. In similar triangles, the tangents of corresponding angles are equal. Since angle A and angle D are corresponding
angles, if tan(A) = 2, then tan(D) = 2. It's also given that angles C and F are right angles. It follows that triangle DEF is a right triangle
with acute angles D and E. The tangent of one acute angle in a right triangle is the inverse of the tangent of the other acute angle in the triangle.
Therefore, tan(E) = mo: Substituting 50. for tan(D) in this equation yields tan(E) = or tan(£) = a. Thus, if tan(A) = 50 the
value of tan(E£) is x. Note that 7/50 and .14 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'dba6a25a',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/dba6a25a-1.jpg'],
    prompt: `E
Kk
D
CTF ‘A _
In the figure above, BD is parallel to AE. what is the length of CE ?`,
    correctAnswer: `30`,
    rationale: `The correct answer is 30. In the figure given, since BD is parallel to AE and both segments are intersected by CE, then angle BDC and angle
AEC are corresponding angles and therefore congruent. Angle BCD and angle ACE are also congruent because they are the same angle. Triangle
BCD and triangle ACE are similar because if two angles of one triangle are congruent to two angles of another triangle, the triangles are similar.
Since triangle BCD and triangle ACE are similar, their corresponding sides are proportional. So in triangle BCD and triangle ACE, BD corresponds
= Oo = BD _AE | ; CO

to AE and CD corresponds to CE. Therefore, CD = CE: Since triangle BCD is a right triangle, the Pythagorean theorem can be used to
give the value of CD: 62 + 82 = cpD?. Taking the square root of each side gives CD = 10. Substituting the values in the proportion

BD AE yield 6 18 sutily h side by CE, and th Itiplyi by 19 vieids CE 30. Therefore, the length of CE
—— = —=— yields —— = ——. Multiplying each side by CE, and then multiplying by —— yields = 30. Therefore, the length o

CD CE 10 CE 6
is 30.`,
  },
  {
    id: '053e5e9f',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/053e5e9f-1.jpg'],
    prompt: `Q
S
25
Note: Figure not drawn to scale.
In triangle QRS shown, QR < RS. Which expression represents the length of QS?`,
    choices: [
      `25 cos Q`,
      `25sinQ
25`,
      `cos Q
25`,
      `Sn`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The figure shows that triangle QRS is a right triangle. Each of the given choices is an expression containing sin Q or cos Q.
For an acute angle in a right triangle, the sine of the angle is the length of the opposite leg divided by the length of the hypotenuse, and the cosine
of the angle is the length of the adjacent leg divided by the length of the hypotenuse. It follows that sin Q = a and cos Q = 35, where QR
< RS. It's given in the figure that the length of side RS is 25. Since only the equation sin Q = & contains RS, an expression representing
QS can be found by substituting 25 for RS'in this equation, which yields sin Q = oy: Multiplying both sides of this equation by QS yields QS
- sin Q = 25. Dividing both sides of this equation by sin Q yields Q.S' = a: Therefore, the expression aed represents the length of QS.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '1dacfb94',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/1dacfb94-1.jpg'],
    prompt: `B
ii
A F Cc

Note: Figure not drawn to scale.
In triangle ABC, AB = BC. Points Dand E lie on line segments AB and BC, respectively, such that line segments DE and AC are parallel.
Point O is the midpoint of line segment DE, and the measure of ZOAC is 30°. Point F lies on line segment AC, and line segment BF
passes through point O. If AB = 81 and AO = BO, what is the length of line segment BE?`,
    correctAnswer: `54`,
    rationale: `The correct answer is 54. It's given that AB = BC, so triangle ABC is isosceles. It's also given that line segments DE and AC are parallel.
Since line segments DE and AC are parallel, triangle BDE is similar to triangle BAC, which means triangle BDE is also isosceles. It's given
that point O is the midpoint of line segment DE. Since triangle BDE is isosceles, line segment BO splits triangle BDE into two congruent
triangles, where 7 BOD is a right angle. Therefore, 7BF A is also a right angle. The figure shows that the measure of ZOAF is 30°. It follows
that triangle AOF is a 30-60-90 triangle, where the measure of ZAOF is 60°. In a 30-60-90 triangle, the side opposite the 30° angle is half the
length of the side opposite the 90° angle. Let represent the length of line segment OF and let 2x represent the length of line segment AO. It's
given that AO = BO. Since AO = BO, the length of line segment BO is also 2z. It follows that the length of line segment BF is BO+ OF,
which is 27 + z, or 3z. Since triangle BDE is similar to triangle BAC, the ratio of corresponding side lengths is equal to the ratio of the
heights of the triangles. This means that ee = Fe. Substituting 2x for BO and 3x for BF in this equation yields 3B = 32, or BE = 2. It's
given that AB = 81 and AB= BC, so BC = 81. Substituting 81 for BC in the equation BE = 2 yields BE = 2. Multiplying both sides of
this equation by 81 yields BE = 2(81), or BE = 54.`,
  },
  {
    id: '6c67dd47',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/6c67dd47-1.jpg'],
    prompt: `Z
xX Y
Note: Figure not drawn to scale.
In the figure shown, the measure of angle X is 54°. The length of XY is 26 units and the length of XZ is 19 units. What is the area, in square
units, of triangle XY Z?`,
    choices: [
      `247`,
      `494`,
      `247 sin 54°`,
      `494 sin 54°`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. The area, A, of a triangle is given by the formula A = $bh, where b is the length of a base of the triangle and h is its
corresponding height. It’s given that the length of XY is 26 units. This length represents a base of the triangle, so b = 26. Let h represent its
corresponding height. It's given that the measure of angle X is 54° and the length of XZ is 19 units. It follows that sin 54°= £. Multiplying
both sides of this equation by 19 yields 19 sin 54°= h. Substituting 26 for b and 19 sin 54° for hin the formula A = Sbh yields A
= + (26) (19 sin 54°), or A = 247 sin 54°. Therefore, the area, in square units, of triangle XY Z is 247 sin 54°.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '14e7c1f4',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/14e7c1f4-1.jpg'],
    prompt: `For two acute angles, 7Q and ZR, cos(Q) = sin(R). The measures, in degrees, of 7Q and ZRare x + 61 and 4x + 4, respectively. What is
the value of 2?`,
    choices: [
      `5`,
      `19`,
      `23`,
      `29`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that for two acute angles, 7Q and 7R, cos(Q) = sin(R). For two acute angles, if the sine of one angle is equal
to the cosine of the other angle, the angles are complementary. It follows that ZQ and ZR are complementary. That is, the sum of the
measures of the angles is 90 degrees. It's given that the measure of 7Q is x + 61 degrees and the measure of 7Ris 4x + 4 degrees. It
follows that (« + 61) + (4a + 4) = 90. By combining like terms, this equation can be rewritten as 52 + 65 = 90. Subtracting 65 from each
side of this equation yields 52 = 25. Dividing each side of this equation by 5 yields x = 5.
Choice B is incorrect. This would be the value of z if cos(Q) = cos(R) rather than cos(Q) = sin(R).
Choice C is incorrect. This would be the value of x if cos(Q) = — cos(R) rather than cos(Q) = sin(R) and if ZR were obtuse rather than
acute.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '6a3fbec3',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-CO.8', 'G-SRT.1', 'G-SRT.4', 'G-SRT.5'],
    images: ['/questions/6a3fbec3-1.jpg'],
    prompt: `VAN
A D ie
Note: Figure not drawn to scale.
In the figure above, BD = 6 and AD = 8. Whatis the length of DC?`,
    correctAnswer: `4.5`,
    rationale: `The correct answer is 4.5. According to the properties of right triangles, BD divides triangle ABC into two similar triangles, ABD and BCD. The
corresponding sides of ABD and BCD are proportional, so the ratio of BD to AD is the same as the ratio of DC to BD. Expressing this information
6 DC ; ; ;
as a proportion gives 3 = e Solving the proportion for DC results in DC = 4.5. Note that 4.5 and 9/2 are examples of ways to enter a
correct answer.`,
  },
  {
    id: '459dd6c5',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/459dd6c5-1.jpg'],
    prompt: `Triangles ABC and DE Fare similar. Each side length of triangle ABC iis 4 times the corresponding side length of triangle DEF. The area of
triangle A BC is 270 square inches. What is the area, in square inches, of triangle DEF?`,
    correctAnswer: `135/8,16.87,16.88`,
    rationale: `The correct answer is 138, It's given that triangles ABC and DEF are similar and each side length of triangle ABC is 4 times the
corresponding side length of triangle DEF. For two similar triangles, if each side length of the first triangle is k times the corresponding side
length of the second triangle, then the area of the first triangle is k? times the area of the second triangle. Therefore, the area of triangle ABC is
4, or 16, times the area of triangle DEF. It's given that the area of triangle ABC is 270 square inches. Let a represent the area, in square
inches, of triangle DEF. It follows that 270 is 16 times a, or 270 = 16a. Dividing both sides of this equation by 16 yields 20 = a, which is
equivalent to 18 = a. Thus, the area, in square inches, of triangle DE Fis 18 Note that 135/8, 16.87, and 16.88 are examples of ways to
enter a correct answer.`,
  },
  {
    id: '25da87f8',
    type: 'gridin',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-SRT.4', 'G-SRT.6', 'G-SRT.7', 'G-SRT.8'],
    images: ['/questions/25da87f8-1.jpg'],
    prompt: `A triangle with angle measures 30°, 60°, and 90° has a perimeter of 18 +6,/ 3. What is the length of the longest side of the triangle?`,
    correctAnswer: `12`,
    rationale: `The correct answer is 12. It is given that the triangle has angle measures of 30°, 60°, and 90°, and so the triangle is a special right triangle. The
side measures of this type of special triangle are in the ratio 2° 1-4/ 3. If x is the measure of the shortest leg, then the measure of the other leg
is / 3X and the measure of the hypotenuse is 2x. The perimeter of the triangle is given to be 18 + 6,/ 3, and so the equation for the perimeter
can be written as 2X +X +4/ 3X = 18+6,/ 3. Combining like terms and factoring out a common factor of x on the left-hand side of the
equation gives (3 +4/3 x =18+ 6,/ 3. Rewriting the right-hand side of the equation by factoring out 6 gives (3 +4/3 x= 6(3 +4/3).
Dividing both sides of the equation by the common factor 3 +43 ) gives x = 6. The longest side of the right triangle, the hypotenuse, has a
length of 2x, or 2(6), which is 12.`,
  },
  {
    id: '310c87fe',
    type: 'mcq',
    topic: 'geometry-trig',
    difficulty: 'hard',
    standardIds: ['G-GPE.7', 'G-MG.1', 'G-SRT.1'],
    images: ['/questions/310c87fe-1.jpg'],
    prompt: `A cube has a surface area of 54 square meters. What is the volume, in cubic meters, of the cube?`,
    choices: [
      `18`,
      `27`,
      `36`,
      `81`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. The surface area of a cube with side length s is equal to 6s2. Since the surface area is given as 54 square meters, the
equation 54 = 6s? can be used to solve for s. Dividing both sides of the equation by 6 yields 9 = s@ Taking the square root of both sides of
this equation yields 3 = S and —3 = S. Since the side length of a cube must be a positive value, S = —3 can be discarded as a possible
solution, leaving S = 3. The volume of a cube with side length s is equal to s Therefore, the volume of this cube, in cubic meters, is 33 or 27.
Choices A, C, and D are incorrect and may result from calculation errors.`,
  },
  {
    id: '512bd5b4',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/512bd5b4-1.jpg'],
    prompt: `f (x) = 27(1.20)
For the given function f, the value of f (x) increases by p% for every increase of x by 6. What is the value of p?`,
    correctAnswer: `44`,
    rationale: `The correct answer is 44. For a function defined by an equation of the form f (x) = a(1 + aa) e where a, 7, and k are positive constants, the
value of f (a) increases by r% for every increase of x by k. The given equation can be rewritten as f (x) = 27(1.20) e, or f (x)
= 27((1.2)*) © which is equivalent to f (a) = 27(1.44)*, or f (a) = 27(1+ aye This equation is of the form f (2) = a(1+ 755) t
where a = 27, r = 44, and k = 6. It follows that the value of f (x) increases by 44% for every increase of x by 6. Therefore, the value of pis
44.
Alternate approach: It's given that f (x) = 27(1.20)*. An increase in the value of x by 6 can be represented by the expression x + 6. The value
of f (x + 6) can be found by substituting x + 6 for in the equation f (x) = 27(1.20)*, which yields f (x + 6) = 27(1.20) 3°. By the
product property of exponents, this equation is equivalent to f (x +6) = 27(1.20)* - (1.20) 5, or f(a +6) = 27(1.20)* : (1.20)?, which
can be rewritten as f (a + 6) = 27(1.20)# - (1.44). Since f () = 27(1.20)?, it follows that f(x +6) = f(a) - (1.44). Therefore, for any
value of z, the value of f(a + 6) is 1.44 times, or 44% greater than, the value of f (). It's given that the value of f (a) increases by p% for
every increase in the value of x by 6. It follows that the value of pis 44.`,
  },
  {
    id: 'f01108a8',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.1', 'F-IF.2', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/f01108a8-1.jpg'],
    prompt: `x+e
y= FZ) —b
How many times does the graph of the given equation in the xy-plane cross the x-axis, where a, b, and c are positive constants such that a > 7
and b> c?`,
    choices: [
      `Zero`,
      `One`,
      `Two`,
      `Three`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It's given that y = 9(2)**° — b,where a, 6, and c are positive constants such that a > 7 and b > c. The graph of any
equation in the xy-plane crosses the x-axis when there is a point on the graph for which the value of y is equal to 0, and the value of y changes
sign when the graph passes through that point. Since a > 7, the base 7 is greater than 1, so the expression g(2)**° — bincreases as x
increases. Since bis positive, there is a point on the graph of y = 9(#)**° — b for which the value of y is equal to 0. When the graph passes
through this point, the value of y changes sign from negative to positive. Therefore, the graph of the given equation crosses the x-axis exactly
one time.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '128c75e2',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/128c75e2-1.jpg'],
    prompt: `The function g is defined by g(x) = ial — 14, where a < 0. What is the product of g(15a) and g(7a)?`,
    correctAnswer: `609`,
    rationale: `The correct answer is 609. It's given that the function g is defined by g(x) = kl — 14, where a < 0. Substituting 15a for x in function g yields

g(15a) = al — 14 This function can be rewritten as g(15a) = 4ial — 14, or g(15a) = 15(£) — 14. Since a < 0, it follows that ial =

—1. Substituting —1 for ia in 9(15a) = 15() — 14yields g(15a) = 15(—1) — 14, or g(15a) = —29. Similarly, substituting 7a for a in

function g yields g(7a) = Lal — 14. This function can be rewritten as g(7a) = tel — 14, or 9(7a) = 7() — 14 Since a < 0, it again

follows that ca = —]. Substituting —1 for ia in g(7a) = 7(4) — 14 yields g(7a) = 7(—1) — 14,or g(7a) = —21. Therefore, g(15a) =

—29 and 9(7a) = —21. Thus, the product of g(15a) and g(7a) is (—29)(—21), or 609.`,
  },
  {
    id: '91e7ea5e',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/91e7ea5e-1.jpg'],
    prompt: `h(x) = 2-4)? -32

The quadratic function h is defined as shown. In the xy-plane, the graph of Y= h(x) intersects the x-axis at the points (0,O)ana (t,0), where t

is a constant. What is the value of t ?`,
    choices: [
      `1`,
      `2`,
      `4`,
      `8`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that the graph of Y = h(x) intersects the x-axis at (0,0) and (t,0), where t is a constant. Since this graph

intersects the x-axis when Y = O or when h(x) = 0), it follows that h(0) =O and h(t) =0. if h(t) =0,then0 = 2(t- 4)? — 32. Adding

32 to both sides of this equation yields 32 = 2(t - 4). Dividing both sides of this equation by 2 yields 16 = (t - 4). Taking the square root

of both sides of this equation yields 4 = f — 4. Adding 4 to both sides of this equation yields 8 = f. Therefore, the value of t is 8.

Choices A, B, and C are incorrect and may result from calculation errors.`,
  },
  {
    id: '3a9d60b2',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/3a9d60b2-1.jpg'],
    prompt: `2|4 — a| + 3/4 — a] = 25
What is the positive solution to the given equation?`,
    correctAnswer: `9`,
    rationale: `The correct answer is 9. The given equation can be rewritten as 5|4 — x| = 25. Dividing each side of this equation by 5 yields |4 — 2| = 5. By
the definition of absolute value, if \\4 _ x| = 5, then 4— x = 5 or4 — x = —5. Subtracting 4 from each side of the equation 4 — x = 5 yields
—a2 = 1. Dividing each side of this equation by —1 yields x = —1. Similarly, subtracting 4 from each side of the equation 4— x = —5yields
—2z = —9. Dividing each side of this equation by —1 yields x = 9. Therefore, since the two solutions to the given equation are —1 and 9, the
positive solution to the given equation is 9.`,
  },
  {
    id: 'ebed7dc6',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/ebed7dc6-1.jpg'],
    prompt: `An auditorium has seats for 1,800 people. Tickets to attend a show at the auditorium currently cost $4.00. For each $1.00 increase to the ticket

price, 100 fewer tickets will be sold. This situation can be modeled by the equation y = —100x? + 1,400z + 7,200, where x represents the

increase in ticket price, in dollars, and y represents the revenue, in dollars, from ticket sales. If this equation is graphed in the xy-plane, at what

value of x is the maximum of the graph?`,
    choices: [
      `4`,
      `7`,
      `14`,
      `18`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It’s given that the situation can be modeled by the equation y = —100x? + 1,400x + 7,200, where x represents the

increase in ticket price, in dollars, and y represents the revenue, in dollars, from ticket sales. Since the coefficient of the x? term is negative, the

graph of this equation in the xy-plane opens downward and reaches its maximum value at its vertex. If a quadratic equation in the form y = ax?

+ bx + c, where a, b, and care constants, is graphed in the xy-plane, the x-coordinate of the vertex is equal to —-. For the equation y =

—100x? + 1,400x + 7,200, a = —100, b = 1,400, and c = 7,200. It follows that the x-coordinate of the vertex is — ato or 7. Therefore,

if the given equation is graphed in the xy-plane, the maximum of the graph occurs at an x-value of 7.

Choice A is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'fe3d783a',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/fe3d783a-1.jpg'],
    prompt: `In the xyplane, a line with equation 2y = 4.5 intersects a parabola at exactly one point. If the parabola has equation y = —Aax? + ba, where b
is a positive constant, what is the value of b?`,
    correctAnswer: `6`,
    rationale: `The correct answer is 6. It's given that a line with equation 2y = 4.5 intersects a parabola with equation y = —Aa? + ba, where bis a positive
constant, at exactly one point in the xy-plane. It follows that the system of equations consisting of 2y = 4.5 and y= —4a? + ba has exactly
one solution. Dividing both sides of the equation of the line by 2 yields y = 2.25. Substituting 2.25 for y in the equation of the parabola yields
2.25 = —4ax? + ba. Adding 4x? and subtracting ba from both sides of this equation yields 4a? — bx + 2.25 = 0. A quadratic equation in the
form of az? + bz + c= 0, where a, b, and care constants, has exactly one solution when the discriminant, a 4ac, is equal to zero.
Substituting 4 for a and 2.25 for c in the expression b* — 4ac and setting this expression equal to 0 yields b? — 4(4) (2.25) = 0, or b? — 36
= 0. Adding 36 to each side of this equation yields b? = 36. Taking the square root of each side of this equation yields b = +6. It’s given that b
is positive, so the value of bis 6.`,
  },
  {
    id: 'a9084ca4',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'F-BF.3', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/a9084ca4-1.jpg'],
    prompt: `f(z) = 9,000(0.66)”

The given function f models the number of advertisements a company sent to its clients each year, where x represents the number of years

since 1997, and 0 < x < 5. If y = f(z) is graphed in the xy-plane, which of the following is the best interpretation of the y-intercept of the

graph in this context?`,
    choices: [
      `The minimum estimated number of advertisements the company sent to its clients during the 5 years was 1,708.`,
      `The minimum estimated number of advertisements the company sent to its clients during the 5 years was 9,000.`,
      `The estimated number of advertisements the company sent to its clients in 1997 was 1,708.`,
      `The estimated number of advertisements the company sent to its clients in 1997 was 9,000.`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The y-intercept of a graph in the xy-plane is the point where x = 0. For the given function f, the y-intercept of the graph of y

= f(a) in the xy-plane can be found by substituting 0 for x in the equation y = 9,000(0.66)”, which gives y = 9,000(0.66)°. This is

equivalent to y = 9,000(1), or y = 9,000. Therefore, the y-intercept of the graph of y = f(z) is (0, 9,000). It’s given that the function f

models the number of advertisements a company sent to its clients each year. Therefore, f(x) represents the estimated number of

advertisements the company sent to its clients each year. It's also given that x represents the number of years since 1997. Therefore, 7 = 0

represents 0 years since 1997, or 1997. Thus, the best interpretation of the y-intercept of the graph of y = f(z) is that the estimated number of

advertisements the company sent to its clients in 1997 was 9,000.

Choice A is incorrect and may result from conceptual or calculation errors.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '371cbf6b',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-SSE.3', 'N-RN.2'],
    images: ['/questions/371cbf6b-1.jpg'],
    prompt: `(ax +3)(5x? — bx +4) = 20x? -9x2-2x +12
The equation above is true for all x, where a and b are constants. What is the value of ab ?`,
    choices: [
      `18`,
      `20`,
      `24`,
      `40`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. If the equation is true for all x, then the expressions on both sides of the equation will be equivalent. Multiplying the
polynomials on the left-hand side of the equation gives 5ae _ abx? +4ax+1 5x? —3bx +12. On the right-hand side of the equation,
the only xterm is ~9x2. Since the expressions on both sides of the equation are equivalent, it follows that — abx2 +14 5x2 =— Qx2,
which can be rewritten as (- ab+1 5)x? —— Qx2. Therefore, —@b +15 = —9, which gives ab = 24.
Choice A is incorrect. If @D) = 18, then the coefficient of x? on the left-hand side of the equation would be —18 + 15 = —3, which doesn't
equal the coefficient of x2 —Q, on the right-hand side. Choice B is incorrect. If @D) = 20, then the coefficient of x? on the left-hand side of
the equation would be —20 + 15 = —5, which doesn't equal the coefficient of x2, —Q, on the right-hand side. Choice D is incorrect. If
ab = 40, then the coefficient of X? on the left-hand side of the equation would be —-40 + 15 = —25, which doesn't equal the coefficient of
x2, —Q, on the right-hand side.`,
  },
  {
    id: 'c3b116d7',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-APR.6', 'A-SSE.2', 'A-SSE.3', 'N-RN.2'],
    images: ['/questions/c3b116d7-1.jpg'],
    prompt: `Which of the following expressions is(are) a factor of 3? + 20a — 63?
lL 2-9
Wl. 3a — 7`,
    choices: [
      `lonly`,
      `ll only`,
      `land Il`,
      `Neither I nor Il`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. The given expression can be factored by first finding two values whose sum is 20 and whose product is 3(—63), or —189.
Those two values are 27 and —7. It follows that the given expression can be rewritten as 3a? + 27x — 7x — 63. Since the first two terms of
this expression have a common factor of 3x and the last two terms of this expression have a common factor of —7, this expression can be
rewritten as 3x(x + 9) — 7(x + 9). Since the two terms of this expression have a common factor of (x + 9), it can be rewritten as
(3a — 7)(x + 9). Therefore, expression Il, 3a — 7, is a factor of 32” + 20x — 63, but expression I, x — 9, is not a factor of 32? + 20x — 63.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'b8f13a3a',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/b8f13a3a-1.jpg'],
    prompt: `Function f is defined by f(x) = —a® + b, where aand b are constants. In the xy-plane, the graph of y = f(x) — 12has ay-intercept at

(0, —B). The product of a and bis 320. What is the value of a?`,
    correctAnswer: `20`,
    rationale: `The correct answer is 20. It's given that f(x) = —a* + b. Substituting —a® + b for f(a) in the equation y = f(x) — 12 yields y = —a” +b

— 12. It's given that the y-intercept of the graph of y= f(x) — 12is (0, —B). Substituting 0 for x and -8 for y in the equation y = —a”

+ b—12yields —3 = —a° + b— 12, whichis equivalent to — 3 = —1 + b— 12, or —-B = b— 13. Adding 13 to both sides of this

equation yields 36 = b. It's given that the product of a and bis 320, orab = 320. Substituting is for bin this equation yields (a)(+8) = 320.

Dividing both sides of this equation by 6 yields a = 20.`,
  },
  {
    id: '46308566',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/46308566-1.jpg'],
    prompt: `r? + gr = Ir —55
In the given equation, g is an integer constant. The given equation has no real solutions. What is the largest possible value of g?`,
    correctAnswer: `16`,
    rationale: `The correct answer is 16. A quadratic equation of the form ax? + bx + c = 0, where a, b, and care constants, has no real solution if and only if
its discriminant, b? — 4ac, is negative. It’s given that in the equation r? + gr = 2r — 55, qis an integer constant. Subtracting 2r and adding 55
to both sides of this equation yields r? + gr — 2r + 55 = 0, orr? + (q- 2)r + 55 = 0. In this equation, a = 1,b = q— 2, andc= 55.
Substituting 1 for a, q— 2 for b, and 55 for cin the discriminant expression yields (q — 2)? - 4(1) (55), or (q— 2)? — 220. Since the value of
the discriminant must be negative, it follows that (q — 2)” — 220 < 0, or (q— 2)” < 220. This is equivalent to |g — 2| < 220, or —V220
< q—2 < 220. Adding 2 to each part of this inequality yields 2 — /220 < q < 24+ 220. Since 220 is approximately 14.83, it follows
that —12.83 < q < 16.83. Since q is an integer, the largest possible value of qis 16.`,
  },
  {
    id: '38c90632',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-APR.6', 'A-SSE.2', 'A-SSE.3', 'N-RN.2'],
    images: ['/questions/38c90632-1.jpg'],
    prompt: `The expression oy is equivalent to 2 + east’ where p and ware constants. What is the value of w?`,
    correctAnswer: `27`,
    rationale: `The correct answer is 27. The given expression 2 + HT can be rewritten with the common denominator a(x + 51). To add the two terms of
this expression, £ can be rewritten as ao and THD can be rewritten as Fer: Therefore, the expression £ + Gi can be rewritten
+51 aha A +w)x+51, A . . +w)t+51; .

as a + wets’ which is equivalent to ae, or see Since aaaBIy is equivalent to eee and these expressions
have equivalent denominators, these expressions must also have equivalent numerators. It follows that 29x + 102 = (p+ w)x + 51p. In this
equation, the x-coefficients must be equal and the constant terms must be equal. Therefore, p + w = 29 and 51p = 102. Dividing both sides of
51p = 102 by 51 yields p = 2. Substituting 2 for pin p + w = 29 yields 2 + w = 29. Subtracting 2 from both sides of this equation yields w
= 27. Therefore, the value of w is 27.`,
  },
  {
    id: '9654add7',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/9654add7-1.jpg'],
    prompt: `F(x) = —500x? +25,000x

The revenue F(x), in dollars, that a company receives from sales of a product is given by the function f above, where x is the unit price, in

dollars, of the product. The graph of y = f(x) in the xy-plane intersects the x-axis at 0 and a. What does a represent?`,
    choices: [
      `The revenue, in dollars, when the unit price of the product is $0`,
      `The unit price, in dollars, of the product that will result in maximum revenue`,
      `The unit price, in dollars, of the product that will result in a revenue of $0`,
      `The maximum revenue, in dollars, that the company can make`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. By definition, the y-value when a function intersects the x-axis is 0. It's given that the graph of the function intersects the x-

axis at 0 and a, that x is the unit price, in dollars, of a product, and that FX), where Y = f(x), is the revenue, in dollars, that a company

receives from the sales of the product. Since the value of a occurs when Y = O, ais the unit price, in dollars, of the product that will result in a

revenue of $0.

Choice A is incorrect. The revenue, in dollars, when the unit price of the product is $0 is represented by f(x), when X = 0. Choice B is incorrect.

The unit price, in dollars, of the product that will result in maximum revenue is represented by the x-coordinate of the maximum of f. Choice D is

incorrect. The maximum revenue, in dollars, that the company can make is represented by the y-coordinate of the maximum of f.`,
  },
  {
    id: '34847f8a',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-SSE.3', 'N-RN.2'],
    images: ['/questions/34847f8a-1.jpg'],
    prompt: `2 + 3 xt+t

x-2 x+5 9 (x-2)(x+5)
The equation above is true for all X > 2, where r and t are positive constants. What is the value of rt ?`,
    choices: [
      `—20`,
      `15`,
      `20`,
      `60`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. To express the sum of the two rational expressions on the left-hand side of the equation as the single rational expression on
the right-hand side of the equation, the expressions on the left-hand side must have the same denominator. Multiplying the first expression by
x+5 2(x +5) x-2 3(x —2)
— results in ————————, and multiplying the second expression by ———— results in —-—-——————, so the given equation can
x-5 (x —2)(x +5) x-2 (x —2)(x +5)

2(x +5) 3(x —2) m+t 2x +10 3x-6 mx+t
be rewritten as ————._ + SS. = ————_, or —_ +. Fr.
(x-2)( +5) (K-2)(K+5) (K-2)(K+5) (K-2)(K45) (K-2)(K+5) — (K-2)(K +5)
Since the two rational expressions on the left-hand side of the equation have the same denominator as the rational expression on the right-hand
side of the equation, it follows that (2x +1 0) + (3x _ 6) =x +f. Combining like terms on the left-hand side yields 5x +4 =x +f, soit
follows that f= 5 and t = 4. Therefore, the value of /T is (5)(4) = 20.
Choice A is incorrect and may result from an error when determining the sign of either r or t. Choice B is incorrect and may result from not
2(x +5) 3(x —2) m+t
distributing the 2 and 3 to their respective terms in —————. +. —._ = — ——. Choice D is incorrect and may
(x—2)(x+5) (x-2)(x+5) (x -2)(x +5)

result from a calculation error.`,
  },
  {
    id: '263f9937',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/263f9937-1.jpg'],
    prompt: `Growth of a Culture of Bacteria
Day Number of bacteria per
milliliter at end of day
2 UX
A culture of bacteria is growing at an exponential rate, as shown in the table above. At this rate, on which day would the number of bacteria per
milliliter reach 5.12 x 10°?`,
    choices: [
      `Day 5`,
      `Day 9`,
      `Day 11`,
      `Day 12`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The number of bacteria per milliliter is doubling each day. For example, from day 1 to day 2, the number of bacteria increased
from 2.5 x 10° to 5.0 x 10°. At the end of day 3 there are 10° bacteria per milliliter. At the end of day 4, there will be 10° x 2 bacteria per milliliter.
At the end of day 5, there will be (1 0° x 2) x 2, or 10° x (27) bacteria per milliliter, and so on. At the end of day d, the number of bacteria will be 10°
x (24 ~ 3), If the number of bacteria per milliliter will reach 5.12 x 108 at the end of day d, then the equation 1 o0® x (29 ~ 3) =5.12x1 08
must hold. Since 5.12 x 108 can be rewritten as 512 x 10®, the equation is equivalent to 29-3 =512. Rewriting 512 as 29 gives d - 3= 9, sod
= 12. The number of bacteria per milliliter would reach 5.12 x 108 at the end of day 12.
Choices A, B, and C are incorrect. Given the growth rate of the bacteria, the number of bacteria will not reach 5.12 x 108 per milliliter by the end of
any of these days.`,
  },
  {
    id: '6ce95fc8',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/6ce95fc8-1.jpg'],
    prompt: `2x*-2=2x+3
Which of the following is a solution to the equation above?`,
    choices: [
      `2`,
      `1—./11
1`,
      `—+/11
2`,
      `1+./11
; 2`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. A quadratic equation in the form ax? + bx +c =0, where a, b, and c are constants, can be solved using the quadratic
—b+y b?-4ac 2
formula: X = — 4a Subtracting 2X +3 from both sides of the given equation yields 2x“ —2x —5 =O. Applying the
a
~(-2)+ (-2)*-4(2)(-5
quadratic formula, where @ = 2, b= —2,andc = —5, yields x = a This can be rewritten as
2+ 44 [nda an 2+2/ 11
x= a Since ./ 44 = (1 1), or 24/ 11, the equation can be rewritten as X = a Dividing 2 from both the
44 TT 1-14 14/71 -
numerator and denominator yields 7 or a Of these two solutions, only > is present among the choices. Thus,
the correct choice is D.
Choice A is incorrect and may result from a computational or conceptual error. Choice B is incorrect and may result from using
—b+ b*—4ac —b+ b*—4ac
x= rr instead of X = a as the quadratic formula. Choice C is incorrect and may result from rewriting
V 44 as 4,/ 11 instead of 2,/ 11.`,
  },
  {
    id: '4dd4efcf',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/4dd4efcf-1.jpg'],
    prompt: `f(z) = ax? +4r+c¢
In the given quadratic function, a and c are constants. The graph of y = f(z) in the xy-plane is a parabola that opens upward and has a vertex at
the point (h, k), where hand kare constants. If k < Q and f(—9) = (3), which of the following must be true?
Le<0
ILa>1`,
    choices: [
      `lonly`,
      `ll only`,
      `land Il`,
      `Neither I nor Il`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that the graph of y= f(x) in the xy-plane is a parabola with vertex (h, k). If f(—9) = f(3), then for the graph of
y = f(z), the point with an x-coordinate of —9 and the point with an x-coordinate of 3 have the same y-coordinate. In the xy-plane, a parabola is
asymmetric graph such that when two points have the same y-coordinate, these points are equidistant from the vertex, and the x-coordinate of
the vertex is halfway between the x-coordinates of these two points. Therefore, for the graph of y = f(z), the points with x-coordinates —9 and
3 are equidistant from the vertex, (h, k), and h is halfway between —9 and 3. The value that is halfway between —9 and 3 is 388 | or —3.
Therefore, h = —3. The equation defining f can also be written in vertex form, f(x) = a(x — h)? + k. Substituting —3 for h in this equation
yields f(x) = a(a — (—3))? + k, or f(x) = a(x +3)? + k. This equation is equivalent to f(a) = a(x? + 62 + 9) +k, or f(x) = ax?
+ 6azx + 9a + k. Since f(x) = ax* + 4¢ + cit follows that 6a = 4 and 9a + k = c. Dividing both sides of the equation 6a = 4 by 6 yields
a= 4, ora= 2. Since 2 < 1 it's not true that a > 1. Therefore, statement Il isn't true. Substituting 2 for ain the equation 9a + k=c
yields 9(3) +k=c,or6+k=c. Subtracting 6 from both sides of this equation yields k = c — 6. If k < 0, then c — 6 < 0,orc < 6. Sincec
could be any value less than 6, it's not necessarily true that c < 0. Therefore, statement | isn't necessarily true. Thus, neither | nor Il must be true.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'f5aa5040',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/f5aa5040-1.jpg'],
    prompt: `In the xy-plane, a line with equation 2y = c for some constant c intersects a parabola at exactly one point. If the parabola has equation
y = —2x? + Qa, what is the value of c?`,
    correctAnswer: `20.25,81/4`,
    rationale: `The correct answer is #. The given linear equation is 2y = c. Dividing both sides of this equation by 2 yields y = . Substituting z for yin the
equation of the parabola yields > = —2x? + 9x. Adding 2x? and —9z to both sides of this equation yields 27? — 9x + z = 0. Since it's
given that the line and the parabola intersect at exactly one point, the equation 27? — 9x + oa = 0 must have exactly one solution. An equation
of the form Ax? + Ba + C = 0, where A, B, and C are constants, has exactly one solution when the discriminant, B? — 4.AC, is equal to 0.
In the equation 2x” — 9x + $ =0,where A = 2, B= —9, and C = $, the discriminant is (-9)? _ 4(2)(€). Setting the discriminant equal
to Oyields (9)? - 4(2)(£) = 0, or 81 — 4c = 0. Adding 4c to both sides of this equation yields 81 = 4c. Dividing both sides of this
equation by 4 yields c= #. Note that 81/4 and 20.25 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'ea6d05bb',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-SSE.3', 'N-RN.2'],
    images: ['/questions/ea6d05bb-1.jpg'],
    prompt: `The expression (32 — 23)(19z + 6) is equivalent to the expression ax? + bx + c, where a, b, and c are constants. What is the value of b?`,
    correctAnswer: `-419`,
    rationale: `The correct answer is —419. It's given that the expression (3a — 23)(19x + 6) is equivalent to the expression ax? + ba + c, where a, b, and c
are constants. Applying the distributive property to the given expression, (32 — 23)(19x + 6), yields (3x) (19x) + (3x)(6) — (23)(192)
— (23) (6), which can be rewritten as 57x? + 182 — 437x — 138. Combining like terms yields 57x? — 419a — 138. Since this expression is
equivalent to ax? + ba + c, it follows that the value of bis —419.`,
  },
  {
    id: '722de804',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/722de804-1.jpg'],
    prompt: `(a —47)? =1
What is the sum of the solutions to the given equation?`,
    correctAnswer: `94`,
    rationale: `The correct answer is 94. Taking the square root of each side of the given equation yields « — 47 = 1 or x — 47 = —1. Adding 47 to both sides
of the equation + — 47 = 1 yields x = 48. Adding 47 to both sides of the equation x — 47 = —1 yields x = 46. Therefore, the sum of the
solutions to the given equation is 48 + 46, or 94.`,
  },
  {
    id: 'e833de9a',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/e833de9a-1.jpg'],
    prompt: `2 2
a +y° = 36
y=mrzt+ 4
In the given system of equations, m and b are negative constants. In the xy-plane, the graphs of the equations in the given system intersect at
the point (—5, y), where y < 0. Which expression represents the value of b?`,
    choices: [
      `S
5 vil`,
      `mp`,
      `—20m + 4V11`,
      `20m — 4V 11`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It’s given that the graphs of 2? + y? = 36 andy = mz+ 4, where m and b are negative constants, intersect at the point (
—5, y) in the xy-plane. It follows that this intersection point represents a solution to the given system of equations. Substituting —5 for x in the
equation x? + y = 36yields (—5)” + y = 36, or 25+ y? = 36. Subtracting 25 from each side of this equation yields y? = 11. It's also
given that y < 0, so taking the negative square root of each side of this equation yields y = —v11. Substituting —5 for x and —V/11 for yin
the equation y = ma + £ yields —/11 = m(—5) + 4, or —V11 =—5m+ 4. Adding 5m to each side of this equation yields 5m — V11
= 4. Multiplying each side of this equation by 4 yields 4(5m —v 1) = b. Applying the distributive property to the left-hand side of this
equation yields 20m — 4/11 = b. Therefore, the expression 20m — 4/11 represents the value of b.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'd8789a4c',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-APR.6', 'A-SSE.2', 'A-SSE.3', 'N-RN.2'],
    images: ['/questions/d8789a4c-1.jpg'],
    prompt: `x°-¢

x—b
In the expression above, b and c are positive integers. If the expression is equivalent to X +) and xX ¥ D, which of the following could be the
value of c ?`,
    choices: [
      `4`,
      `6`,
      `8`,
      `10`,
    ],
    answerIndex: 0,
    rationale: `x°-¢
Choice A is correct. If the given expression is equivalent to X +), then Xb =X +b, where x isn’t equal to b. Multiplying both sides of this
x-
F _hy 2 p= (x —p). si he F . ee .
equation by X — D yields x c= (x +b (x b). Since the right-hand side of this equation is in factored form for the difference of squares,
the value of c must be a perfect square. Only choice A gives a perfect square for the value of c.
Choices B, C, and D are incorrect. None of these values of c produces a difference of squares. For example, when 6 is substituted for c in the
2_ 2_

; ; _ x°-6 9 . x-6 ;

given expression, the result is Xb . The expression X* — 6 can't be factored with integer values, and therefore Xb isn’t equivalent to
x- x-

X+Db.`,
  },
  {
    id: '58b4c6f3',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/58b4c6f3-1.jpg'],
    prompt: `The function h is defined by h (x) = a® + b, where a and bare positive constants. The graph of y = h (2) in the xy-plane passes through the
points (0, 10) and (2, 13). What is the value of ab?`,
    choices: [
      `13`,
      `18`,
      `c. 20`,
      `26`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It’s given that function h is defined by h(x) = a” + b, where a and b are positive constants. It's also given that the graph of
y = h(a) in the xy-plane passes through the point (0, 10). Substituting 0 for z and 10 for h(x) in the equation h(x) = a® + byields 10 = a®
+ b. Since a° = 1, this equation can be rewritten as 10 = 1 + b. Subtracting 1 from both sides of this equation yields 9 = b. Substituting 9 for
bin the equation h(x) = a* + byields h(x) = a® + 9. It's also given that the graph of y = h(x) in the xy-plane passes through the point
(2, 13). Substituting 2 for x and 13 for h(z) in the equation h(x) = a® + Yyields 13 = a? + 9. Subtracting 9 from both sides of this equation
yields 4 = a”. Taking the square root of both sides of this equation yields 2 = a and —2 = a. Since ais positive, it follows that 2 = a. Since 9
= band 2 = a, it follows that the value of abis (2) (9), or 18.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '5da5c665',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/5da5c665-1.jpg'],
    prompt: `4x? —5¢2—5=0
What is the greatest solution to the given equation?`,
    choices: [
      `g‘
5 V105`,
      `ota”
5 _ 105`,
      `a
5 V105`,
      `at 7”`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. The solutions to a quadratic equation of the form ax? + ba + c = 0, where a, b, and care constants, can be calculated
using the quadratic formula z = abby bl dao ve The given equation is of this form, where a = 4, b = —5, and c = —5. Substituting these values
. . . —(—5)44/ (-5)?—4(4)(—5 /XELBO . . Fie
into the quadratic formula yields x = aa orr= Sev 25480 These solutions can be rewritten as x = Says | rr = 2
+ ae Since 3 + we is greater than 3 — 8 it follows that the greatest solution to the given equation is 2 + ue.
Choice A is incorrect. This is the least, not the greatest, solution to the given equation.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'a1e65979',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/a1e65979-1.jpg'],
    prompt: `The function f is a quadratic function. In the xy-plane, the graph of y = f (z) has a vertex at (1, 9) and passes through the points (2, 33) and

(—1, 105). What is the value of f (—2) — f (0)?`,
    choices: [
      `81`,
      `129`,
      `c. 192`,
      `225`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It's given that function f is a quadratic function, and in the xy-plane, the graph of y = f(a) has a vertex at (1, 9). In the xy-

plane, the graph of a quadratic function with a vertex at (h, k) has an equation of the form y = a(x — h)? + k, where ais a constant.

Therefore, function f can be written as f (x) = a(x — 1)? + 9. It’s also given that the graph of y= f(x) passes through the point (2, 33).

Substituting 2 for x and 33 for f(x) in the equation f (x) = a(x — 1)? +9 yields 33 = a(2 — 1)? + 9, or 33 = a + 9. Subtracting 9 from

both sides of this equation yields 24 = a. Substituting 24 for a in the equation f (x) = a(x — 1)? + 9 yields f(z) = 24(2 — 1)? + 9. The

value of f(—2) can be found by substituting —2 for « in function f. Therefore, f (—2) = 24(—2 — 1)? + 9, which yields f(—2) = 24(9) + 9,

or f(—2) = 225. The value of f(0) can be found by substituting 0 for x in function f. Therefore, f (0) = 24(0 — 1)” + 9, which yields (0)

= 24+ 9,or f(0) = 33. It follows that f(—2) — f(0) = 225 — 33, or f(—2) — f(0) = 192.

Choice A is incorrect and may result from conceptual or calculation errors.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect. This is the value of f(—2), not the value of f(—2) — f(0).`,
  },
  {
    id: '00165291',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-APR.6', 'A-SSE.2', 'A-SSE.3', 'N-RN.2'],
    images: ['/questions/00165291-1.jpg'],
    prompt: `The expression 6x4 + 31x? + 35 can be rewritten as (3x? +a) (2x? + b), where a and bare positive integers, or as (3x? +c) (2x? + d),
where c and d are positive nonintegers. What is the value of a + c?`,
    correctAnswer: `15.5,31/2`,
    rationale: `The correct answer is 15.5. It's given that 6x4 + 31x? + 35 can be rewritten as (3x? + a) (22? + d), where a and b are positive integers. The
expression (3a? + a) (2x? + b) can be rewritten as 624 + 3bx?2+ 2ax? + ab, or 624 + (3b + 2a)x? + ab. Therefore, the expression 624
+ (3b + 2a)x? + abis equivalent to 6x4 + 312? + 35. It follows that 3b + 2a = 31 and ab = 35. Since aand bare positive integers and ab
= 35, the possible values of a and b are 1 and 35, 5 and 7, 7 and 5, and 35 and 1, respectively. Of these options, the only pair that satisfies the
equation 3b + 2a = 31is a = 5 and b = 7, since 3(7) + 2(5) = 31. It’s also given that 624 + 31x? + 35 can be rewritten as (32? + c) (22?
+ d), where c and d are positive nonintegers. The expression (32? + c) (2x? + d) can be rewritten as 624 + 3dx? + 2cx? + cd, or 6x4
+ (3d + 2c)x? + cd. Therefore, the expression 64 + (3d+ 2c)x? + ed is equivalent to 674 + 312? + 35. It follows that 3d + 2c = 31
and cd = 35. Since it's given that c and dare positive nonintegers, it follows that c and d are not zero. Thus, dividing both sides of the equation
cd = 35 by cyields d= 3%. Substituting 3 for din the equation 3d + 2c = 31 yields 3 (#8) + 2c = 31, or 2% + 2c = 31. Multiplying both
sides of this equation by cyields c (48 + 2c) = e(31), or 105 + 2c? = 31c. Subtracting 31c from both sides of this equation yields 105
+ 2c? — 31c = 0, or 2c? — 31c+ 105 = 0. This equation can be rewritten as 2c? — 10c — 21c + 105 = O. Since the first two terms of the
expression 2c? — 10c — 21c + 105 have a common factor of 2c and the last two terms of the expression 2c? — 10c — 21c+ 105 havea
common factor of 21, the expression 2c? — 10¢ — 21c+ 105 can be rewritten as 2c(c _ 5) - 21(c - 5). Since each term of this expression
has a common factor of (c — 5), the expression 2c(c — 5) — 21(c — 5) can be rewritten as (c — 5)(2c — 21). Thus, the equation 2c” — 31¢
+ 105 = 0 can be rewritten as (c— 5)(2c — 21) = 0. It follows that c= 5 orc = aL Since cis a positive noninteger, it follows that c = 2
or c= 10.5. Substituting 5 for a and 10.5 for c into the expression a + cyields 5 + 10.5, or 15.5. Therefore, the value of a + cis 15.5. Note
that 15.5 and 31/2 are examples of ways to enter a correct answer.
Alternate approach: The correct answer is 15.5. It's given that 6x4 + 31x? + 35 can be rewritten as (3a? + a) (2x? + b), where a and b are
positive integers. The expression (3x? +a) (22? + b) can be rewritten as 6x4 + 3bx? + 2ax? + ab, or 6x4 + (3b + 2a)x? + ab. Therefore,
the expression 624 + (3b + 2a)x? + abis equivalent to 6x4 + 31x? + 35. It follows that 3b + 2a = 31 and ab = 35. Since it's given that a
and bare positive integers, it follows that a and b are not zero. Thus, dividing both sides of the equation ab = 35 bya yields b = 3.
Substituting 3 for bin the equation 3b + 2a = 31 yields 3 (%) + 2a = 31,or 105. + 2a = 31. Multiplying both sides of this equation by a
yields 105 + 2a? = 31a. Subtracting 31a from both sides of this equation yields 2a? — 31a + 105 = 0. This equation can be rewritten as 2a?
— 10a — 21a + 105 = 0. Since the first two terms of the expression 2a” — 10a — 21a + 105 have a common factor of 2a and the last two
terms of the expression 2a? — 10a— 21a + 105 have a common factor of 21, the expression 2a? — 10a — 21a + 105 can be rewritten as
2a(a — 5) — 21(a — 5). Since each term of this expression has a common factor of (a — 5), the expression 2a(a — 5) — 21(a — 5) canbe
rewritten as (a — 5)(2a — 21). Thus, the equation 2a” — 31a + 105 = 0 can be rewritten as (a — 5) (2a — 21) = 0. It follows that a= 5 or
a= 2. Since ais a positive integer, it follows that q@ = 5. It's also given that 624 + 31a? + 35 can be rewritten as (32? +c) (2x? + d),
where c and d are positive nonintegers. The expression (32? + c) (22? + d) can be rewritten as 624 + 3dx? + 2cx? + cd, or 624 + (3d
+ 2c)x? + cd. Therefore, the expression 624 + (3d + 2c)x? + cdis equivalent to 624 + 31a? + 35. It follows that 3d + 2c = 31 and cd
= 35. Since it's given that c and dare positive nonintegers, it follows that c and d are not zero. Thus, dividing both sides of the equation cd = 35
by c yields d = 3%. Substituting 3% for din the equation 3d + 2c = 31 yields 3 (*) + 2c = 31, or 108 + 2c = 31. Multiplying both sides of
this equation by c yields 105 + 2c? = 3lc. Subtracting 31c from both sides of this equation yields 2c? — 31¢ + 105 = 0. Since the equations
2a? — 31a + 105 = Oand 2c? — 31c + 105 = 0 represent the same equation, it follows that a is equal to c. Therefore, c = 5 or c= 3h

Since c is a positive noninteger, it follows that c = 2, or c= 10.5. Substituting 5 for a and 10.5 for cin the expression a + c yields 5 + 10.5,
or 15.5. Therefore, the value of a+ cis 15.5. Note that 15.5 and 31/2 are examples of ways to enter a correct answer.`,
  },
  {
    id: '7bd10ef3',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/7bd10ef3-1.jpg'],
    prompt: `2x*-4x =t
In the equation above, t is a constant. If the equation has no real solutions, which of the following could be the value of t ?`,
    choices: [
      `-3`,
      `—1`,
      `1`,
      `3`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. The number of solutions to any quadratic equation in the form ax? +bx+c= 0, where a, b, and c are constants, can be
found by evaluating the expression b2 —44aC, which is called the discriminant. If the value of b2 —4 Cis apositive number, then there will be
exactly two real solutions to the equation. If the value of D2 — 44 is zero, then there will be exactly one real solution to the equation. Finally, if
the value of b2 —44C is negative, then there will be no real solutions to the equation.
The given equation 2x2 —4y =f is a quadratic equation in one variable, where t is a constant. Subtracting t from both sides of the equation
gives 2x2 —4yx—f=0. In this form, a= 2, b = —4,and ¢ = —f. The values of t for which the equation has no real solutions are the same
values of t for which the discriminant of this equation is a negative value. The discriminant is equal to (-4)? _- 4(2)(—2); therefore,
(—4)? _ 4(2)(-2) < 0. Simplifying the left side of the inequality gives 16 + 8f < 0. Subtracting 16 from both sides of the inequality and then
dividing both sides by 8 gives f < — 2. Of the values given in the options, — 3 is the only value that is less than — 2. Therefore, choice A must
be the correct answer.
Choices B, C, and D are incorrect and may result from a misconception about how to use the discriminant to determine the number of solutions
of a quadratic equation in one variable.`,
  },
  {
    id: 'de91a6fc',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'F-BF.3', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/de91a6fc-1.jpg'],
    prompt: `A certain bowl was sold online for prices varying between $7 and $13. The number of bowls sold can be modeled by a quadratic function based

on the price, where 5 bowls were sold for $12 each and the maximum of 9 bowls were sold for $10 each. According to the model, what is the

number of bowls that were sold for $8 each?`,
    correctAnswer: `5`,
    rationale: `The correct answer is 5. It's given that the number of bowls sold can be modeled by a quadratic function based on the price, where a maximum

of 9 bowls were sold for $10 each and 5 bowls were sold for $12 each. This quadratic function can be defined by an equation of the form N (p)

= a(p— hy? + k,where N(p) is the number of bowls sold when the price is $p each, and a, h, and k are constants such that the function

reaches its maximum value, k, when p = h. Since the model indicates the maximum number of bowls sold is 9 when the price is $10 each,

N(p) reaches its maximum value, 9, when p = 10. Therefore, k = 9 and h = 10. Substituting 10 for h and 9 for kin the function N (p)

= a(p— hy? + kyields N (p) = a(p — 10)? + 9. Since the model indicates the number of bowls sold is 5 when the price is $12 each, the

value of N(p) is 5 when p = 12. Substituting 12 for p and 5 for N(p) in the equation N (p) = a(p — 10)” + Qyields 5 = a(12 — 10)? +9,

or 5 = 4a + 9. Subtracting 9 from both sides of this equation yields —4 = 4a. Dividing both sides of this equation by 4 yields —1 = a.

Therefore, the model can be represented by the equation N (p) = —(p — 10)? + 9. Substituting 8 for p in this equation yields N (8) =

—(8— 10)? +9, or N(8) = —4+ 9, or N(8) = 5. Therefore, according to the model, the number of bowls sold for $8 each was 5.`,
  },
  {
    id: '8462b105',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/8462b105-1.jpg'],
    prompt: `The function f gives the product of a number, x, and a number that is 91 more than x. Which equation defines f?`,
    choices: [
      `f(t) =2? +2491`,
      `f(z) = 27 +91`,
      `f(z) = 274 91x`,
      `f(x) = 2? 4+ 91r+91`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It’s given that the function f gives the product of a number, x, and a number that is 91 more than x. A number that is 91

more than x can be represented by the expression x + 91. Therefore, f can be defined by the equation f(x) = x(x + 91), or f(x) =2

+ 91x.

Choice A is incorrect and may result from conceptual or calculation errors.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'ce579859',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-REI.10', 'F-BF.3', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/ce579859-1.jpg'],
    prompt: `A model estimates that at the end of each year from 2015 to 2020, the number of squirrels in a population was 150% more than the number of
squirrels in the population at the end of the previous year. The model estimates that at the end of 2016, there were 180 squirrels in the
population. Which of the following equations represents this model, where n is the estimated number of squirrels in the population ¢ years after
the end of 2015 andt < 5?`,
    choices: [
      `n = 72(1.5)'`,
      `n = 72(2.5)*`,
      `n = 180(1.5)`,
      `n = 180(2.5)'`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Since the model estimates that the number of squirrels in the population increased by a fixed percentage, 150%, each year,
the model can be represented by an exponential equation of the form n = a(1 + Ga) where a is the estimated number of squirrels in the
population at the end of 2015, and the model estimates that at the end of each year, the number is ph more than the number at the end of the
previous year. Since the model estimates that at the end of each year, the number was 150% more than the number at the end of the previous
year, p = 150. Substituting 150 for pin the equation n = a(1 + a) yields n = a(1 + 150)! which is equivalent ton = a(1 + 1.5)', orn
= a(2.5)’. It's given that the estimated number of squirrels at the end of 2016 was 180. This means that when t = 1, n = 180. Substituting 1
for t and 180 for nin the equation n = (2.5)! yields 180 = a(2.5)4, or 180 = 2.5a. Dividing each side of this equation by 2.5 yields 72 = a.
Substituting 72 for a in the equation n = a(2.5)* yields n = 72(2.5)*.
Choice A is incorrect. This equation represents a model where at the end of each year, the estimated number of squirrels was 150% of, not
150% more than, the estimated number at the end of the previous year.
Choice C is incorrect. This equation represents a model where at the end of each year, the estimated number of squirrels was 150% of, not
150% more than, the estimated number at the end of the previous year, and the estimated number of squirrels at the end of 2015, not the end of
2016, was 180.
Choice D is incorrect. This equation represents a model where the estimated number of squirrels at the end of 2015, not the end of 2016, was
180.`,
  },
  {
    id: '5355c0ef',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-SSE.3', 'N-RN.2'],
    images: ['/questions/5355c0ef-1.jpg'],
    prompt: `0.362 + 0.632 + 1.17

The given expression can be rewritten as a(4a:? + 7% + 13), where a is a constant. What is the value of a?`,
    correctAnswer: `09,9/100`,
    rationale: `The correct answer is .09. It's given that the expression 0.36x? + 0.632 + 1.17 can be rewritten as a(4x? +724 + 13). Applying the
distributive property to the expression a(4a? + 72+ 13) yields 4ax? + Tax + 13a. Therefore, 0.36x? + 0.63 + 1.17 can be rewritten as
daa? + Tax + 13a. It follows that in the expressions 0.362? + 0.632 + 1.17 and 4ax? + Tax + 13a, the coefficients of x? are equivalent,
the coefficients of x are equivalent, and the constant terms are equivalent. Therefore, 0.36 = 4a, 0.63 = 7a, and 1.17 = 13a. Solving any of
these equations for a yields the value of a. Dividing both sides of the equation 0.36 = 4a by 4 yields 0.09 = a. Therefore, the value of ais
0.09. Note that .09 and 9/100 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'c81b6c57',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-APR.6', 'A-SSE.2', 'A-SSE.3', 'N-RN.2'],
    images: ['/questions/c81b6c57-1.jpg'],
    prompt: `In the expression 3(2x? +pxt+ 8) —1 6x(p 7 4), pis a constant. This expression is equivalent to the expression 6x2 —155x +24. What
is the value of p ?`,
    choices: [
      `-3`,
      `7`,
      `13`,
      `155`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Using the distributive property, the first given expression can be rewritten as 6x2 + 3px + 24 — 16px - 64x + 24, and then
rewritten as 6x2 + (3p - 16p - 64)x + 24. Since the expression 6x? + (3p - 16p - 64)x + 24 is equivalent to 6x2 - 155x + 24, the coefficients of
the x terms from each expression are equivalent to each other; thus 3p — 16p — 64 = -155. Combining like terms gives -13p - 64 = -155.
Adding 64 to both sides of the equation gives -13p = —71. Dividing both sides of the equation by -13 yields p = 7.
Choice A is incorrect. If p = —3, then the first expression would be equivalent to 6x2 — 25x + 24. Choice C is incorrect. If p = 13, then the first
expression would be equivalent to 6x2 — 233x + 24. Choice D is incorrect. If p = 155, then the first expression would be equivalent to 6x2 - 2,079x
+24.`,
  },
  {
    id: 'd139cf4b',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/d139cf4b-1.jpg'],
    prompt: `f(t) = 55t — 2t?
The function f is defined by the given equation. The function gis defined by g(t) = f(t) + 3. Which expression represents the maximum value
of g(t)?`,
    choices: [
      `3+(¥)
55)?`,
      `3+ 2(7)
55)?`,
      `3—2(48)
55)?`,
      `3— (2)`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It's given that function g is defined by g(t) = f(t) + 3and that f(t) = 55t — 2t?. Substituting 55¢ — 2¢? for f(t) in g(t)
= f(t) + 3yields g(t) = 55t— 2¢? + 3, or g(t) = —2t? + 55t+ 3. The maximum value of g(t) can be found by completing the square to
rewrite the equation defining g in the form 9(t) = a(t — hy? + k, where the maximum value of the function is k, which occurs when t = h, and
ais anegative constant. The equation g(t) = —2t? + 55¢ + 3is equivalent to g(t) = —2(t? — 33+) + 3, which can be rewritten as g(t) =
2 2 . . woe
—2(? =_ St + (#)’) +3+ 2(58)?, or g(t) = —2(t _ 3B) +3+ 2(2) . This equation is in the form g(t) = a(t — hy? + k, where
a=-2,h= 3 andk = 3+ 2( 58)”. Thus, the maximum value of g(t) is 3 + 2(38)?.
Alternate approach: Since the function f is a quadratic function, the maximum value of f(t) occurs at the value of ¢ that’s halfway between the
two zeros of the function. The zeros of function f can be found by substituting 0 for f(t) in the equation defining f, which yields 0 = 55¢ — 2t?.
This equation can be rewritten as 0 = t(55 — 2t). By the zero product property, it follows that t = 0 or 55 — 2¢ = 0. Subtracting 55 from each
side of the equation 55 — 2t = Oyields —2t = —55. Dividing each side of this equation by —2 yields t = 3B. Therefore, the zeros of function f
55
are 0 and 3B. The value that’s halfway between 0 and B can be found by calculating the average of 0 and 8, which is aa or 3B. It follows
that the maximum of function f occurs when t = 8. Substituting 5% for ¢ in the equation defining function f yields t(#) = 55(#)
- 2(58)?, which is equivalent to f(¥%) = 5 _ 2(3). Multiplying 5 by 4 in this equation to get a common denominator yields f(¥%)
= 4(3) _— 2(55), or f(%) = 2(3), which is equivalent to t(#) = 2(58)?. Thus, the maximum value of f(t) is 2( 38)”, Since the
equation defining g(t) is g(t) = f(t) + 3, the maximum value of g(t) is 3 greater than the maximum value of f(¢). It follows that the maximum
value of g(t) is 3+ 2(58)?.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '66bce0c1',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/66bce0c1-1.jpg'],
    prompt: `Vv 2x+6+4=x+3
What is the solution set of the equation above?`,
    choices: [
      `{-1}`,
      `{5}`,
      `{-1, 5}`,
      `{0, —1, 5}`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Subtracting 4 from both sides of »/ 2x +6 +4 =X + 3isolates the radical expression on the left side of the equation as
follows: \\/ 2X +6 =X —1. Squaring both sides of 1 2X +6 =X —1 yields 2x +6 = x? — 2x +1. This equation can be rewritten as a
quadratic equation in standard form: x? —4x—5=0. One way to solve this quadratic equation is to factor the expression x? —4x —5by
identifying two numbers with a sum of —4 and a product of — 5. These numbers are — 5 and 1. So the quadratic equation can be factored as
(x _ 5)(x + 1) = 0). It follows that 5 and — 1 are the solutions to the quadratic equation. However, the solutions must be verified by checking
whether 5 and— 1 satisfy the original equation, x/ 2x +6 +4 =x +3. When X = —1, the original equation gives
Vv 2(- 1 ) +6+4= (- 1 ) +3, or 6 =2, which is false. Therefore, — 1 does not satisfy the original equation. When X = 5, the original
equation gives 2(5) +6 +4=5+3, or 8 =8, which is true. Therefore, X = 5 is the only solution to the original equation, and so the
solution set is {5}.
Choices A, C, and D are incorrect because each of these sets contains at least one value that results in a false statement when substituted into
the given equation. For instance, in choice D, when 0 is substituted for x into the given equation, the result is + 2(0) +6+4= (0) +3, or
/ 6 +4 =3. This is not a true statement, so 0 is not a solution to the given equation.`,
  },
  {
    id: '9afe2370',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.1', 'F-IF.2', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/9afe2370-1.jpg'],
    prompt: `The population P of a certain city y years after the last census is modeled by the equation below, where ris a constant and P, is the population

when y = 0.

P=Po(t +r”

If during this time the population of the city decreases by a fixed percent each year, which of the following must be true?`,
    choices: [
      `r<—1`,
      `-1<r<0`,
      `0<r<1`,
      `r>1`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. The term (1 + r) represents a percent change. Since the population is decreasing, the percent change must be between 0%

and 100%. When the percent change is expressed as a decimal rather than as a percent, the percentage change must be between 0 and 1.

Because (1 +r) represents percent change, this can be expressed as 0< 1+1< 1. Subtracting 1 from all three terms of this compound inequality

results in-1<r<0.

Choice A is incorrect. If r< -1, then after 1 year, the population P would be a negative value, which is not possible. Choices C and D are incorrect.

For any value of r > 0,1 +r> 1, and the exponential function models growth for positive values of the exponent. This contradicts the given

information that the population is decreasing.`,
  },
  {
    id: '3d12b1e0',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/3d12b1e0-1.jpg'],
    prompt: `—16x? — 8% +c=0
In the given equation, cis a constant. The equation has exactly one solution. What is the value of c?`,
    correctAnswer: `-1`,
    rationale: `The correct answer is —1. A quadratic equation in the form ax? +bat+ce= 0, where a, b, and c are constants, has exactly one solution when
its discriminant, b? — 4ac, is equal to 0. In the given equation, —16z2 — 8a + c = 0,a = —16and b = —8. Substituting —16 for a and —8 for
bin b? — 4acyields (—8)? — 4(—16)(c), or 64 + 64c. Since the given equation has exactly one solution, 64 + 64c = 0. Subtracting 64 from
both sides of this equation yields 64c = —64. Dividing both sides of this equation by 64 yields c = —1. Therefore, the value of cis —1.`,
  },
  {
    id: 'c8db0e19',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REL.2'],
    prompt: `1 —
Tey + ryz = Bye
In the given equation, z, y, and z are positive numbers. Which expression is equivalent to y?`,
    choices: [
      `12x22?
4a—3z`,
      `VV 12022?
1`,
      `3az?—42?z
/ 1`,
      `3az2—4a2z`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It’s given that in the equation zit ayz= aL, Z, y, and Z are positive numbers. Multiplying both sides of this equation by
Tey Y: Byz
the least common denominator of 12xyz yields 1ayz(qe + xyz) = 12zy2( 3), which gives Sa + 1227y?z? = Se, or 3z
+ 12x7y?2? = Az. Subtracting 3z from both sides of this equation yields 1227y? 2? = 4x — 3z. Dividing both sides of this equation by
12272? yields y? = 1. Taking the square root of both sides of this equation yields y = +4/ ay. Since y is a positive number, the
expression ,/ Sm is equivalent to y.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '7101',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    prompt: `(a—1)? =-4

How many distinct real solutions does the given equation have?`,
    choices: [
      `Exactly one`,
      `Exactly two`,
      `Infinitely many`,
      `Zero`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. Any quantity that is positive or negative in value has a positive value when squared. Therefore, the left-hand side of the given

equation is either positive or zero for any value of x. Since the right-hand side of the given equation is negative, there is no value of x for which

the given equation is true. Thus, the number of distinct real solutions for the given equation is zero.

Choices A, B, and C are incorrect and may result from conceptual errors.`,
  },
  {
    id: '5acbdc30',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.1', 'F-IF.2', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/5acbdc30-1.jpg'],
    prompt: `The function f is defined by f(x) = 56(0.19)”. For any positive integer n, the value of f(m) is p% less than the value of f(n — 1). Whatis the

value of p?`,
    choices: [
      `19`,
      `44`,
      `c. 56`,
      `81`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. For a function of the form f (x) = a(b)”, where a and b are constants and b < 1, the value of f(x) decreases by 100(1

— b)% for every increase of x by 1. In the given function, a = 56 and b = 0.19. Therefore, for the given function, the value of f(x) decreases

by 100(1 — 0.19)%, or 81%, for every increase of x by 1. It’s given that the value of f(m) is p% less than the value of f(m — 1). The increase

from z = n— 1 tox = ncan be expressed as n — (n — 1), whichis equivalent tom — n + 1, or 1. Since there is an increase by 1 from n — 1

to 1, it follows that the value of f(m) is 81% less than the value of f(n — 1). Thus, the value of p is 81.

Choice A is incorrect and may result from conceptual or calculation errors.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.

Question ID: e€9349667
Assessment Test Domain Skill Difficulty Standard ID
SAT Math Advanced Math Nonlinear Hard New Jersey
equations inone | i'M cep 4 A-REI.1 A-REI.2
variable and AREL4 AREL7 —- ASSE2
systems of
equations in two
variables
Question
y=x?+2x+1
xt+y+1=0
If (x4 yd) and (x2,y2) are the two solutions to the system of equations above, what is the value of ¥4 + Yo?
Answer
A.-3
B.-2
c.-1
D. 1
Correct Answer: D
Rationale
Choice D is correct. The system of equations can be solved using the substitution method. Solving the second equation for y gives y = -x - 1.
Substituting the expression —x - 1 for y into the first equation gives —x - 1 = x2 + 2x + 1. Adding x + 1 to both sides of the equation yields x2 + 3x
+2 =0. The left-hand side of the equation can be factored by finding two numbers whose sum is 3 and whose product is 2, which gives (x + 2)(x
+1) = 0. Setting each factor equal to 0 yields x + 2 = 0 and x + 1 = 0, and solving for x yields x = —2 or x = —1. These values of x can be substituted
for x in the equation y = -x — 1 to find the corresponding y-values: y = -(-2) - 1 = 2-1=1 andy =-(-1)- 1=1-1=0. It follows that (—2, 1)
and (-1, 0) are the solutions to the given system of equations. Therefore, (x1, y1) = (-2, 1), (Xz Yo) = (-1, 0), andy; typ =1+0=1.
Choice A is incorrect. The solutions to the system of equations are (x1, y;) = (-2, 1) and (x9, yz) = (-1, 0). Therefore, -3 is the sum of the x-
coordinates of the solutions, not the sum of the y-coordinates of the solutions. Choices B and C are incorrect and may be the result of
computation or substitution errors.`,
  },
  {
    id: 'c95686e9',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.10', 'A-SSE.1', 'F-BF.3', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/c95686e9-1.jpg'],
    prompt: `h(t) =—16t? + b
The function h estimates a ball's height, in feet, above a floor ¢ seconds after the ball is released, where bis a constant. The function estimates
that the ball is 19.36 feet above the floor when it is released at t = 0. How many seconds after being released does the function estimate the
ball will reach the floor?`,
    correctAnswer: `1.1,11/10`,
    rationale: `The correct answer is 1.1. It's given that h(t) = —16t? + b estimates a ball's height, in feet, above a floor t seconds after the ball is released,
where b is a constant. It's also given that the function estimates that the ball is 19.36 feet above the floor when it is released at t = 0.
Substituting 19.36 for h(t) and 0 for ¢ in the given function yields 19.36 = —16(0)? + b, or 19.36 = b. Substituting 19.36 for b in function h
yields h(t) = —16t? + 19.36. When the ball reaches the floor, its height is 0 feet above the floor. Substituting 0 for h(t) yields 0 = —16¢?
+ 19.36. Adding 16t? to both sides of this equation yields 16¢2 = 19.36. Dividing both sides of this equation by 16 yields t? = 1.21. Taking
the positive square root of both sides of this equation yields £ = 1.1. Therefore, the function estimates that the ball will reach the floor 1.1
seconds after being released. Note that 1.1 and 11/10 are examples of ways to enter a correct answer.

Question ID: boO3adde3
Assessment Test Domain Skill Difficulty Standard ID
SAT Math Advanced Math Nonlinear Hard New Jersey
equations inone | i'M cep 4 A-REI.1 A-REI.2
variable and AREL4 AREL7 —- ASSE2
systems of
equations in two
variables
Question
6
if u —3 = ——, whatis tin terms of u?
t-2
Answer
1
A.t=—
u
2u+9
B. [= ——
u
1
c. t= ——
u-3
2u
Dd. f= ——
u-3
Correct Answer: D
Rationale
Choice D is correct. Multiplying both sides of the given equation by f — 2 yields (t _ 2)(u _- 3) = 6. Dividing both sides of this equation by
; 6 ; ; ; Ce 6 ; ;
U—3 yields t—2 = ———. Adding 2 to both sides of this equation yields f= t—— +2, which can be rewritten as
u-3 u-3
6 , 2u-3) | . . a . a
t= 7-3 + 73 Since the fractions on the right-hand side of this equation have a common denominator, adding the fractions yields
u- u-
6+2(u—3) oe a 6+2u-6
t= 7-3 APPlying the distributive property to the numerator on the right-hand side of this equation yields f = 7-3 which
u- u-
a 2u
is equivalent to f = ———.
u-3
Choices A, B, and C are incorrect and may result from various misconceptions or miscalculations.`,
  },
  {
    id: '7bf77c19',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/7bf77c19-1.jpg'],
    prompt: `The functions p and r are defined by the equations shown, where a and b are integer constants such that a < band b< 0. If y= p(x) andy
= r (2) are graphed in the xy-plane, which of the following equations displays, as a constant or coefficient, the y-coordinate of the y-intercept of
the graph of the corresponding function?
|. p(x) = a(4.1)* +b
r(x) = a(4.1)7*°`,
    choices: [
      `lonly`,
      `Il only`,
      `land Il`,
      `Neither I nor Il`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that a and b are integer constants such that @ < bandb < 0. The y-coordinate of the y-intercept of the graph of a
function is the value of the function when z = 0. Equation | is p (%) = a(4.1)* + b. Substituting 0 for x in this equation yields p (0) = a(4.1)°
+ b, which can be rewritten as p(0) = a(1) + B, or p(0) = a + b. Therefore, the y-coordinate of the y-intercept of the graph of y = p(x) is a
+ b. Equation | has a coefficient of a and a constant b. Thus, the value of the y-coordinate of the y-intercept, a + b, is not displayed as a constant
or coefficient in equation |. Equation Il is r (x) = a(4.1)7*?. Similarly, substituting 0 for x in this equation yields r (0) = a(4.1)°*?, which can
be rewritten as r (0) = a(4.1)?. Since b < 0, the value of (4.1)? is not equal to 1. Thus, the value of a(4.1)? is not equal to a. The value of
a(4.1)° is also not equal to b, since there is no pair of integers a and b such that a(4.1)° = b. Thus, the value of the y-coordinate of the y-
intercept for this equation is a(4.1)?, which is not displayed in equation II as a constant or coefficient. The coefficient in equation Il is a, and the
only constant, b, appears in the exponent. Therefore, neither equation | nor equation II displays, as a constant or coefficient, the y-coordinate of
the y-intercept of the graph of the corresponding function.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '7dbd46d9',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/7dbd46d9-1.jpg'],
    prompt: `8&+y=—11
2a? = y+341
The graphs of the equations in the given system of equations intersect at the point (z, y) in the xyplane. What is a possible value of a?`,
    choices: [
      `—15`,
      `—11`,
      `2`,
      `8`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that the graphs of the equations in the given system of equations intersect at the point (x, y). Therefore, this
intersection point is a solution to the given system. The solution can be found by isolating yin each equation. The given equation 82 + y = —11
can be rewritten to isolate y by subtracting 8x from both sides of the equation, which gives y = —8x — 11. The given equation 2x? = y + 341
can be rewritten to isolate y by subtracting 341 from both sides of the equation, which gives 2a? — 341 = y. With each equation solved for y,
the value of y from one equation can be substituted into the other, which gives 2a? — 341 = —8x — 11. Adding 82 and 11 to both sides of this
equation results in 2a? + 82 — 330 = 0. Dividing both sides of this equation by 2 results in 2? + 4a — 165 = 0. This equation can be
rewritten by factoring the left-hand side, which yields (x + 15)(a — 11) = 0. By the zero-product property, if (~ + 15)(a — 11) = 0, then
(x + 15) = 0, or (a — 11) = 0. It follows that 2 = —15, or x = 11. Since only —15 is given as a choice, a possible value of x is —15.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'bba18ecb',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/bba18ecb-1.jpg'],
    prompt: `When the quadratic function f is graphed in the xy-plane, where y = f(z), its vertex is (—3, 6). One of the x-intercepts of this graph is

(- i, 0). What is the other x-intercept of the graph?`,
    choices: [
      `(—22,0)`,
      `(—7,0)`,
      `(3,0)`,
      `(77,0)`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Since the line of symmetry for the graph of a quadratic function contains the vertex of the graph, the x-coordinate of the

vertex of the graph of y= f(z) is the x-coordinate of the midpoint of its two x-intercepts. The midpoint of two points with x-coordinates 21 and

2 has x-coordinate x, where 2, = ae It's given that the vertex is (—3, 6) and one of the x-intercepts is (—27,0). Substituting —3 for

eta

Xm and -i for x1 in the equation 2, = ae yields —3 = a Multiplying each side of this equation by 2 yields —6 = —t + 2X9.

Adding Sa to each side of this equation yields tf = 22. Therefore, the other x-intercept is (—4,0).

Choice A is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '668f1863',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.1', 'F-IF.2', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/668f1863-1.jpg'],
    prompt: `Function f is a quadratic function where f(—20) = 0 and f(—4) = 0. The graph of y = f() in the xy-plane has a vertex at (r, —64). What is
the value of r?`,
    correctAnswer: `-12`,
    rationale: `The correct answer is —12. It’s given that function f is a quadratic function where f(—20) = O and f(—4) = 0. It follows that the graph of y
= f(z) in the xy-plane passes through the points (—20, 0) and (—4, 0). When the graph of a quadratic function contains two points (a, 0) and
(b, 0), the x-coordinate of the vertex of the graph is the average of a and b. Therefore, the x-coordinate of the vertex of the graph of y = f(z) is
aA) or —12. It's given that the graph of y = f(a) in the xy-plane has a vertex at (r, —64). It follows that the value of ris —12.`,
  },
  {
    id: '70753f99',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/70753f99-1.jpg'],
    prompt: `The function f is defined by Fix) = (x + 3) + 1) . The graph of f in the xy-plane is a parabola. Which of the following intervals contains the

x-coordinate of the vertex of the graph of f ?`,
    choices: [
      `-4<x<-3`,
      `—3<x<1`,
      `1<x<3`,
      `3<x<4`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. The graph of a quadratic function in the xy-plane is a parabola. The axis of symmetry of the parabola passes through the

vertex of the parabola. Therefore, the vertex of the parabola and the midpoint of the segment between the two x-intercepts of the graph have the

(—3)+(-1)

same x-coordinate. Since f(-3) = fl- 1 ) = 0), the x-coordinate of the vertex is a = —2. Of the shown intervals, only the

interval in choice B contains —2. Choices A, C, and D are incorrect and may result from either calculation errors or misidentification of the graph’s

x-intercepts.`,
  },
  {
    id: '58dcc59f',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/58dcc59f-1.jpg'],
    prompt: `A landscaper is designing a rectangular garden. The length of the garden is to be 5 feet longer than the width. If the area of the garden will be
104 square feet, what will be the length, in feet, of the garden?`,
    correctAnswer: `13`,
    rationale: `The correct answer is 13. Let w represent the width of the rectangular garden, in feet. Since the length of the garden will be 5 feet longer than the
width of the garden, the length of the garden will be W/ + 5 feet. Thus the area of the garden will be w(w + 5). It is also given that the area of
the garden will be 104 square feet. Therefore, W(W +5) = 104, which is equivalent to w?+5w—104 =0. Factoring this equation results
in (w +14 3)(w _ 8) = 0. Therefore, W = 8 and W = — 13. Because width cannot be negative, the width of the garden must be 8 feet. This
means the length of the garden must be 8 + 5 = 13 feet.`,
  },
  {
    id: '30281058',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/30281058-1.jpg'],
    prompt: `In the xy-plane, the graph of y = x? —Q intersects line p at a a) and (5,b), where a and b are constants. What is the slope of line p ?`,
    choices: [
      `6`,
      `2`,
      `-2`,
      `d. —6`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that the graph of y = x? —Qand line p intersect at (1 a) and (5,b). Therefore, the value of y when X = Lis the

value of a, and the value of y when X = 5is the value of b. Substituting 1 for x in the given equation yields y= (4 ? —9, or y=- 8. Similarly,

substituting 5 for x in the given equation yields y = (5)? —9,or y= 16. Therefore, the intersection points are (4 7 8) and (51 6). The slope

16—-(-8) _ 24
of line p is the ratio of the change in y to the change in x between these two points: 5-1 = TT or 6.
Choices B, C, and D are incorrect and may result from conceptual or calculation errors in determining the values of a, b, or the slope of line p.`,
  },
  {
    id: '84dd43f8',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.1', 'F-IF.2', 'F-LE.2', 'F-LE.3'],
    images: ['/questions/84dd43f8-1.jpg'],
    prompt: `For the function f, f(0) = 86, and for each increase in x by 1, the value of f(x) decreases by 80%. What is the value of f(2)?`,
    correctAnswer: `3.44,86/25`,
    rationale: `The correct answer is 3.44. It's given that f(0) = 86 and that for each increase in x by 1, the value of f(x) decreases by 80%. Because the
output of the function decreases by a constant percentage for each 1-unit increase in the value of z, this relationship can be represented by an
exponential function of the form f(x) = a(b)”, where a represents the initial value of the function and b represents the rate of decay,
expressed as a decimal. Because f(0) = 86, the value of a must be 86. Because the value of f(z) decreases by 80% for each 1-unit increase
in a, the value of b must be (1 — 0.80), or 0.2. Therefore, the function f can be defined by f(x) = 86(0.2)”. Substituting 2 for x in this
function yields f(2) = 86(0.2)”, which is equivalent to (2) = 86(0.04), or f(2) = 3.44. Either 3.44 or 86/25 may be entered as the correct
answer.
Alternate approach: It's given that f(0) = 86 and that for each increase in x by 1, the value of f(x) decreases by 80%. Therefore, when x = 1,
the value of f(x) is (100 — 80)%, or 20%, of 86, which can be expressed as (0.20)(86). Since (0.20)(86) = 17.2, the value of f(1) is 17.2.
Similarly, when « = 2, the value of f(z) is 20% of 17.2, which can be expressed as (0.20) (17.2). Since (0.20) (17.2) = 3.44, the value of
f (2) is 3.44. Either 3.44 or 86/25 may be entered as the correct answer.`,
  },
  {
    id: '5910bfff',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/5910bfff-1.jpg'],
    prompt: `D=T-—(100-H)
25
The formula above can be used to approximate the dew point D, in degrees Fahrenheit, given the temperature T, in degrees Fahrenheit, and the
relative humidity of H percent, where H > 50. which of the following expresses the relative humidity in terms of the temperature and the dew
point?`,
    choices: [
      `H=—(D-T)+100
9
25`,
      `H = —(D—T)-—100
9
25`,
      `H= GZ (0 +T)+100
25`,
      `H=—(D+T)-100
9`,
    ],
    answerIndex: 0,
    rationale: `9
Choice A is correct. It’s given that D = T — 55 |! 00- H). Solving this formula for H expresses the relative humidity in terms of the
; ; ; ; Ce 9 a ;
temperature and the dew point. Subtracting T from both sides of this equation yields D — T = — 5 (1 00-— H). Multiplying both sides by
25 25 ; a 25 _ ;
- oO yields — 9 _ T) = 100—H. Subtracting 100 from both sides yields — 9 2 _ T) —100 = —H. Multiplying both sides
25
by — 1 results in the formula 9 2 _- T) +100=H.
Choices B, C, and D are incorrect and may result from errors made when rewriting the given formula.`,
  },
  {
    id: 'ad038c19',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-SSE.3', 'N-RN.2'],
    images: ['/questions/ad038c19-1.jpg'],
    prompt: `b 2
Which of the following is equivalent to (< + 3) ?`,
    choices: [
      `a? + b*
; 2
2
2, b`,
      `a~ + —
4
oat ey be
; 2 2`,
      `2`,
      `a*+ab+—
4`,
    ],
    answerIndex: 3,
    rationale: `a b\\? b b\\ oe _—
Choice D is correct. The expression} @ + 7 can be rewritten as | @+ 7 at 7 . Using the distributive property, the expression yields
(a+ 3 )(a+3)=0%+ a, oF Combining like t! @+ab+2-
= = l]= —— +—— + —. Combining like terms gives —.
2 2 2 2 4 4
Choices A, B, and C are incorrect and may result from errors using the distributive property on the given expression or combining like terms.`,
  },
  {
    id: '9833d0e3',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-REI.10', 'F-BF.3', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/9833d0e3-1.jpg'],
    prompt: `According to a model, the estimated volume of a certain tree in a forest increases by 13.9% for every increase of 100 centimeters in the tree's

height. The equation y = abi00 represents this model, where y represents the estimated volume, in cubic centimeters, of this tree in the forest, x

represents the tree's height, in centimeters, and a and b are constants. In this equation, what is the value of b?`,
    choices: [
      `0.139`,
      `1`,
      `1.139`,
      `13.9`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It's given that equation y = ab 100 represents the model, where y is the estimated volume, in cubic centimeters, of a certain

tree in a forest and z is the tree's height, in centimeters. For an exponential equation of this form to represent a model where the value of y

increases as the value of x increases, it must follow that the values of a and bare positive. It's also given that the tree's estimated volume

increases by 13.9% for every increase of 100 centimeters in the tree's height. Therefore, for every 100-centimeter increase in the tree's height,

the estimated volume of the tree is 1.139 times larger. In other words, ab *f0 = 1.139ab75, which is equivalent to abit bio = 1.139abi0.

Since a and bare positive, dividing both sides of this equation by abi yields bi) — 1.139, or b = 1.139. Therefore, the value of bis 1.139.

Choice A is incorrect. This is the given percent increase in decimal form, not the value of b.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect. This is the given percent increase, not the value of b.`,
  },
  {
    id: '1697ffcf',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/1697ffcf-1.jpg'],
    prompt: `In the xy-plane, the graph of y = 3x? — 14x intersects the graph of Y =X at the points (0, 0) and (a, a). What is the value of a ?`,
    correctAnswer: `5`,
    rationale: `The correct answer is 5. The intersection points of the graphs of y = 3x? — 14x and Y =X can be found by solving the system consisting of
these two equations. To solve the system, substitute x for y in the first equation. This gives X = 3x2 — 14x. Subtracting x from both sides of
the equation gives 0 = 3x? — 15x. Factoring 3X out of each term on the left-hand side of the equation gives 0 = 3x(x _ 5). Therefore, the
possible values for x are 0 and 5. Since y = x, the two intersection points are (0,0) and (5,5). Therefore, @ = 5.`,
  },
  {
    id: '42f8e4b4',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-APR.6', 'A-SSE.2', 'A-SSE.3', 'N-RN.2'],
    images: ['/questions/42f8e4b4-1.jpg'],
    prompt: `One of the factors of 273 + 42x? + 2082 is x + b, where 0 is a positive constant. What is the smallest possible value of b?`,
    correctAnswer: `8`,
    rationale: `The correct answer is 8. Since each term of the given expression, 21° + 42x? + 208z, has a factor of 22, the expression can be rewritten as
2x(x7) + 2a(212x) + 2x(104), or 2x(x? + 21x + 104). Since the values 8 and 13 have a sum of 21 and a product of 104, the expression x”
+ 21x + 104 can be factored as (x + 8)(x + 13). Therefore, the given expression can be factored as 2x(z + 8)(z + 13). It follows that the
factors of the given expression are 2, x, x + 8, and x + 13. Of these factors, only x + 8 and x + 13 are of the form x + b, where b is a positive
constant. Therefore, the possible values of b are 8 and 13. Thus, the smallest possible value of bis 8.`,
  },
  {
    id: '1178f2df',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/1178f2df-1.jpg'],
    prompt: `| 21 | 8 |
| 23 | 8 |
| 25 | —8 |
The table shows three values of x and their corresponding values of y, where y = f(x) + 4 and f is a quadratic function. What is the y-
coordinate of the y-intercept of the graph of y = f(a) in the xy-plane?`,
    correctAnswer: `-2112`,
    rationale: `The correct answer is —2,112. It's given that f is a quadratic function. It follows that f can be defined by an equation of the form f(z)
= a(x - hy? + k, where a, h, and kare constants. It's also given that the table shows three values of x and their corresponding values of Yy
where y = f(x) + 4. Substituting a(a — h)? +k for f(x) inthis equation yields y = a(x — hy? + k-+ 4. This equation represents a
quadratic relationship between x and y, where k + 4 is either the maximum or the minimum value of y, which occurs when x = h. For quadratic
relationships between z and y, the maximum or minimum value of y occurs at the value of x halfway between any two values of a that have the
same corresponding value of y. The table shows that x-values of 21 and 25 correspond to the same y-value, —8. Since 23 is halfway between 21
and 25, the maximum or minimum value of y occurs at an x-value of 23. The table shows that when x = 23, y = 8. It follows that h = 23 and
k + 4 = 8. Subtracting 4 from both sides of the equation k + 4 = 8 yields k = 4. Substituting 23 for h and 4 for kin the equation y
= a(x — hy? +k+A4yields y= a(x — 23)? +444, ory= a(x — 23)? + 8. The value of a can be found by substituting any x-value and its
corresponding y-value for x and y, respectively, in this equation. Substituting 25 for z and —8 for yin this equation yields —8 = a(25 — 23)?
+ 8,or -8= a(2)? + 8. Subtracting 8 from both sides of this equation yields —16 = a(2)”, or —16 = 4a. Dividing both sides of this equation
by 4 yields —4 = a. Substituting —4 for a, 23 for h, and 4 for k in the equation f(x) = a(x — hy? +kyields f(x) = —4(a — 23)? +4.
The y-intercept of the graph of y = f(z) in the xy-plane is the point on the graph where x = 0. Substituting 0 for x in the equation f(x) =
—4(2 — 23)? + Ayields f(0) = —4(0 — 23)? +4,or f(0) = —4(—23)? + 4. This is equivalent to f(0) = —2,112, so the y-intercept of the
graph of y = f(z) in the xy-plane is (0, —2,112). Thus, the y-coordinate of the y-intercept of the graph of y= f(z) in the xy-plane is —2,112.`,
  },
  {
    id: '84e8cc72',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/84e8cc72-1.jpg'],
    prompt: `A quadratic function models the height, in feet, of an object above the ground in terms of the time, in seconds, after the object is launched off an

elevated surface. The model indicates the object has an initial height of 10 feet above the ground and reaches its maximum height of 1,034 feet

above the ground 8 seconds after being launched. Based on the model, what is the height, in feet, of the object above the ground 10 seconds

after being launched?`,
    choices: [
      `234`,
      `778`,
      `970`,
      `1,014`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It's given that a quadratic function models the height, in feet, of an object above the ground in terms of the time, in seconds,

after the object is launched off an elevated surface. This quadratic function can be defined by an equation of the form f(x) = a(x — hy? +k,

where f(x) is the height of the object x seconds after it was launched, and a, h, and k are constants such that the function reaches its

maximum value, k, when x = h. Since the model indicates the object reaches its maximum height of 1,034 feet above the ground 8 seconds

after being launched, f(x) reaches its maximum value, 1,034, when x = 8. Therefore, k = 1,034 and h = 8. Substituting 8 for h and 1,034

for k in the function f(x) = a(a — h)? + kyields f(x) = a(a — 8)? + 1,034. Since the model indicates the object has an initial height of 10

feet above the ground, the value of f(z) is 10 when x = 0. Substituting 0 for x and 10 for f(a) in the equation f(x) = a(x — 8)? + 1,034

yields 10 = a(0 — 8)? + 1,034, or 10 = 64a + 1,034. Subtracting 1,034 from both sides of this equation yields 64a = —1,024. Dividing

both sides of this equation by 64 yields a = —16. Therefore, the model can be represented by the equation f(x) = —16(a — 8)? + 1,034.

Substituting 10 for x in this equation yields f(10) = —16(10 — 8)? + 1,034, or f(10) = 970. Therefore, based on the model, 10 seconds

after being launched, the height of the object above the ground is 970 feet.

Choice A is incorrect and may result from conceptual or calculation errors.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '89fc23af',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-SSE.3', 'N-RN.2'],
    images: ['/questions/89fc23af-1.jpg'],
    prompt: `x?-2x-5
Which of the following expressions is equivalent to —y.3 ?
x-`,
    choices: [
      `x —5 - —
x-3
10`,
      `x — 5 — ——
x-3
8`,
      `x +1—-——
x-3
2`,
      `X +1 -——
x-3`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The numerator of the given expression can be rewritten in terms of the denominator, X — 3, as follows:
x? —2x-5= x? —3x +x —3-2, which is equivalent to x(x _ 3) + (x _ 3) —2.So the given expression is equivalent to
x(x—3)+(x-3)-2 _ x(k-3) _ x-3 2
BS + — — — Since the given expression is defined for X # 3, the expression can be
x-3 x-3 x-3 x-3
; 2
rewritten as X + 1 ————.
x-3
Long division can also be used as an alternate approach. Choices A, B, and C are incorrect and may result from errors made when dividing the
two polynomials or making use of structure.`,
  },
  {
    id: '9a1f1941',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/9a1f1941-1.jpg'],
    prompt: `|4x — 3] = —9
How many solutions does the given equation have?`,
    choices: [
      `Zero`,
      `One`,
      `Two`,
      `Infinitely many`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that |4a — 3] = —9. By the definition of absolute value, the left-hand side of this equation, |42 — 3|, must be
nonnegative. Since the right-hand side of this equation, —9, is negative, it follows that no value of x can make this equation true; therefore, the
given equation has zero solutions.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'd9137a84',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-APR.6', 'A-SSE.2', 'A-SSE.3', 'N-RN.2'],
    images: ['/questions/d9137a84-1.jpg'],
    prompt: `Which expression represents the product of (1~®y3z°) and (24z5 + y82-7)?`,
    choices: [
      `g-2z10 4 yllz-2`,
      `a2z10 4 gb 2?`,
      `c. ge 2y3z10 + yez`,
      `x 2y3z10 + gx Syilz—2`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The product of (2% y3z°) and (x4z5 + yez-") can be represented by the expression (2S y3z°) (x4z° + yez-*).
Applying the distributive property to this expression yields (a~®y3z5) (x4z5) + (2~®y3z5) (y®z—7), or 2 Saty3z52> + 2 Sy3y8z52-7,
This expression is equivalent to g b+4y3 545 + eb y3t8 25-7, or ae 2y3z10 + ge byl 2-2
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '2c5c22d0',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/2c5c22d0-1.jpg'],
    prompt: `y=x?+3x-7
y—5x+8=0
How many solutions are there to the system of equations above?`,
    choices: [
      `There are exactly 4 solutions.`,
      `There are exactly 2 solutions.`,
      `There is exactly 1 solution.`,
      `There are no solutions.`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. The second equation of the system can be rewritten as Y = 5x —8. Substituting 5x —8 fory in the first equation gives
5x -8= x? +3x —T. This equation can be solved as shown below:
x*4+3x-7-—5x+8=0
2_ _
x*-2x+1=0
(x-1)?=0
x=1
Substituting 1 for x in the equation y = 5x — 8 gives y=- 3. Therefore, (4 oo 3) is the only solution to the system of equations.
Choice A is incorrect. In the xy-plane, a parabola and a line can intersect at no more than two points. Since the graph of the first equation is a
parabola and the graph of the second equation is a line, the system cannot have more than 2 solutions. Choice B is incorrect. There is a single
ordered pair (x,y) that satisfies both equations of the system. Choice D is incorrect because the ordered pair (4 _— 3) satisfies both equations
of the system.`,
  },
  {
    id: '6d9e01a2',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/6d9e01a2-1.jpg'],
    prompt: `f(x) = 4x? — 50x + 126

The given equation defines the function f. For what value of x does f(z) reach its minimum?`,
    correctAnswer: `25/4,6.25`,
    rationale: `The correct answer is oan The given equation can be rewritten in the form f(z) = a(x — hy? + k, where a, h, and k are constants. When a

> 0, his the value of x for which f(a) reaches its minimum. The given equation can be rewritten as f(x) = A(a? - Dx) + 126, which is

equivalent to f(x) = 4(2? — De + (22)? — (2)’) + 126. This equation can be rewritten as f(x) = 4((2 _ 50)? — (2)’) +126,

or f(x) = 4(a — 50)? _ 4(22)? + 126, which is equivalent to f(z) = 4(a — 235)? - ah Therefore, h = %, so the value of x for which

f(x) reaches its minimum is %. Note that 25/4 and 6.25 are examples of ways to enter a correct answer.`,
  },
  {
    id: '9f2ecade',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/9f2ecade-1.jpg'],
    prompt: `h(x) =x? + ax*+bx +c
The function h is defined above, where a, b, and c are integer constants. If the zeros of the function are —5, 6, and 7, what is the value of c ?`,
    correctAnswer: `210`,
    rationale: `The correct answer is 210. Since -5, 6, and 7 are zeros of the function, the function can be rewritten as h(x) = (x + 5)(x _- 6)(x _ 7).
Expanding the function yields h(x) _ x? _ 8x? —23x +210. Thus, a= —8,b = —23, andc = 210. Therefore, the value of c is 210.`,
  },
  {
    id: '6011a3f8',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/6011a3f8-1.jpg'],
    prompt: `642? + br + 25 =0
In the given equation, b is a constant. For which of the following values of 6 will the equation have more than one real solution?`,
    choices: [
      `—91`,
      `—80`,
      `5`,
      `40`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. A quadratic equation of the form az? + br+c= 0, where a, b, and c are constants, has either no real solutions, exactly
one real solution, or exactly two real solutions. That is, for the given equation to have more than one real solution, it must have exactly two real
solutions. When the value of the discriminant, or b? — 4ac, is greater than 0, the given equation has exactly two real solutions. In the given
equation, 642? + bx + 25 = 0,a = 64 and c = 25. Therefore, the given equation has exactly two real solutions when (b)? — 4 (64) (25) > 0,
or b? — 6,400 > 0. Adding 6,400 to both sides of this inequality yields b? > 6,400. Taking the square root of both sides of b? > 6,400 yields
two possible inequalities: b < —80 or b > 80. Of the choices, only choice A satisfies b << —80 or b > 80.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'e117d3b8',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-SSE.3', 'N-RN.2'],
    images: ['/questions/e117d3b8-1.jpg'],
    prompt: `If a and c are positive numbers, which of the following is equivalent to (a + ce? -J Q+c?`,
    choices: [
      `a+cC`,
      `a?+c?`,
      `a*+2ac+c*`,
      `d. a*c*`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. Using the property that ./ X ./ Y =4/ XY for positive numbers x and y, with x = (a+ c)3 andy = a+¢, it follows that
Vv (a + cP *Jatc=y (a + c)*. By rewriting (a + c)4 as ((a + c)2)?, it is possible to simplify the square root expression as follows:
V (a+c)*)? =(a+c)? =a*+2ac+c%.
Choice A is incorrect and may be the result of (a + cP ry (a + c). Choice B is incorrect and may be the result of incorrectly rewriting (a +
c)? as a + c2. Choice D is incorrect and may be the result of incorrectly applying properties of exponents.`,
  },
  {
    id: '30596346',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/30596346-1.jpg'],
    prompt: `+(x —k) (16-2?) =0
In the given equation, k is a positive constant. The sum of the solutions to the equation is 59. What is the value of k?`,
    correctAnswer: `59`,
    rationale: `The correct answer is 59. It's given that in the equation +(x _ k) (16 - x”) = 0, kis a positive constant. Multiplying both sides of this
equation by 7 yields (x _ k) (16 - x?) = 0. By the zero product property, it follows that z — k = 0 or 16 — x? = 0. Adding k to both sides of
the equation « — k = 0 yields « = k. Adding ? to both sides of the equation 16 — 2? = O yields 16 = x”. Taking the square root of both
sides of this equation yields 4 = x and —4 = z. Therefore, the solutions to the given equation are k, 4, and —4. It's given that the sum of the
solutions to the equation is 59. Thus, k + 4+ (—4) = 59, ork = 59.`,
  },
  {
    id: '1fe10d97',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/1fe10d97-1.jpg'],
    prompt: `p(t) = 90,000(1.06)*

The given function p models the population of Lowell t years after a census. Which of the following functions best models the population of

Lowell m months after the census?`,
    choices: [
      `r(m) = =—(1.06)”
= 1.06 \\TM”`,
      `r(m) = 90,000(49¢)
= 1.06 \\ 12`,
      `r(m) = 90,000(4%°) ”`,
      `r(m) = 90,000(1.06) ®`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that the function p models the population of Lowell ¢ years after a census. Since there are 12 months in a year, m

months after the census is equivalent to 75 years after the census. Substituting 7) for ¢ in the equation p(t) = 90,000(1.06)* yields p(s)

= 90,000(1.06) ®. Therefore, the function r that best models the population of Lowell m months after the census is r(m)

= 90,000(1.06) 7.

Choice A is incorrect and may result from conceptual or calculation errors.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '2289b199',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-APR.6', 'A-SSE.2', 'A-SSE.3', 'N-RN.2'],
    images: ['/questions/2289b199-1.jpg'],
    prompt: `an? (Vp)
For all positive values of n and p, the given expression is equivalent to which of the following?
14 5
, 0%)
. Snp
yy, Yate?
. 5`,
    choices: [
      `lonly`,
      `ll only`,
      `land Il`,
      `Neither I nor Il`,
    ],
    answerIndex: 2,
    rationale: `1
1 3/p1T pd 175) 3
Choice C is correct. For positive values of a, ¥/a = a. Therefore, the given expression, —“" ? can be rewritten as {o'e)* Applying
5n?(4/p8) 5n2(p8)#
as Ws
properties of exponents, this can be rewritten as cc Lp or a Dividing the numerator and the denominator of this expression by n yields
2k
8 “ 4p!
et which is statement I. Dividing the numerator and the denominator of this expression by np yields af. This expression is equivalent to
(n'lp2) : — ; Yip? 7 :
“—z—. It follows that this expression is equivalent to SS which is statement Il. Therefore, for all positive values of n and p, the given
expression is equivalent to | and Il.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '7eed640d',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/7eed640d-1.jpg'],
    prompt: `h(x) = —16x?+100x +10
The quadratic function above models the height above the ground h, in feet, of a projectile x seconds after it had been launched vertically. If
y= h(x) is graphed in the xy-plane, which of the following represents the real-life meaning of the positive x-intercept of the graph?`,
    choices: [
      `The initial height of the projectile`,
      `The maximum height of the projectile`,
      `The time at which the projectile reaches its maximum height`,
      `The time at which the projectile hits the ground`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The positive x-intercept of the graph of Y= h(x) is a point (x,y) for which Y = O. Since y= h(x) models the height
above the ground, in feet, of the projectile, a y-value of 0 must correspond to the height of the projectile when it is 0 feet above ground or, in other
words, when the projectile is on the ground. Since x represents the time since the projectile was launched, it follows that the positive x-intercept,
(x,0), represents the time at which the projectile hits the ground.
Choice A is incorrect and may result from misidentifying the y-intercept as a positive x-intercept. Choice B is incorrect and may result from
misidentifying the y-value of the vertex of the graph of the function as an x-intercept. Choice C is incorrect and may result from misidentifying the
x-value of the vertex of the graph of the function as an x-intercept.`,
  },
  {
    id: 'f25a34aa',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.1', 'F-IF.2', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/f25a34aa-1.jpg'],
    prompt: `The area of a triangle is equal to x? square centimeters. The length of the base of the triangle is 2x -++ 22 centimeters, and the height of the

triangle is x — 10 centimeters. What is the value of x?`,
    correctAnswer: `110`,
    rationale: `The correct answer is 110. The area of a triangle is equal to one half of the product of the length of the base of the triangle and the height of the

triangle. It's given that the length of the base of the triangle is 2a + 22 centimeters and the height of the triangle is x — 10 centimeters;

therefore, its area is 5 (2x + 22) (x a 10) square centimeters. It's also given that the area of the triangle is equal to x” square centimeters.

Therefore, it follows that = (2x + 22) (« - 10) = 2”. This equation can be rewritten as (2 + 11) (x— 10) = 24,017? + 2—110= 27.

Subtracting x? from both sides of this equation yields « — 110 = 0. Adding 110 to both sides of this equation yields x = 110. Therefore, the

value of x is 110.`,
  },
  {
    id: 'a58232b7',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'F-BF.3', 'F-IF.4', 'F-IF.7', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/a58232b7-1.jpg'],
    prompt: `The functions g and h are defined by the given equations, where x > 0. Which of the following equations displays, as a constant or coefficient,

the minimum value of the function it defines, where x > 0?

1. g(w) = 18(1.16)(1.4)"?
Nl. h(w) = 18(1.4)?*4`,
    choices: [
      `lonly`,
      `Il only`,
      `land Il`,
      `Neither I nor Il`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. A function defined by an equation in the form f(x) = a(b)***, where a, }, and hare positive constants and xz > 0, has a

minimum value of f(0). It's given that function g is defined by g(a) = 18(1.16)(1.4)"*?, which is equivalent to g(x) = 20.88(1.4)"*?.

Substituting 0 for x in this equation yields g(0) = 20.88(1.4)°*?, or 9(0) = 40.9248. Therefore, the minimum value of g(x) is 40.9248, so

g(x) = 18(1.16)(1.4)"*? doesn't display its minimum value as a constant or coefficient. It's also given that function his defined by h(x)

= 18(1.4)7*4. Substituting 0 for x in this equation yields h(0) = 18(1.4)°r4, or h(0) = 69.1488. Therefore, the minimum value of h(x) is

69.1488, so h(x) = 18(1.4)**4 doesn't display its minimum value as a constant or coefficient. Therefore, neither | nor II displays, as a

constant or coefficient, the minimum value of the function it defines, where x > 0.

Choice A is incorrect and may result from conceptual or calculation errors.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'a7711fe8',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.10', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/a7711fe8-1.jpg'],
    prompt: `What is the minimum value of the function f defined by f(x) = (x _ 2)? —4?`,
    choices: [
      `—4`,
      `—2`,
      `2`,
      `4`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. The given quadratic function f is in vertex form, F(x) = (x - hy? +k, where (h k) is the vertex of the graph of Y = Sx)

in the xy-plane. Therefore, the vertex of the graph of Y = Sx) is (2. - 4). In addition, the y-coordinate of the vertex represents either the

minimum or maximum value of a quadratic function, depending on whether the graph of the function opens upward or downward. Since the

leading coefficient of f (the coefficient of the term (x - 2)%) is 1, which is positive, the graph of Y = Sx) opens upward. It follows that at

x= 2, the minimum value of the function f is —4.

Choice B is incorrect and may result from making a sign error and from using the x-coordinate of the vertex. Choice C is incorrect and may result

from using the x-coordinate of the vertex. Choice D is incorrect and may result from making a sign error.`,
  },
  {
    id: '1a722d7d',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.10', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.8', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    prompt: `(x—c)*+160
Let the function p be defined as p(x) = "oe , where c is a constant. If p(c) = 10 , what is the value of pti 2) ?`,
    choices: [
      `10.00`,
      `10.25`,
      `10.75`,
      `11.00`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The value of p(12) depends on the value of the constant c, so the value of c must first be determined. It is given that p(c) =
10. Based on the definition of p, it follows that:
(= (c—c)*+160 _ 10
P 2c
160
— =10
2c
2c=16
c=8
(x —8)* +160
This means that p(x) a 6. for all values of x. Therefore:
p(12)= (12-8)*+160
16

_ 16+160

16
=11
Choice A is incorrect. It is the value of p(8), not p(12). Choices B and C are incorrect. If one of these values were correct, then x = 12 and the
selected value of p(12) could be substituted into the equation to solve for c. However, the values of c that result from choices B and C each result
in p(c) < 10.`,
  },
  {
    id: '0de8359f',
    type: 'mcq',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-CED.1', 'A-CED.2', 'A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.3', 'F-BF.1', 'F-BF.3', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.3', 'F-LE.5'],
    images: ['/questions/0de8359f-1.jpg'],
    prompt: `r (t) = 63t — 2¢?
The function r is defined by the given equation. The function s is defined by s (t) = r (t) + 1. Which expression represents the maximum value
of s(t)?`,
    choices: [
      `1+ (8)
63 )2`,
      `1+ 2()`,
      `1—2(82)?
. 4
63 )2`,
      `1— (8)`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It's given that s (t) = r (t) + 1. Since r (t) = 63¢ — 2¢?, it follows that s (¢) = 63¢ — 2¢? + 1, or s (t) = —2t? + 63¢
+ 1. Fora quadratic function s defined by an equation of the form s (t) = a(t — hy? + k, where a, h, and k are constants and ais negative, the
value of s(t) reaches its maximum, k, when the value of t is h. The equation s (t) = —2t? + 63t-+ 1 can be rewritten in the form s (t)
=a(t— hy? + k by completing the square. The equation s(t) = —2t? + 63¢ + 1 is equivalent to s(t) = —2 (? — Bt) +1lors(t)=
2 2 . . . 2 2
—2 (? — Be + (8) — (8) ) + 1. This equation can be rewritten as s (t) = —2 ((¢ _ 8) _ (8) ) +Lors(t)= —2(¢ — 63)?
+1+ 2(88)?. This equation is in the form s (t) = a(t — hy? +k,wherea = —2,h = 8 andk=1+ 2($8)?. Therefore, the maximum
. 63 \\2
value of s (t) is 1+ 2(2)°.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '58b109d4',
    type: 'gridin',
    topic: 'advanced-math',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-REI.2'],
    images: ['/questions/58b109d4-1.jpg'],
    prompt: `w+ytT=7
20z + 100—y=0
The solution to the given system of equations is (x, y). What is the value of x?`,
    correctAnswer: `-10`,
    rationale: `The correct answer is —10. Adding yto both sides of the second equation in the given system yields 202 + 100 = y. Substituting 202 + 100
for yin the first equation in the given system yields 2” + 20a + 100+ 7 = 7. Subtracting 7 from both sides of this equation yields
x? + 20x + 100 = 0. Factoring the left-hand side of this equation yields (2 + 10)(z + 10) = 0,or(z+ 10)? = 0. Taking the square root of
both sides of this equation yields x + 10 = 0. Subtracting 10 from both sides of this equation yields 2 = —10. Therefore, the value of z is
—10.`,
  },
  {
    id: 'ac472881',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/ac472881-1.jpg'],
    prompt: `12¢+28
w2e28 _ 9 = r(n 8)
In the given equation, s and r are constants, and s > 0. If the equation has infinitely many solutions, what is the value of s?`,
    correctAnswer: `403`,
    rationale: `The correct answer is 403. For a linear equation in one variable to have infinitely many solutions, the coefficients of the variable must be equal
on both sides of the equation and the constant terms must also be equal on both sides of the equation. The given equation can be rewritten as
AGa+7) — 33 =7(x — 8), or 3a + 7 — 35 = r(x — 8). Applying the distributive property to the right-hand side of this equation yields 32 + 7
_ cry = raz — 8r. For this equation to have infinitely many solutions, the coefficients of x must be equal, so it follows that 3 = r. Additionally,
the constant terms must be equal, which means 7 — 33 = —8r. Substituting 3 for r in this equation yields 7 — 45 = —8(3), or 7— a=
—24. Adding a to both sides of this equation yields 7 = —24 + cce Adding 24 to both sides of this equation yields 31 = cre Multiplying both
sides of this equation by 13 yields 403 = s. Therefore, if the equation has infinitely many solutions, the value of s is 403.`,
  },
  {
    id: '3008cfc3',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/3008cfc3-1.jpg'],
    prompt: `The table gives the coordinates of two points on a line in the xy-plane. The y-intercept of the line is (k — 5, b), where k and b are constants. What
is the value of b?`,
    correctAnswer: `33`,
    rationale: `The correct answer is 33. It's given in the table that the coordinates of two points on a line in the xy-plane are (k, 13) and (k + 7, —15). The y-
intercept is another point on the line. The slope computed using any pair of points from the line will be the same. The slope of a line, m, between
any two points, (a1, y) and (x2, yz), on the line can be calculated using the slope formula, m = ee. It follows that the slope of the line
with the given points from the table, (k, 13) and (k + 7,—15), is m= eee which is equivalent to m = 8, or m = —4. It's given that
the y-intercept of the line is (k — 5, 6). Substituting —4 for m and the coordinates of the points (k — 5, b) and (k, 13) into the slope formula
yields —4 = Rey’ which is equivalent to —4 = ee. or —4 = Bot Multiplying both sides of this equation by 5 yields —20 = 13 — b.
Subtracting 13 from both sides of this equation yields —33 = —b. Dividing both sides of this equation by —1 yields b = 33. Therefore, the value
of bis 33.`,
  },
  {
    id: '9b7a1b67',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/9b7a1b67-1.jpg'],
    prompt: `Jy
O x
“12-10 | -8 |-A\\,-4 | -2 |
\\
EEN 4
-12
The graph of line h is shown in the xy-plane. Line k (not shown) is defined by sa + 48y = t, where s and ¢ are constants. If line k is graphed in
this xy-plane, the result is a graph of two linear equations. This system of two linear equations has no solution. Which of the following is NOT a
possible value of t?`,
    choices: [
      `—432`,
      `—9`,
      `c. 72`,
      `288`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that if line k is graphed in the xy-plane with line h, the result is the graph of a system of two linear equations that
has no solution. It follows that line h and line k don't intersect. This means that line k and line h have the same slope and different y-intercepts.
The graph shows that the y-intercept of line h is (0, —9). The y-coordinate of the y-intercept of line k is the value of y when « = Oin the
equation defining line k. Substituting 0 for x in the equation sx + 48y = t yields s (0) + 48y = t, or 48y = t. Dividing both sides of this
equation by 48 yields y = &:- Therefore, the y-coordinate of the y-intercept of line k is & so the y-intercept of line kis (0, 4). Since line k
and line h have different y-intercepts, 4 can't be equal to —9. It follows that ¢ can't be equal to —9 (48), or —432. Thus, —432 isn't a possible
value of t.
Choice B is incorrect. This isn't a possible value of the y-coordinate of the y-intercept of line k, but it is a possible value of t.

Choice C is incorrect. This is the value of s, not a value of ¢ that isn't possible.
Choice D is incorrect. If t = 288, then the y-intercept of line kis (0, 288), or (0, 6), which is different from the y-intercept of line h, (0, —9).
Therefore, 288 is a possible value of t.`,
  },
  {
    id: 'ff501705',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/ff501705-1.jpg'],
    prompt: `3 1,,_ 2 3

g¥— 4t= 37 OY

1 3 9

zeta =pyt a
In the given system of equations, pis a constant. If the system has no solution, what is the value of p?`,
    correctAnswer: `6`,
    rationale: `The correct answer is 6. A system of two linear equations in two variables, x and y, has no solution if the lines represented by the equations in
the xy-plane are parallel and distinct. Lines represented by equations in standard form, Az + By = Cand Dz + Ey= F, are parallel if the
coefficients for x and y in one equation are proportional to the corresponding coefficients in the other equation, meaning 2 = 4; and the lines
are distinct if the constants are not proportional, meaning = is not equal to 2 or Z. The first equation in the given system is ay — 4a = 2
_ ay. Multiplying each side of this equation by 12 yields 18y — 3a = 8— 18y. Adding 18y to each side of this equation yields 36y — 32 = 8
or —3z + 36y = 8. The second equation in the given system is $x + 2 =pyt 4. Multiplying each side of this equation by 2 yields z + 3
= 2py + 9. Subtracting 2py from each side of this equation yields x + 3 — 2py = 9. Subtracting 3 from each side of this equation yields x
— 2py = 6. Therefore, the two equations in the given system, written in standard form, are —3x + 36y = 8 and x — 2py = 6. As previously
stated, if this system has no solution, the lines represented by the equations in the xy-plane are parallel and distinct, meaning the proportion 4
= , or -+ = -* is true and the proportion 4 = 4 is not true. The proportion 4 = 4 is not true. Multiplying each side of the true
proportion, -+ = — by —18 yields 6 = p. Therefore, if the system has no solution, then the value of p is 6.`,
  },
  {
    id: '2937ef4f',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1'],
    images: ['/questions/2937ef4f-1.jpg'],
    prompt: `Hector used a tool called an auger to remove corn from a storage bin at a constant rate. The bin contained 24,000 bushels of corn when Hector
began to use the auger. After 5 hours of using the auger, 19,350 bushels of corn remained in the bin. If the auger continues to remove corn at this
rate, what is the total number of hours Hector will have been using the auger when 12,840 bushels of corn remain in the bin?`,
    choices: [
      `3`,
      `7`,
      `c. 8`,
      `12`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. After using the auger for 5 hours, Hector had removed 24,000 — 19,350 = 4,650 bushels of corn from the storage bin. During
4.650
the 5-hour period, the auger removed corn from the bin at a constant rate of 5 = 930 bushels per hour. Assuming the auger continues
to remove corn at this rate, after x hours it will have removed 930x bushels of corn. Because the bin contained 24,000 bushels of corn when
Hector started using the auger, the equation 24,000 — 930x = 12,840 can be used to find the number of hours, x, Hector will have been using the
auger when 12,840 bushels of corn remain in the bin. Subtracting 12,840 from both sides of this equation and adding 930x to both sides of the
equation yields 11,160 = 930x. Dividing both sides of this equation by 930 yields x = 12. Therefore, Hector will have been using the auger for 12
hours when 12,840 bushels of corn remain in the storage bin.
Choice A is incorrect. Three hours after Hector began using the auger, 24,000 — 3(930) = 21,210 bushels of corn remained, not 12,840. Choice B
is incorrect. Seven hours after Hector began using the auger, 24,000 — 7(930) = 17,490 bushels of corn will remain, not 12,840. Choice C is
incorrect. Eight hours after Hector began using the auger, 24,000 — 8(930) = 16,560 bushels of corn will remain, not 12,840.`,
  },
  {
    id: '9bbce683',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/9bbce683-1.jpg'],
    prompt: `For line h, the table shows three values of x and their corresponding values of y. Line k is the result of translating line h down 5 units in the xy-
plane. What is the x-intercept of line k?`,
    choices: [
      `(— 28,0)`,
      `(— 4,0)`,
      `(-4,0)`,
      `(— 2,0)`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The equation of line h can be written in slope-intercept form y = mz + b, where m is the slope of the line and (0, b) is the
y-intercept of the line. It's given that line h contains the points (18, 130), (23, 160), and (26, 178). Therefore, its slope m can be found as
160-180 or 6. Substituting 6 for m in the equation y = ma + byields y = 6x + b. Substituting 130 for y and 18 for x in this equation yields
130 = 6(18) + 6, or 130 = 108 + b. Subtracting 108 from both sides of this equation yields 22 = b. Substituting 22 for bin y = 6x + b
yields y = 6% + 22. Since line k is the result of translating line h down 5 units, an equation of line kis y = 6x + 22 — 5, ory = 62 + 17.
Substituting 0 for y in this equation yields 0 = 6x + 17. Solving this equation for x yields c = —. Therefore, the x-intercept of line k is
(—“¢;0).
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '2b15d65f',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/2b15d65f-1.jpg'],
    prompt: `An economist modeled the demand Q for a certain product as a linear function of the selling price P. The demand was 20,000 units when the

selling price was $40 per unit, and the demand was 15,000 units when the selling price was $60 per unit. Based on the model, what is the

demand, in units, when the selling price is $55 per unit?`,
    choices: [
      `16,250`,
      `16,500`,
      `16,750`,
      `17,500`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. Let the economist’s model be the linear function Q = MP + D, where Q is the demand, P is the selling price, m is the slope

of the line, and b is the y-coordinate of the y-intercept of the line in the xy-plane, where Y = Q. Two pairs of the selling price P and the demand Q

are given. Using the coordinate pairs (P,Q), two points that satisfy the function are (40, 20,000) and (60, 1 5,000). The slope m of the

Qo-Q, _ a 15,000—20,000
function can be found using the formula 77 = ——————. Substituting the given values into this formula yields (7). = ———————————_,,
PoP, 60-40

or M= —250. Therefore, Q = —250P +D. The value of b can be found by substituting one of the points into the function. Substituting

the values of P and Q from the point (40, 20,000) yields 20,000 = —250(40) + b, or 20,000 = — 10,000 + D. Adding 10,000 to

both sides of this equation yields ) = 30 O00. Therefore, the linear function the economist used as the model is Q = —250P +30,000.

Substituting 55 for P yields Q = — 250(55) +30,000 = 16,250. It follows that when the selling price is $55 per unit, the demand is

16,250 units.

Choices B, C, and D are incorrect and may result from calculation or conceptual errors.`,
  },
  {
    id: 'be9cb6a2',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/be9cb6a2-1.jpg'],
    prompt: `The cost of renting a backhoe for up to 10 days is $270 for the first day and $135 for each additional day. Which of the following equations

gives the cost y, in dollars, of renting the backhoe for x days, where z is a positive integer and x < 10?`,
    choices: [
      `y = 270% — 135`,
      `y = 270a + 135`,
      `y = 135x + 270`,
      `y = 135¢ 4+ 135`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that the cost of renting a backhoe for up to 10 days is $270 for the first day and $135 for each additional day.

Therefore, the cost y, in dollars, for x days, where x < 10, is the sum of the cost for the first day, $270, and the cost for the additional 2 — 1

days, $135(a — 1). It follows that y = 270 + 135(x — 1), which is equivalent to y = 270 + 135x — 135, or y = 1352 + 135.

Choice A is incorrect. This equation represents a situation where the cost of renting a backhoe is $135 for the first day and $270 for each

additional day.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'db422e7f',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/db422e7f-1.jpg'],
    prompt: `Line p is defined by 4y + 8x = 6. Line r is perpendicular to line p in the xy-plane. What is the slope of line r?`,
    correctAnswer: `5,1/2`,
    rationale: `The correct answer is + For an equation in slope-intercept form y = ma + b, m represents the slope of the line in the xy-plane defined by this
equation. It's given that line pis defined by 4y + 8x = 6. Subtracting 8x from both sides of this equation yields Ay = —82 + 6. Dividing both
sides of this equation by 4 yields y = —S2 + 4, ory=—2¢+ 3. Thus, the slope of line pis —2. If line r is perpendicular to line p, then the
slope of line 7 is the negative reciprocal of the slope of line p. The negative reciprocal of —2 is -cy = +. Note that 1/2 and .5 are examples
of ways to enter a correct answer.`,
  },
  {
    id: '45cfb9de',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-SSE.1'],
    images: ['/questions/45cfb9de-1.jpg'],
    prompt: `Adam's school is a 20-minute walk or a 5-minute bus ride away from his house. The bus runs once every 30 minutes, and the number of minutes,
w, that Adam waits for the bus varies between 0 and 30. Which of the following inequalities gives the values of w for which it would be faster for
Adam to walk to school?`,
    choices: [
      `w—-5<20`,
      `W—-5>20`,
      `w+5<20`,
      `W+5>20`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It is given that w is the number of minutes that Adam waits for the bus. The total time it takes Adam to get to school on a
day he takes the bus is the sum of the minutes, w, he waits for the bus and the 5 minutes the bus ride takes; thus, this time, in minutes, is w + 5. It
is also given that the total amount of time it takes Adam to get to school on a day that he walks is 20 minutes. Therefore, w + 5 > 20 gives the
values of w for which it would be faster for Adam to walk to school.
Choices A and B are incorrect because w — 5 is not the total length of time for Adam to wait for and then take the bus to school. Choice C is
incorrect because the inequality should be true when walking 20 minutes is faster than the time it takes Adam to wait for and ride the bus, not
less.`,
  },
  {
    id: 'd4572f55',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/d4572f55-1.jpg'],
    prompt: `t+ 23
0 [e+46
For a linear relationship between z and y, the table gives three values of x and their corresponding values of y, where ¢ is a constant. Which
equation represents this relationship?`,
    choices: [
      `y= —24+t+ 23`,
      `y=2r4+t+23
_ _ 23`,
      `y=—Fr+t+ 46
— 23`,
      `y= 77xr+t+ 46`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that for a linear relationship between z and y, the table gives three values of x and their corresponding values of y.
A linear equation can be written in the form y = ma + b, where m is the slope and (0, b) is the y-intercept of the graph of the equation in the xy-
plane. The slope of a line that passes through the points (21, y1) and (x2, y2) can be calculated using the formula m = a Substituting (
—34, t) and (—17, t + 23) for (#1, y1) and (x2, y2), respectively, in the formula m = an yields m = eS which is equivalent to
m= SaTeare orm = 3B. Based on the table, the graph of this relationship passes through the point (0, t + 46). It follows that b = ¢ + 46.
Substituting 3 for mand t + 46 for bin the equation y = maz + b yields y = Ba +t + 46. Therefore, the equation y= 23. +t+46
represents this relationship.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'f14484a5',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/f14484a5-1.jpg'],
    prompt: `A manufacturing plant makes 10-inch, 9-inch, and 7-inch frying pans. During a certain day, the number of 10-inch frying pans that the
manufacturing plant makes is 4 times the number n of 9-inch frying pans it makes, and the number of 7-inch frying pans it makes is 10. During
this day, the manufacturing plant makes 100 frying pans total. Which equation represents this situation?`,
    choices: [
      `10(4n) + 9n + 7(10) = 100`,
      `10n + 9n+ 7n = 100`,
      `4n+ 10 = 100`,
      `5n+10= 100`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It's given that during a certain day, the number of 9-inch frying pans the manufacturing plant makes is n and the number of 7
-inch frying pans it makes is 10. It's also given that during this day the number of 10-inch frying pans that the manufacturing plant makes is 4
times the number of 9-inch frying pans, or 4n. Therefore, the total number of 7-inch, 9-inch, and 10-inch frying pans the manufacturing plant
makes is n + 10+ 4n, or 5n + 10. It's given that during this day the manufacturing plant makes 100 frying pans total. Thus, the equation 5n
+ 10 = 100 represents this situation.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '107d0c62',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/107d0c62-1.jpg'],
    prompt: `0.102 + 0.20y = 0.17 (x + y)
The equation gives a volume 2, in gallons, of a 10% solution that could be mixed with a volume y, in gallons, of a 20% solution to produce a
17% solution. According to this equation, what volume, in gallons, of the 20% solution could be mixed with 90.0 gallons of the 10% solution to
produce a 17% solution? (Assume that the volume of the mixture is the sum of the volumes of the two solutions before they were mixed.)`,
    correctAnswer: `210`,
    rationale: `The correct answer is 210. It's given that the equation 0.10 + 0.20y = 0.17(a + y) represents mixing a 10% solution and a 20% solution to
obtain a 17% solution. It’s also given that x represents the volume, in gallons, of the 10% solution. If 90.0 gallons of the 10% solution is used, it
follows that 2 = 90.0. Substituting 90.0 for x in the given equation yields 0.10(90.0) + 0.20y = 0.17(90.0+4 y), or 9 + 0.20y = 15.3
+ 0.17y. Subtracting 0.17y from both sides of this equation yields 9 + 0.03y = 15.3. Subtracting 9 from both sides of this equation yields
0.03y = 6.3. Dividing both sides of this equation by 0.03 yields y = 210. Therefore, the volume of the 20% solution that could be mixed with
90.0 gallons of the 10% solution to produce a 17% solution is 210 gallons.`,
  },
  {
    id: '55ea0659',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/55ea0659-1.jpg'],
    prompt: `xa(r—9)+4=19% + 27
In the given equation, ris a positive integer. If the given equation has exactly one solution, what CANNOT be the value of r?`,
    choices: [
      `4`,
      `9`,
      `23`,
      `28`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. In the given equation, x(r — 9) +4= 192+ 27,r isa positive integer. Distributing on the left-hand side of this equation
yields rx — 92 + 4 = 19x + 27. Subtracting 4 from both sides of this equation yields rx — 9x = 19x + 23. Subtracting 19x from both sides
of this equation yields ra — 28a = 23, which can be written as (r — 28) = 23. For this equation to have exactly one solution, the coefficient
of x, (r — 28), cannot be equal to 0. Therefore, 28 CANNOT be the value of r.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '59813abf',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/59813abf-1.jpg'],
    prompt: `38(a — n) = 38y+ 38n
One of the equations in a system of two linear equations is given, where n is a positive constant. The system has no solution. Which equation
could be the second equation in this system?`,
    choices: [
      `4x — 4y = 8n`,
      `4a + 4y = 4n`,
      `4a + 4y = 8n`,
      `4a — 4y = 4n`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. A system of two linear equations in two variables, x and y, has no solution if the lines represented by the equations in the xy-
plane are parallel and distinct. Lines represented by equations in standard form, Ax + By= Cand Dz + Ey = F,are parallel and distinct if
the coefficients of x and y in one equation are proportional to the corresponding coefficients in the other equation, meaning 2 = Zz, and the
constants are not proportional, meaning $ is not equal to 2 nor z. It's given that one of the equations in a system of two linear equations is
38(x — n) = 38y + 38n, where nis a positive constant. Distributing 38 on the left-hand side of this equation yields 38a — 38n = 38y
+ 38n. Adding 38n to both sides of this equation yields 38a = 38y + 76n. Subtracting 38y from both sides of this equation yields 38a — 38y
= 76n. Therefore, the given equation can be written in the form Ax + By= C,where A = 38, B = —38, and C = 76n. The equation in
choice D, 4a — 4y = 4n, is written in the form Dz + Ey = F, where D = 4, FE = —4, and F' = 4n. Using these values, it follows that the
value of 2 is 4, or ithe value of 4 is =, or 4: and the value of = is £, or + since n is a positive constant. Since 2 = 4 and since
£ is not equal to 2 nor Z it follows that the lines represented by these two equations are parallel and distinct. Therefore, the second equation
in this system of equations with no solution could be 4a — 4y = 4n.
Choice A is incorrect. The system consisting of this equation and the given equation has infinitely many solutions rather than no solution.
Choice B is incorrect. The system consisting of this equation and the given equation has one solution rather than no solution.
Choice C is incorrect. The system consisting of this equation and the given equation has one solution rather than no solution.`,
  },
  {
    id: 'b7e6394d',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/b7e6394d-1.jpg'],
    prompt: `Alan drives an average of 100 miles each week. His car can travel an average of 25 miles per gallon of gasoline. Alan would like to reduce his
weekly expenditure on gasoline by $5. Assuming gasoline costs $4 per gallon, which equation can Alan use to determine how many fewer
average miles, m, he should drive each week?`,
    choices: [
      `—m=95

4

25`,
      `——m=5

4

4`,
      `=-m=95

25

4`,
      `== m=5

25`,
    ],
    answerIndex: 3,
    rationale: `4
Choice D is correct. Since gasoline costs $4 per gallon, and since Alan’s car travels an average of 25 miles per gallon, the expression 3 gives
4
the cost, in dollars per mile, to drive the car. Multiplying 3 by m gives the cost for Alan to drive m miles in his car. Alan wants to reduce his
4

weekly spending by $5, so setting 35" equal to 5 gives the number of miles, m, by which he must reduce his driving.

; ; ; ; ; ; — 25
Choices A, B, and C are incorrect. Choices A and B transpose the numerator and the denominator in the fraction. The fraction a would result
in the unit miles per dollar, but the question requires a unit of dollars per mile. Choices A and C set the expression equal to 95 instead of 5,a
mistake that may result from a misconception that Alan wants to reduce his driving by 5 miles each week; instead, the question says he wants to
reduce his weekly expenditure by $5.`,
  },
  {
    id: 'ee2f611f',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-SSE.1'],
    images: ['/questions/ee2f611f-1.jpg'],
    prompt: `A local transit company sells a monthly pass for $95 that allows an unlimited number of trips of any length. Tickets for individual trips cost
$1.50, $2.50, or $3.50, depending on the length of the trip. What is the minimum number of trips per month for which a monthly pass could cost
less than purchasing individual tickets for trips?`,
    correctAnswer: `28`,
    rationale: `The correct answer is 28. The minimum number of individual trips for which the cost of the monthly pass is less than the cost of individual
tickets can be found by assuming the maximum cost of the individual tickets, $3.50. If n tickets costing $3.50 each are purchased in one month,
the inequality 95 < 3.50n represents this situation. Dividing both sides of the inequality by 3.50 yields 27.14 <n, which is equivalent to n > 27.14.
Since only a whole number of tickets can be purchased, it follows that 28 is the minimum number of trips.`,
  },
  {
    id: '25e1cfed',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    prompt: `How many solutions does the equation 10(15a — 9) = —15(6 — 10x) have?`,
    choices: [
      `Exactly one`,
      `Exactly two`,
      `Infinitely many`,
      `Zero`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. Applying the distributive property to each side of the given equation yields 1502 — 90 = —90 + 150z. Applying the
commutative property of addition to the right-hand side of this equation yields 1502 — 90 = 150z — 90. Since the two sides of the equation
are equivalent, this equation is true for any value of x. Therefore, the given equation has infinitely many solutions.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'fdee',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    prompt: `In the xy-plane, line k intersects the y-axis at the point (0, _- 6) and passes through the point (2, 2). If the point (20, w) lies on line k, what is
the value of w ?`,
    correctAnswer: `74`,
    rationale: `The correct answer is 74. The y-intercept of a line in the xy-plane is the ordered pair (x,y) of the point of intersection of the line with the y-axis.
Since line k intersects the y-axis at the point (0, _ 6), it follows that (0, _- 6) is the y-intercept of this line. An equation of any line in the xy-plane
can be written in the form Y = !MX + D, where m is the slope of the line and b is the y-coordinate of the y-intercept. Therefore, the equation of
line k can be written as Y = (NX +(- 6), or Y= MX — 6. The value of m can be found by substituting the x- and y-coordinates from a point on
the line, such as (2,2), for x and y, respectively. This results in 2 = 27m —6. Solving this equation for m gives (mM = 4. Therefore, an equation of
line kis Y= 4x —6. The value of w can be found by substituting the x-coordinate, 20, for x in the equation of line k and solving this equation for
y. This gives y = 4(20) —6, or y = 74. Since w is the y-coordinate of this point, Ww = 74.`,
  },
  {
    id: 'f75bd744',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    prompt: `4x — 6y = 10y+ 2
ty= 1
Yo + 2x
In the given system of equations, t is a constant. If the system has no solution, what is the value of t?`,
    correctAnswer: `8`,
    rationale: `The correct answer is 8. The given system of equations can be solved using the elimination method. Multiplying both sides of the second
equation in the given system by —2 yields —2ty = —1 — 4a, or —1 — 4x = —2ty. Adding this equation to the first equation in the given
system, 4x — 6y = 10y+ 2, yields (4x — 6y) + (—1—4ax) = (10y+ 2) + (—2ty), or —1— 6y = 10y — 2ty + 2. Subtracting 10y from
both sides of this equation yields (—1 — 6y) — (10y) = (10y — 2ty+2)— (10y), or —1 — 16y = —2ty + 2. If the given system has no
solution, then the equation —1 — 16y = —2ty + 2 has no solution. If this equation has no solution, the coefficients of y on each side of the
equation, —16 and —2t, must be equal, which yields the equation —16 = —2t. Dividing both sides of this equation by —2 yields 8 = t. Thus, if
the system has no solution, the value of tf is 8.
Alternate approach: A system of two linear equations in two variables, x and y, has no solution if the lines represented by the equations in the xy-
plane are parallel and distinct. Lines represented by equations in the form Ax + By = C, where A, B, and C are constant terms, are parallel if
the ratio of the x-coefficients is equal to the ratio of the y-coefficients, and distinct if the ratio of the x-coefficients are not equal to the ratio of the
constant terms. Subtracting 10y from both sides of the first equation in the given system yields (4a _ 6y) _ (10y) = (10y + 2) _ (10y),
or 4a — 16y = 2. Subtracting 2x from both sides of the second equation in the given system yields (ty) — (2x) = (4 + 2a) — (2a), or
—2r+ty= +. The ratio of the x-coefficients for these equations is —3, or —t. The ratio of the y-coefficients for these equations is —+-
The ratio of the constant terms for these equations is “A, or + Since the ratio of the x-coefficients, -4, is not equal to the ratio of the
constants, i the lines represented by the equations are distinct. Setting the ratio of the x-coefficients equal to the ratio of the y-coefficients
yields —} = —$- Multiplying both sides of this equation by —16 yields (-4) (—16) = (-%) (—16), or t = 8. Therefore, when ¢t = 8, the
lines represented by these equations are parallel. Thus, if the system has no solution, the value of ¢ is 8.`,
  },
  {
    id: 'b3abf40f',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/b3abf40f-1.jpg'],
    prompt: `F (x) = 2(a — 273.15) + 32
The function F' gives the temperature, in degrees Fahrenheit, that corresponds to a temperature of x kelvins. If a temperature increased by 9.10
kelvins, by how much did the temperature increase, in degrees Fahrenheit?`,
    choices: [
      `16.38`,
      `48.38`,
      `475.29`,
      `507.29`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It’s given that the function F' (x) = 4 (a — 273.15) + 32 gives the temperature, in degrees Fahrenheit, that corresponds to
a temperature of x kelvins. A temperature that increased by 9.10 kelvins means that the value of x increased by 9.10 kelvins. It follows that an
increase in x by 9.10 increases F(x) by (9.10), or 16.38. Therefore, if a temperature increased by 9.10 kelvins, the temperature increased by
16.38 degrees Fahrenheit.
Choice B is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'e6cb2402',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/e6cb2402-1.jpg'],
    prompt: `— A8
3(ka + 13) = Sa +36

In the given equation, k is a constant. The equation has no solution. What is the value of k?`,
    correctAnswer: `9411,.9412,16/17`,
    rationale: `The correct answer is +8. It's given that the equation 3(kar + 13) = Be + 36 has no solution. A linear equation in the form ax + b= cx + d,
where a, b, c, and d are constants, has no solution only when the coefficients of 2 on each side of the equation are equal and the constant terms
aren't equal. Dividing both sides of the given equation by 3 yields kz + 13 = er + 3 orkx+13= be + 12. Since the coefficients of x
on each side of the equation must be equal, it follows that the value of kis i. Note that 16/17, .9411, .9412, and 0.941 are examples of ways to
enter a correct answer.`,
  },
  {
    id: '1a2a0f59',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/1a2a0f59-1.jpg'],
    prompt: `A yoga studio is offering a deal where the first session is free, the second session is half off the regular price, and the remaining sessions are at

the regular price. If the regular price of a session is $25.40, which function f gives the total cost, in dollars, of purchasing x sessions using this

deal, where x > 2?`,
    choices: [
      `f (x) = 25.40(a — 1) + 12.70`,
      `f (x) = 25.40(a — 2) + 12.70`,
      `f (x) = 25.40 (x — 1) + 12.70 (a — 2)`,
      `f (x) = 25.40 (a — 2) + 12.70 (x — 1)`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It's given that the regular price of a session at a yoga studio is $25.40. It's also given that the yoga studio is offering a deal

where the first session is free, or $0; that the second session is half off the regular price, or $25.40 — (4) ($25.40), which is equal to $12.70;

and that the remaining sessions are at the regular price, $25.40. Since x represents the total number of sessions and two sessions have already

been accounted for, the number of remaining sessions can be represented by x — 2. The total cost, in dollars, of purchasing x sessions using

this deal can be represented by the function f(x) = 0 + 12.70+ 25.40(a — 2), or f(a) = 25.40(a — 2) + 12.70.

Choice A is incorrect. The function represents the total cost of purchasing x sessions when the first session is half off the regular price and the

remaining sessions are at the regular price.

Choice C is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '114ae8a9',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/114ae8a9-1.jpg'],
    prompt: `Atrain traveled 173 miles in the first 3 hours of a trip and traveled at an average speed of 53 miles per hour for the remainder of the trip. Which

equation gives the total number of miles, y, the train traveled if the trip was x hours long and x > 3?`,
    choices: [
      `y= 53a + 173`,
      `y= 53a 4+ 14`,
      `y= 14a + 226`,
      `y= 14x + 53`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It’s given that a train traveled 173 miles in the first 3 hours of a trip. It's also given that the train traveled at an average speed

of 53 miles per hour for the remainder of the trip. Since the trip was x hours long, it follows that the remainder of the trip was x — 3 hours.

Therefore, 53(2 — 3) represents the distance, in miles, the train traveled for the remainder of the trip. Adding 173 to 53(2 — 3) gives the total

number of miles, y, the train traveled if the trip was x hours long and > 3. It follows that y = 173 + 53(a — 3), which is equivalent to y

= 173+ 53a — 159, ory = 53a 4+ 14.

Choice A is incorrect. This equation gives the total number of miles, y, the train traveled if the trip was x + 3, not x, hours long.

Choice C is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '8383771a',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/8383771a-1.jpg'],
    prompt: `aty= 20
One of the two equations in a system of linear equations is given. The system has exactly one solution. Which equation could be the second
equation in the system?`,
    choices: [
      `3a + 3y = 60`,
      `—x — y = 40`,
      `3a + 3y=14`,
      `z—y= 20`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. A system of two linear equations in two variables, x and y, has exactly one solution if the graphs of the lines represented by
the equations in the xy-plane have different slopes. In the xy-plane, the slope of a line defined by an equation in the form Ax + By = C, where
A, B, and C are constants, is —4. It's given that one equation in the system is z + y = 20. It follows that for this equation, A=landB=1.
Therefore, the value of -4 is —4, or —1. For the equation in choice D, x — y = 20, A= land B= —1. Therefore, the value of -4 is
-cy or 1. Since the slopes are different, it follows that the system of « + y = 20 and x — y = 20 has exactly one solution. Thus, the second
equation in the system could be x — y = 20.
Choice A is incorrect. The equation 3x + 3y = 60 can be rewritten as x + y= 20. Since x + y = 20 is the same as the given equation, the
system of 3x7 + 3y = 60 andy + y = 20 has infinitely many solutions rather than exactly one solution.
Choice B is incorrect. The equation —x — y = 40 can be rewritten as x + y = —40. The graph of this line has a slope of —1. Since the graphs
of the lines represented by the equations x + y = —40 and x + y = 20 have the same slope in the xy-plane and the equations aren't equivalent,
this system has no solution rather than exactly one solution.
Choice C is incorrect. The equation 32 + 3y = 14 can be rewritten as x + y= 4. The graph of this line has a slope of —1. Since the graphs of
the lines represented by the equations x + y = a and x + y = 20 have the same slope in the xy-plane and the equations aren't equivalent, this
system has no solution rather than exactly one solution.`,
  },
  {
    id: 'b988eeec',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.1', 'F-IF.2', 'F-IF.4', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/b988eeec-1.jpg'],
    prompt: `The functions f and gare defined as f(x) = 4+” —Q9and g(x) = 22 + 21. If the function h is defined as h(x) = f(a) + g(a), whatis the
x-coordinate of the x-intercept of the graph of y = h(x) in the xy-plane?`,
    correctAnswer: `-12`,
    rationale: `The correct answer is —12. It's given that the functions f and gare defined as f(x) = 4a —9and g(x) = 3a + 21. If the function h is
defined as h(x) = f(x) + g(z), then substituting fx —9 for f(x) and 3a + 21 for g(z) in this function yields h(x) = 4x —9+ aa
+ 21. This can be rewritten as h(x) = 4a + 12, or h(x) = x + 12. The x-intercept of a graph in the xy-plane is the point on the graph where
y = 0. The equation representing the graph of y = h(x) is y = x + 12. Substituting 0 for y in this equation yields 0 = x + 12. Subtracting 12
from both sides of this equation yields —12 = 2, or x = —12. Therefore, the x-coordinate of the x-intercept of the graph of y = h(z) in the xy-
plane is —12.`,
  },
  {
    id: '70feb725',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/70feb725-1.jpg'],
    prompt: `During a month, Morgan ran r miles at 5 miles per hour and biked b miles at 10 miles per hour. She ran and biked a total of 200 miles that month,
and she biked for twice as many hours as she ran. What is the total number of miles that Morgan biked during the month?`,
    choices: [
      `80`,
      `100`,
      `c. 120`,
      `160`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The number of hours Morgan spent running or biking can be calculated by dividing the distance she traveled during that
r
activity by her speed, in miles per hour, for that activity. So the number of hours she ran can be represented by the expression 5° and the
; _ _b ; ; ; ;
number of hours she biked can be represented by the expression 70° It's given that she biked for twice as many hours as she ran, so this can
_ _b ry ; ; ; ; ;
be represented by the equation 70 =2 5 , which can be rewritten as ) = 4/-. It’s also given that she ran r miles and biked b miles, and
that she ran and biked a total of 200 miles. This can be represented by the equation f+) = 200. Substituting 41 for b in this equation yields
r+4r=200, or 5r= 200. Solving for r yields F = 40. Determining the number of miles she biked, b, can be found by substituting 40 for rin
r+b =200, which yields 40 +b = 200. Solving for b yields b = 160.
Choices A, B, and C are incorrect because they don't satisfy that Morgan biked for twice as many hours as she ran. In choice A, if she biked 80
miles, then she ran 120 miles, which means she biked for 8 hours and ran for 24 hours. In choice B, if she biked 100 miles, then she ran 100
miles, which means she biked for 10 hours and ran for 20 hours. In choice C, if she biked 120 miles, then she ran for 80 miles, which means she
biked for 12 hours and ran for 16 hours.`,
  },
  {
    id: '590d662d',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/590d662d-1.jpg'],
    prompt: `While walking on a trail, Mary stopped to read a trail sign. The graph shows the total distance y, in meters, Mary had walked on the trail x
minutes after leaving the trail sign.
y
900
| {| | | | [| | | ft ff
got | | | | | | | | |
| {| | | | [| | | ft ff
yop | | | | | | | ft fo
Pf ft tf ft ft ft tT ft yg
goo |_| | | | | | | J)
Pf | |
sof | | | | | | J |
P| | | | er
ao+t| | |e
| | | | bey] | ft
30+ | | 7 | | tt
| | fe | | | | | |
rote | ct
Care ee eee
ioopt—| | | | | | ft |
Pf ft ft tt
ee ee ee
Ol 123 4 5 67 8 9 10
What distance, in meters, did Mary walk on the trail in the 10 minutes after leaving the trail sign?`,
    correctAnswer: `500`,
    rationale: `The correct answer is 500. It's given that the graph shows the total distance y, in meters, Mary had walked on the trail 2 minutes after leaving the
trail sign. The graph represents a linear relationship between time and distance, so the distance walked in a given time interval corresponds to
the change in the y-values over that interval. At x = 0, the graph shows a y-value of 150, and at x = 10, the graph shows a y-value of 650. The
distance Mary walked in the 10 minutes after leaving the trail sign is the difference between these y-values, which can be written as 650 — 150,
or 500. Therefore, the distance, in meters, Mary walked in the 10 minutes after leaving the trail sign is 500.`,
  },
  {
    id: '1a621af4',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-SSE.1'],
    images: ['/questions/1a621af4-1.jpg'],
    prompt: `Anumber z is at most 2 less than 3 times the value of y. If the value of y is —4, what is the greatest possible value of x?`,
    correctAnswer: `-14`,
    rationale: `The correct answer is —14. It's given that a number x is at most 2 less than 3 times the value of y. Therefore, x is less than or equal to 2 less
than 3 times the value of y. The expression 3y represents 3 times the value of y. The expression 3y — 2 represents 2 less than 3 times the value
of y. Therefore, x is less than or equal to 3y — 2. This can be shown by the inequality x < 3y — 2. Substituting —4 for y in this inequality yields
x < 3(—4) — 2 or, x < —14. Therefore, if the value of y is —4, the greatest possible value of zis —14.`,
  },
  {
    id: 'af2ba762',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/af2ba762-1.jpg'],
    prompt: `According to data provided by the US Department of Energy, the average price per gallon of regular gasoline in the United States from September
1, 2014, to December 1, 2014, is modeled by the function F defined below, where Fix) is the average price per gallon x months after September
1.
F(x) =2.74-0.19(x —3)
The constant 2.74 in this function estimates which of the following?`,
    choices: [
      `The average monthly decrease in the price per gallon`,
      `The difference in the average price per gallon from September 1, 2014, to December 1, 2014`,
      `The average price per gallon on September 1, 2014`,
      `The average price per gallon on December 1, 2014`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. Since 2.74 is a constant term, it represents an actual price of gas rather than a measure of change in gas price. To determine
what gas price it represents, find x such that F(x) = 2.74, or 2.74 = 2.74 — 0.19(x — 3). Subtracting 2.74 from both sides gives 0 = —0.19(x — 3).
Dividing both sides by —0.19 results in 0 = x — 3, or x = 3. Therefore, the average price of gas is $2.74 per gallon 3 months after September 1,
2014, which is December 1, 2014.
Choice A is incorrect. Since 2.74 is a constant, not a multiple of x, it cannot represent a rate of change in price. Choice B is incorrect. The
difference in the average price from September 1, 2014, to December 1, 2014, is F(3) — F(0) = 2.74 — 0.19(3 — 3) — (2.74 - 0.19(0 - 3)) = 2.74 -
(2.74 + 0.57) = -0.57, which is not 2.74. Choice C is incorrect. The average price per gallon on September 1, 2014, is F(0) = 2.74 — 0.19(0 — 3) =
2.74 + 0.57 = 3.31, which is not 2.74.`,
  },
  {
    id: 'b9835972',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/b9835972-1.jpg'],
    prompt: `In the xy-plane, line ? passes through the point (0, 0) and is parallel to the line represented by the equation y = 8x + 2. If line 2 also passes
through the point (3, d), what is the value of d?`,
    correctAnswer: `24`,
    rationale: `The correct answer is 24. A line in the xy-plane can be defined by the equation y = ma + b, where mis the slope of the line and b is the y-
coordinate of the y-intercept of the line. It's given that line 7 passes through the point (0, 0). Therefore, the y-coordinate of the y-intercept of line
Z is 0. It's given that line @ is parallel to the line represented by the equation y = 8x + 2. Since parallel lines have the same slope, it follows that
the slope of line 7 is 8. Therefore, line 7 can be defined by an equation in the form y = ma + b, where m = 8 and b = 0. Substituting 8 for m
and 0 for bin y = mz + byields the equation y = 8x + 0, or y = 82. If line 2 passes through the point (3, d), then when x = 3, y = d for
the equation y = 8x. Substituting 3 for x and d for yin the equation y = 8z yields d = 8(3), or d = 24.`,
  },
  {
    id: 'e1248a5c',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    prompt: `In the system of equations below, a and c are constants.
Veytyod
2 3 6
axty=c
If the system of equations has an infinite number of solutions (x.y), what is the value of a?`,
    choices: [
      `1
" 2`,
      `0
1`,
      `c.
2
3`,
      `D.
2`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. A system of two linear equations has infinitely many solutions if one equation is equivalent to the other. This means that
when the two equations are written in the same form, each coefficient or constant in one equation is equal to the corresponding coefficient or
constant in the other equation multiplied by the same number. The equations in the given system of equations are written in the same form, with
x and y on the left-hand side and a constant on the right-hand side of the equation. The coefficient of y in the second equation is equal to the
coefficient of y in the first equation multiplied by 3. Therefore, a, the coefficient of x in the second equation, must be equal to 3 times the
1 3
coefficient of x in the first equation: @ = (SC). oQq= oe
; ; 1 1 ; ; ;
Choices A, B, and C are incorrect. When Q = — >" a=0,ora= > the given system of equations has one solution.`,
  },
  {
    id: '5e9b6079',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/5e9b6079-1.jpg'],
    prompt: `y=7z+18
One of the equations in a system of two linear equations is given. The system has no solution. Which equation could be the second equation in
the system?`,
    choices: [
      `—21¢ + y= 54`,
      `—2lz+y=18`,
      `—Tx+y= 21`,
      `—7z+y=18`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. A system of two linear equations in two variables, x and y, has no solution if the graphs of the equations in the xy-plane are
two distinct and parallel lines, which don't intersect. Two lines in the xy-plane are distinct and parallel if their slopes are the same and the y-
coordinates of their y-intercepts are different. A linear equation can be written in slope-intercept form, y = ma + b, where m is the slope of the
line in the xy-plane and bis the y-coordinate of the y-intercept. Choice C can be written in slope-intercept form by adding 7z to both sides of the
equation, which gives y = 7x + 21. In the equations y = 7x + 18 and y = 7x + 21, the values of m are each 7, and the values of b are 18
and 21, respectively. Since the slopes of these lines are the same and the y-coordinates of the y-intercepts are different, it follows that choice C
could be the second equation in the system.
Choice A is incorrect. Adding 21 to both sides of this equation gives y = 21x + 54. Inthe equations y = 7x + 18 and y = 212 + 54, the
values of m aren't equal, so the slopes of these lines are different. Therefore, these two lines intersect and the corresponding system of
equations has one solution.
Choice B is incorrect. Adding 21 to both sides of this equation gives y = 21x + 18. In the equations y=7z+18 and y = 21 + 18, the
values of m aren't equal, so the slopes of these lines are different. Therefore, these two lines intersect and the corresponding system of
equations has one solution.
Choice D is incorrect. Adding 7x to both sides of this equation gives y = 7x + 18. Since this equation is the same as the given equation, these
two lines are not distinct. Therefore, the corresponding system of equations has infinitely many solutions.`,
  },
  {
    id: '52cb8ea4',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/52cb8ea4-1.jpg'],
    prompt: `Tx—-5y=4

4x-8y=9
If (x y) is the solution to the system of equations above, what is the value of 3X + 3y ?`,
    choices: [
      `—13`,
      `—5`,
      `5`,
      `13`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Subtracting the second equation, 4x — 8y = , from the first equation, 7X — Sy = 4, results in
(7x _ 5y) _ (4x _- 8y) =4-Qor?x- Sy —4x+ by = 5. Combining like terms on the left-hand side of this equation yields
3x+3y=—-5.
Choice A is incorrect and may result from miscalculating 4 — 9 as — 13. Choice C is incorrect and may result from miscalculating 4 — 9 as 5.
Choice D is incorrect and may result from adding 9 to 4 instead of subtracting 9 from 4.

Question ID: Ob46bad5
Assessment Test Domain Skill Difficulty Standard ID
SAT Math Algebra Linear equations | Hard New Jersey
in two variables MME Ss -CED.2 A-CED.3 A-REL1
A-REI.10 A-SSE.1 A-SSE.2
F-IF.6 G-GPE.5
Question
ax+by=b
In the equation above, a and b are constants andQ < @ < PD. Which of the following could represent the graph of the equation in the xy-plane?
Answer
A.
y
TANCE
Nee
ail x
ae eee
B.
y
Nr!
ENO, x
iN
NI
PTT NTT
Cc.
y
oh
x
D.
y
COA
CoN
KITT I
ee Nee
EN

Correct Answer: C
Rationale
Choice C is correct. The given equation @X + by = P can be rewritten in slope-intercept form, y=mxt+ k, where m represents the slope of
the line represented by the equation, and k represents the y-coordinate of the y-intercept of the line. Subtracting ax from both sides of the
a b a

equation yields by = — ax +B, and dividing both sides of this equation by b yields y=- b* + 5° oy=— > +1. With the
equation now in slope-intercept form, it shows that K = 1, which means the y-coordinate of the y-intercept is 1. It's given that a and b are both

a
greater than 0 (positive) and that @ < ). Since m = — mg the slope of the line must be a value between — 1 and 0. Choice C is the only graph
of aline that has a y-value of the y-intercept that is 1 and a slope that is between — 1 and 0.
Choices A, B, and D are incorrect because the slopes of the lines in these graphs aren't between — 1 and 0.`,
  },
  {
    id: 'd7bf55e1',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/d7bf55e1-1.jpg'],
    prompt: `A movie theater sells two types of tickets, adult tickets for $12 and child tickets for $8. If the theater sold 30 tickets for a total of $300, how
much, in dollars, was spent on adult tickets? (Disregard the $ sign when gridding your answer.)`,
    correctAnswer: `180`,
    rationale: `The correct answer is 180. Let a be the number of adult tickets sold and c be the number of child tickets sold. Since the theater sold a total of 30
tickets, a + c = 30. The price per adult ticket is $12, and the price per child ticket is $8. Since the theater received a total of $300 for the 30 tickets
sold, it follows that 12a + 8c = 300. To eliminate c, the first equation can be multiplied by 8 and then subtracted from the second equation:
12a+8c = 300
—8a—8c = —240
4a+0c=60
Because the question asks for the amount spent on adult tickets, which is 12a dollars, the resulting equation can be multiplied by 3 to give 3(4a)
= 3(60) = 180. Therefore, $180 was spent on adult tickets.
Alternate approach: If all the 30 tickets sold were child tickets, their total price would be 30($8) = $240. Since the actual total price of the 30
tickets was $300, the extra $60 indicates that a certain number of adult tickets, a, were sold. Since the price of each adult ticket is $4 more than
each child ticket, 4a = 60, and it follows that 12a = 180.`,
  },
  {
    id: '771bd0ca',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/771bd0ca-1.jpg'],
    prompt: `5(t + 3) — 7(t + 3) = 38

What value of tis the solution to the given equation?`,
    correctAnswer: `-22`,
    rationale: `The correct answer is —22. The given equation can be rewritten as —2(t + 3) = 38. Dividing both sides of this equation by —2 yields ¢ + 3 =
—19. Subtracting 3 from both sides of this equation yields t = —22. Therefore, —22 is the value of ¢ that is the solution to the given equation.`,
  },
  {
    id: 'a309803e',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/a309803e-1.jpg'],
    prompt: `One gallon of paint will cover 220 square feet of a surface. A room has a total wall area of w square feet. Which equation represents the total

amount of paint P, in gallons, needed to paint the walls of the room twice?`,
    choices: [
      `P= i`,
      `P = 440w
_— w`,
      `P=a5`,
      `P = 220w`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that w represents the total wall area, in square feet. Since the walls of the room will be painted twice, the amount of

paint, in gallons, needs to cover 2w square feet. It's also given that one gallon of paint will cover 220 square feet. Dividing the total area, in

square feet, of the surface to be painted by the number of square feet covered by one gallon of paint gives the number of gallons of paint that

will be needed. Dividing 2w by 220 yields 3. or Tio: Therefore, the equation that represents the total amount of paint P, in gallons, needed to

paint the walls of the room twice is P = 75.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from finding the amount of paint needed to paint the walls once rather than twice.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '55ea82f3',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-SSE.1'],
    images: ['/questions/55ea82f3-1.jpg'],
    prompt: `A team hosting an event to raise money for new uniforms plans to sell at least 140 tickets before this event and at least 220 tickets during this
event to raise a total of at least $5,820 from all tickets sold. The price of a ticket during this event is $3 less than the price of a ticket before this
event. Which inequality represents this situation, where z is the price, in dollars, of a ticket sold during this event?`,
    choices: [
      `140(a + 3) + 220z < 5,820`,
      `140(2 + 3) + 220x > 5,820`,
      `140(a2 — 3) + 220z < 5,820`,
      `140(a — 3) + 2202 > 5,820`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It's given that a team plans to sell at least 140 tickets before an event and at least 220 tickets during the event to raise a
total of at least $5,820 from all tickets sold. It's also given that the price of a ticket during the event is $3 less than the price of a ticket before
the event and that x represents the price, in dollars, of a ticket sold during the event. It follows that x + 3 represents the price, in dollars, of a
ticket sold before the event. The expression 140(a + 3) represents the planned revenue, in dollars, from the tickets sold before the event, and
the expression 220z represents the planned revenue, in dollars, from the tickets sold during the event. Thus, the expression 140(z + 3) + 220x
represents the planned revenue, in dollars, from all tickets sold. Since the team plans to raise a total of at least $5,820 from all tickets sold, the
total revenue must be at least $5,820. Therefore, the inequality 140(2 + 3) + 220x > 5,820 represents this situation.
Choice A is incorrect. This inequality represents a situation in which the team raises a total of at most $5,820 from all tickets sold.
Choice C is incorrect. This inequality represents a situation in which the price of a ticket before the event is $3 less, rather than $3 more, than the
price of a ticket during the event and the team raises a total of at most $5,820 from all tickets sold.
Choice D is incorrect. This inequality represents a situation in which the price of a ticket before the event is $3 less, rather than $3 more, than the
price of a ticket during the event.`,
  },
  {
    id: '6989c80a',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/6989c80a-1.jpg'],
    prompt: `F(a) = 3(# — 273.15) + 32

The function F' gives the temperature, in degrees Fahrenheit, that corresponds to a temperature of x kelvins. If a temperature increased by 2.10

kelvins, by how much did the temperature increase, in degrees Fahrenheit?`,
    choices: [
      `3.78`,
      `35.78`,
      `487.89`,
      `519.89`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It's given that the function F(x) = 3 (a — 273.15) + 32 gives the temperature, in degrees Fahrenheit, that corresponds to

a temperature of x kelvins. A temperature that increased by 2.10 kelvins means that the value of x increased by 2.10 kelvins. It follows that an

increase in x by 2.10 increases F(x) by 4 (2.10), or 3.78. Therefore, if a temperature increased by 2.10 kelvins, the temperature increased by

3.78 degrees Fahrenheit.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'e8f9e117',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-SSE.1'],
    images: ['/questions/e8f9e117-1.jpg'],
    prompt: `I= V
R
The formula above is Ohm's law for an electric circuit with current I, in amperes, potential difference V, in volts, and resistance R, in ohms. A
circuit has a resistance of 500 ohms, and its potential difference will be generated by n six-volt batteries that produce a total potential difference
of 6/0 volts. If the circuit is to have a current of no more than 0.25 ampere, what is the greatest number, n, of six-volt batteries that can be used?`,
    correctAnswer: `20`,
    rationale: `The correct answer is 20. For the given circuit, the resistance R is 500 ohms, and the total potential difference V generated by n batteries is 6/9
volts. It’s also given that the circuit is to have a current of no more than 0.25 ampere, which can be expressed as / < 0.25. Since Ohm's law
V 6n
says that / = R’ the given values for V and Rcan be substituted for | in this inequality, which yields 500 < 0.25. Multiplying both sides of
this inequality by 500 yields 6/7 < 125, and dividing both sides of this inequality by 6 yields 7 < 20.833. Since the number of batteries must
be a whole number less than 20.833, the greatest number of batteries that can be used in this circuit is 20.`,
  },
  {
    id: 'a7e2859a',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/a7e2859a-1.jpg'],
    prompt: `The cost of renting a large canopy tent for up to 10 days is $430 for the first day and $215 for each additional day. Which of the following

equations gives the cost y, in dollars, of renting the tent for a days, where z is a positive integer and x < 10?`,
    choices: [
      `y = 215” + 215`,
      `y = 430x — 215`,
      `y = 430x + 215`,
      `y = 215% + 430`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. It’s given that the cost of renting a large canopy tent is $430 for the first day and $215 for each additional day for up to 10

days. For x days of renting the tent, the cost includes $430 for the first day and $215 for each of the (x — 1) additional days. It follows that the

cost y, in dollars, of renting the tent can be expressed as y = 430 + 215(x — 1), which is equivalent to y = 430 + 2152 — 215, or y= 2152

+ 215. Therefore, the equation y = 2152 + 215 gives the cost of renting the tent for x days, where z is a positive integer and x < 10.

Choice B is incorrect. This equation represents a situation where the cost of renting the tent for the first day is $215, not $430, and the cost for

each additional day is $430, not $215.

Choice C is incorrect. This equation represents a situation where the cost of renting the tent for the first day is $645, not $430, and the cost for

each additional day is $430, not $215.

Choice D is incorrect. This equation represents a situation where the cost of renting the tent for the first day is $645, not $430.`,
  },
  {
    id: 'f718c9cf',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/f718c9cf-1.jpg'],
    prompt: `5a + 14y = 45
10x + Ty = 27
The solution to the given system of equations is (x, y). What is the value of xy?`,
    correctAnswer: `1.8,9/5`,
    rationale: `The correct answer is 2. Multiplying the first equation in the given system by 2 yields 102 + 28y = 90. Subtracting the second equation in the
given system, 10a + 7y = 27, from 10x + 28y = 90 yields (10a + 28y) — (10a + 7y) = 90 — 27, which is equivalent to 10a” + 28y
— 10x — Ty = 63, or 21y = 63. Dividing both sides of this equation by 21 yields y = 3. The value of x can be found by substituting 3 for yin
either of the two given equations. Substituting 3 for y in the equation 10x + 7y = 27 yields 10x + 7(3) = 27, or 10x + 21 = 27. Subtracting
21 from both sides of this equation yields 102 = 6. Dividing both sides of this equation by 10 yields x = £. org = 2. Therefore, the value of
ryis (24) (3), or 2. Note that 9/5 and 1.8 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'cc3e9528',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/cc3e9528-1.jpg'],
    prompt: `The graph of 9% — 10y = 19 is translated down 4 units in the xy-plane. What is the x-coordinate of the x-intercept of the resulting graph?`,
    correctAnswer: `59/9,6.555,6.556`,
    rationale: `The correct answer is 2. When the graph of an equation in the form Az + By = C, where A, B, and C are constants, is translated down k
units in the xy-plane, the resulting graph can be represented by the equation Ax + B(y + k) = C. It’s given that the graph of 92 — 10y = 19
is translated down 4 units in the xy-plane. Therefore, the resulting graph can be represented by the equation 9x — 10(y + 4) = 19, or 9x — 10y
— 40 = 19. Adding 40 to both sides of this equation yields 9x — 10y = 59. The x-coordinate of the x-intercept of the graph of an equation in
the xy-plane is the value of x in the equation when y = 0. Substituting 0 for yin the equation 92 — 10y = 59 yields 9 — 10(0) = 59, or
9x = 59. Dividing both sides of this equation by 9 yields x = 2. Therefore, the x-coordinate of the x-intercept of the resulting graph is 2.
Note that 59/9, 6.555, and 6.556 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'aee9fd2d',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/aee9fd2d-1.jpg'],
    prompt: `If ais = = the value of z + 6 is between which of the following pairs of values?`,
    choices: [
      `—7 and —3`,
      `—2 and 2`,
      `2 and 7`,
      `8 and 13`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Multiplying both sides of the given equation by (3)(13), or 39, yields (39) (48) = (39) (5°), or 13(ax + 6)
= 3(x + 6). Subtracting 3(a + 6) from both sides of this equation yields 10(x + 6) = 0. Dividing both sides of this equation by 10 yields x
+6 = 0. Therefore, if 2x6 = a6 then the value of x + 6 is 0. It follows that of the given choices, the value of z + 6is between —2 and 2.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '0366d965',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.1', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/0366d965-1.jpg'],
    prompt: `L12 | on |
The table above shows the coordinates of three points on a line in the xy-plane, where k and n are constants. If the slope of the line is 2, what is
the value of K+?`,
    correctAnswer: `30`,
    rationale: `. ; ; yo2-y1
The correct answer is 30. The slope of a line can be found by using the slope formula, —————. It’s given that the slope of the line is 2;
Xo—-X4
Yo27¥1 _ ; . ; ; a. . oe
therefore, ————— = 2. According to the table, the points (3,7) and (k1 1) lie on the line. Substituting the coordinates of these points into
Xo—-X4
11-7 a ; ; ; ; ;
the equation gives 3 = 2. Multiplying both sides of this equation by K —3 gives 11-7 = 2(k— 3), or 11 —/ =2k—6. Solving for
k gives K = 5. According to the table, the points (3,7) and (1 2.n) also lie on the line. Substituting the coordinates of these points into
— n-T
Yo7Y1 = 2 gives ———— = 2 Solving for n gives N = 25. Therefore, K +N =5+25, or 30.
Xo—X4 12-3`,
  },
  {
    id: 'e2e3942f',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    prompt: `y=2x+1
y=a-8
In the system of equations above, a is a constant. If the system of equations has no solution, what is the value of a ?`,
    choices: [
      `1

" 2`,
      `0`,
      `1`,
      `2`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. A system of two linear equations has no solution when the graphs of the equations have the same slope and different y-
coordinates of the y-intercepts. Each of the given equations is written in the slope-intercept form of a linear equation, Y= MX + D, where mis
the slope and b is the y-coordinate of the y-intercept of the graph of the equation. For these two linear equations, the y-coordinates of the y-
intercepts are different: 1 and —8. Thus, if the system of equations has no solution, the slopes of the two linear equations must be the same.
The slope of the first linear equation is 2. Therefore, for the system of equations to have no solution, the value of a must be 2.
Choices A, B, and C are incorrect and may result from conceptual and computational errors.`,
  },
  {
    id: '2d54c272',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/2d54c272-1.jpg'],
    prompt: `5G + 45R = 380
Ata school fair, students can win colored tokens that are worth a different number of points depending on the color. One student won G green
tokens and Rred tokens worth a total of 380 points. The given equation represents this situation. How many more points is a red token worth
than a green token?`,
    correctAnswer: `40`,
    rationale: `The correct answer is 40. It's given that 5G + 45.R = 380, where G is the number of green tokens and Ris the number of red tokens won by
one student and these tokens are worth a total of 380 points. Since the equation represents the situation where the student won points with
green tokens and red tokens for a total of 380 points, each term on the left-hand side of the equation represents the number of points won for
one of the colors. Since the coefficient of G in the given equation is 5, a green token must be worth 5 points. Similarly, since the coefficient of R
in the given equation is 45, a red token must be worth 45 points. Therefore, a red token is worth 45 — 5 points, or 40 points, more than a green
token.`,
  },
  {
    id: '1e0a46e4',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/1e0a46e4-1.jpg'],
    prompt: `Which system of linear equations has no solution?`,
    choices: [
      `—22 + 3y = —9

2a — 3y=9`,
      `2a — 3y =9

3a + 4y = 10`,
      `22 — 3y=9

—6x + 9y = —27`,
      `—22 + 3y=9

4x — 6y = 18`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. A system of linear equations can be solved by the elimination method. Multiplying the equation —2x + 3y = 9 by 2yields
—4a + 6y = 18. Adding this equation to the equation 4a — 6y = 18 yields 0 = 36, which has no solution. It follows that the system of linear
equations consisting of —2z7 + 3y=9 and 4¢ — 6y = 18 has no solution.
Choice A is incorrect. This system of linear equations has infinitely many solutions, rather than no solution.
Choice B is incorrect. This system of linear equations has one solution, rather than no solution.
Choice C is incorrect. This system of linear equations has infinitely
many solutions, rather than no solution.`,
  },
  {
    id: '1e11190a',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/1e11190a-1.jpg'],
    prompt: `Store A sells raspberries for $5.50 per pint and blackberries for $3.00 per pint. Store B sells raspberries for $6.50 per pint and blackberries for
$8.00 per pint. A certain purchase of raspberries and blackberries would cost $37.00 at Store A or $66.00 at Store B. How many pints of
blackberries are in this purchase?`,
    choices: [
      `4`,
      `5`,
      `8`,
      `12`,
    ],
    answerIndex: 1,
    rationale: `Choice C is correct. It’s given that store A sells raspberries for $5.50 per pint and blackberries for $3.00 per pint, and a certain purchase of
raspberries and blackberries at store A would cost $37.00. It's also given that store B sells raspberries for $6.50 per pint and blackberries for
$8.00 per pint, and this purchase of raspberries and blackberries at store B would cost $66.00. Let r represent the number of pints of
raspberries and b represent the number of pints of blackberries in this purchase. The equation 5.507 + 3.00b = 37.00 represents this purchase
of raspberries and blackberries from store A and the equation 6.50r + 8.00b = 66.00 represents this purchase of raspberries and blackberries
from store B. Solving the system of equations by elimination gives the value of r and the value of b that make the system of equations true.
Multiplying both sides of the equation for store A by 6.5 yields (5.507) (6.5) + (3.000) (6.5) = (37.00)(6.5), or 35.75r + 19.5b = 240.5.
Multiplying both sides of the equation for store B by 5.5 yields (6.50r) (5.5) + (8.006)(5.5) = (66.00)(5.5), or 35.75r + 44b = 363.
Subtracting both sides of the equation for store A, 35.75r + 19.5b = 240.5, from the corresponding sides of the equation for store B, 35.75r
+ 44b = 363, yields (35.75r — 35.75r) + (44b — 19.5b) = (363 — 240.5), or 24.56 = 122.5. Dividing both sides of this equationby 24.5
yields b = 5. Thus, 5 pints of blackberries are in
this purchase.
Choices A and B are incorrect and may result from conceptual or calculation errors. Choice D is incorrect. This is the number of pints of
raspberries, not blackberries, in the purchase.`,
  },
  {
    id: '68c5c81a',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-SSE.1'],
    images: ['/questions/68c5c81a-1.jpg'],
    prompt: `lla + 14y < 115

Anthony will spend at most $115 to purchase x small cheese pizzas and y large cheese pizzas for a team dinner. The given inequality represents

this situation. Which of the following is the best interpretation of 14y in this context?`,
    choices: [
      `The amount, in dollars, Anthony will spend on each large cheese pizza`,
      `The amount, in dollars, Anthony will spend on each small cheese pizza`,
      `The total amount, in dollars, Anthony will spend on large cheese pizzas`,
      `The total amount, in dollars, Anthony will spend on small cheese pizzas`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It's given that Anthony will spend at most $115 to purchase z small cheese pizzas and y large cheese pizzas. In the

inequality lla + 14y < 115, y represents the number of large cheese pizzas that Anthony will purchase. This means the coefficient 14

represents the amount, in dollars, Anthony will spend on each large cheese pizza. Therefore, the best interpretation of 14y in this context is the

total amount, in dollars, Anthony will spend on large cheese pizzas.

Choice A is incorrect. This is the best interpretation of 14, not 14y.

Choice B is incorrect. This is the best interpretation of 11, not 14y.

Choice D is incorrect. This is the best interpretation of 112, not 14y.`,
  },
  {
    id: 'b8e73b5b',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-SSE.1'],
    images: ['/questions/b8e73b5b-1.jpg'],
    prompt: `Ken is working this summer as part of a crew on a farm. He earned $8 per hour for the first 10 hours he worked this week. Because of his
performance, his crew leader raised his salary to $10 per hour for the rest of the week. Ken saves 90% of his earnings from each week. What is
the least number of hours he must work the rest of the week to save at least $270 for the week?`,
    choices: [
      `38`,
      `33`,
      `22`,
      `16`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. Ken earned $8 per hour for the first 10 hours he worked, so he earned a total of $80 for the first 10 hours he worked. For the
rest of the week, Ken was paid at the rate of $10 per hour. Let x be the number of hours he will work for the rest of the week. The total of Ken's
earnings, in dollars, for the week will be 10x +80. He saves 90% of his earnings each week, so this week he will save 0.9(4 Ox + 80) dollars.
The inequality 0.9(4 Ox+ 80) > 270 represents the condition that he will save at least $270 for the week. Factoring 10 out of the expression
10x +80 gives 1 O(x +8). The product of 10 and 0.9 is 9, so the inequality can be rewritten as Q(x +8) > 270. Dividing both sides of this
inequality by 9 yields X +8 > 30, so X > 22. Therefore, the least number of hours Ken must work the rest of the week to save at least $270 for
the week is 22.
Choices A and B are incorrect because Ken can save $270 by working fewer hours than 38 or 33 for the rest of the week. Choice D is incorrect. If
Ken worked 16 hours for the rest of the week, his total earnings for the week will be $ 80+ $ 160= $ 240, which is less than $270. Since he
saves only 90% of his earnings each week, he would save even less than $240 for the week.`,
  },
  {
    id: '830120b0',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-SSE.1'],
    images: ['/questions/830120b0-1.jpg'],
    prompt: `y>2x-1
2x>5
Which of the following consists of the y-coordinates of all the points that satisfy the system of inequalities above?`,
    choices: [
      `y>6`,
      `y>4`,
      `y> °
; 2`,
      `y> 3
; 2`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Subtracting the same number from each side of an inequality gives an equivalent inequality. Hence, subtracting 1 from each
side of the inequality 2x > 5 gives 2x — 1 > 4. So the given system of inequalities is equivalent to the system of inequalities y> 2X —1 and
2x —1 > 4, which can be rewritten as y> 2X —1 > 4. Using the transitive property of inequalities, it follows that y> 4.
Choice A is incorrect because there are points with a y-coordinate less than 6 that satisfy the given system of inequalities. For example, (3.5.5)
satisfies both inequalities. Choice C is incorrect. This may result from solving the inequality 2X > 5 for x, then replacing x with y. Choice D is
incorrect because this inequality allows y-values that are not the y-coordinate of any point that satisfies both inequalities. For example, ¥ = 2is
as 3 eo fa tot oti ot ; 3 1.
contained in the set Y > 3° however, if 2 is substituted into the first inequality for y, the result is X < 7 This cannot be true because the
; a 5
second inequality gives X > 7`,
  },
  {
    id: 'c4ea43ef',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/c4ea43ef-1.jpg'],
    prompt: `2 10
3
fm _
att HH 4 ‘i HH
Number of hours at job A
To earn money for college, Avery works two part-time jobs: A and B. She earns $10 per hour working at job A and $20 per hour working at job B.
In one week, Avery earned a total of s dollars for working at the two part-time jobs. The graph above represents all possible combinations of
numbers of hours Avery could have worked at the two jobs to earn s dollars. What is the value of s ?`,
    choices: [
      `128`,
      `160`,
      `200`,
      `320`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Avery earns $10 per hour working at job A. Therefore, if she works a hours at job A, she will earn 10.@ dollars. Avery earns
$20 per hour working at job B. Therefore, if she works b hours at job B, she will earn 20D dollars. The graph shown represents all possible
combinations of the number of hours Avery could have worked at the two jobs to earn s dollars. Therefore, if she worked a hours at job A, worked
b hours at job B, and earned s dollars from both jobs, the following equation represents the graph: 10@+20)b = S, where s is a constant.
Identifying any point (a,b) from the graph and substituting the values of the coordinates for a and b, respectively, in this equation yield the value
of s. For example, the point (160), where @ = 16 and b =O, lies on the graph. Substituting 16 for a and 0 for b in the equation
10a+20b = S yields 1 o(1 6) +20(0) = §, or 160 = S. Similarly, the point (0,8), where @ = Q and = 8, lies on the graph.
Substituting 0 for a and 8 for b inthe equation 10@+20b = S yields 1 0(0) + 20(8) =s,or160=s.
Choices A, C, and D are incorrect. If the value of s is 128, 200, or 320, then no points (a,b) on the graph will satisfy this equation. For example, if
the value of s is 128 (choice A), then the equation 10@ +20) = $ becomes 10@+20b = 128. The point (1 6,0), where @ = 16 and
Db =0, lies on the graph. However, substituting 16 for a and 0 for bin 10@+20D = S yields 1 o(1 6) +20(0) = 128, or 160 = 128,
which is false. Therefore, (1 6.0) doesn't satisfy the equation, and so the value of s can't be 128. Similarly, if S = 200 (choice C) or S = 320
(choice D), then substituting 16 for a and 0 for b yields 160 = 200 and 160 = 320, respectively, which are both false.`,
  },
  {
    id: 'fb5e7f59',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.6', 'A-SSE.1'],
    images: ['/questions/fb5e7f59-1.jpg'],
    prompt: `—2 — wy = —337
22 — wy = 47
In the given system of equations, wis a constant. In the xy-plane, the graphs of these equations intersect at the point (q, 19), where qis a
constant. What is the value of w?`,
    correctAnswer: `11`,
    rationale: `The correct answer is 11. It's given that the graphs of the equations in the given system intersect at the point (q, 19), where qis a constant.
Therefore, the coordinates of this point must satisfy both equations. Substituting the point (qg, 19) into the first equation, —x — wy = —337,
yields —q — w(19) = —337. Adding 19w to both sides of this equation yields —q = —337 + 19w, which is equivalent to g = 337 — 19w.
Substituting the point (¢g, 19) into the second equation yields 2g — w(19) = 47. Substituting 337 — 19w in place of q in the equation 2g
— w(19) = 47 yields 2(337 — 19w) — 19w = 47. Applying the distributive property to the left-hand side of this equation yields 674 — 38w
— 19w = 47. Combining like terms on the left-hand side of this equation yields 674 — 57w = 47. Subtracting 674 from both sides of this
equation yields —57w = —627. Dividing both sides of this equation by —57 yields w = 11.`,
  },
  {
    id: 'cb58833c',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/cb58833c-1.jpg'],
    prompt: `a 4 4 ; ; ; ; ; ;
The line with the equation 5* + BY = 1 is graphed in the xy-plane. What is the x-coordinate of the x-intercept of the line?`,
    correctAnswer: `1.25`,
    rationale: `; ; ; ; ; . 44 «ioe
The correct answer is 1.25. The y-coordinate of the x-intercept is 0, so 0 can be substituted for y, giving 5* + 3 0) = 1. This simplifies to
4 ; 4 ; a ; ; 5 ;
5* = 1. Multiplying both sides of 5* = 1 by 5gives 4x = 5. Dividing both sides of 4x = 5 by 4 gives xX = r which is equivalent to
1.25. Note that 1.25 and 5/4 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'daad7c32',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/daad7c32-1.jpg'],
    prompt: `An object hangs from a spring. The formula & = 30 + 2W relates the length , in centimeters, of the spring to the weight w, in newtons, of the

object. Which of the following describes the meaning of the 2 in this context?`,
    choices: [
      `The length, in centimeters, of the spring with no weight attached`,
      `The weight, in newtons, of an object that will stretch the spring 30 centimeters`,
      `The increase in the weight, in newtons, of the object for each one-centimeter increase in the length of the spring`,
      `The increase in the length, in centimeters, of the spring for each one-newton increase in the weight of the object`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. The value 2 is multiplied by w, the weight of the object. When the weight is 0, the length is 30 + 2(0) = 30 centimeters. If the

weight increases by w newtons, the length increases by 2w centimeters, or 2 centimeters for each one-newton increase in weight.

Choice A is incorrect because this describes the value 30. Choice B is incorrect because 30 represents the length of the spring before it has been

stretched. Choice C is incorrect because this describes the value w.`,
  },
  {
    id: '3f8a701b',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/3f8a701b-1.jpg'],
    prompt: `The equation 9x +5 = alx + b), where a and b are constants, has no solutions. Which of the following must be true?
.a=9
I.b=5

5
i. pb =

9`,
    choices: [
      `None`,
      `| only`,
      `| and Il only`,
      `| and III only`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. For a linear equation in a form @X +) = CX +d to have no solutions, the x-terms must have equal coefficients and the
remaining terms must not be equal. Expanding the right-hand side of the given equation yields 9x +5 = ax + QD. Inspecting the x-terms, 9
must equal a, so statement | must be true. Inspecting the remaining terms, 5 can’t equal 9). Dividing both of these quantities by 9 yields that b

5 5
can't equal 9 . Therefore, statement Ill must be true. Since b can have any value other than 9° statement II may or may not be true.
Choice A is incorrect. For the given equation to have no solution, both @ = 9 and b ro must be true. Choice B is incorrect because it must
5 a ;

also be true that D # O° Choice C is incorrect because when @ = Q, there are many values of b that lead to an equation having no solution.
That is, b might be 5, but b isn’t required to be 5.`,
  },
  {
    id: '023c0a8d',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/023c0a8d-1.jpg'],
    prompt: `For the function f, if Ff (3x) = X —6 for all values of x, what is the value of £(6) ?`,
    choices: [
      `—6`,
      `—4`,
      `0`,
      `2`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. It’s given that Ff (3x) = X —6 for all values of x. If 3x = 6, then Ff (Bx) will equal F(6). Dividing both sides of 3x = 6 by

3 gives X = 2. Therefore, substituting 2 for x in the given equation yields fB x 2) = 2-6, which can be rewritten as f(6) =—-4.

Choice A is incorrect. This is the value of the constant in the given equation for f. Choice C is incorrect and may result from substituting X = 6,

rather than X = 2, into the given equation. Choice D is incorrect. This is the value of x that yields F(6) for the left-hand side of the given

equation; it's not the value of (6).`,
  },
  {
    id: 'a7a14e87',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/a7a14e87-1.jpg'],
    prompt: `In the xy-plane, line k is defined by X + ¥ = 0. Line j is perpendicular to line k, and the y-intercept of line j is (0,3). Which of the following is an
equation of line j ?`,
    choices: [
      `X+y=3`,
      `x+y=-3`,
      `x-y=3`,
      `xX-y=-3`,
    ],
    answerIndex: 3,
    rationale: `Choice D is correct. It’s given that line j is perpendicular to line k and that line k is defined by the equation X + y = 0. This equation can be
rewritten in slope-intercept form, Y= MX + D, where m represents the slope of the line and b represents the y-coordinate of the y-intercept of
the line, by subtracting x from both sides of the equation, which yields Y = — X. Thus, the slope of line kis — 1. Since line j and line k are
perpendicular, their slopes are opposite reciprocals of each other. Thus, the slope of line j is 1. It’s given that the y-intercept of line j is (0,3).
Therefore, the equation for line j in slope-intercept form is y = X + 3, which can be rewritten as X -yr- 3.
Choices A, B, and C are incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: '429fb7c0',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/429fb7c0-1.jpg'],
    prompt: `What value of t is the solution to the equation 0.8¢ — 0.46 = 8(t — 0.001) + 1.9?`,
    correctAnswer: `-.3266,-.3267,-49/150`,
    rationale: `The correct answer is —.3267. Applying the distributive property to the right-hand side of the given equation yields 0.8¢ — 0.46 = 8t — 0.008
+ 1.9, or 0.8t — 0.46 = 8¢ + 1.892. Subtracting 0.8¢ from both sides of this equation yields —0.46 = 7.2¢ + 1.892. Subtracting 1.892 from
both sides of this equation yields —2.352 = 7.2t. Dividing both sides of this equation by 7.2 yields =2382 = t. Therefore, the value of t is
approximately —0.32667. Note that -.3267, -.3266, -0.326, and -0.327 are examples of ways to enter a correct answer.`,
  },
  {
    id: 'f5ff91b2',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/f5ff91b2-1.jpg'],
    prompt: `If af = =, the value of z — 5 is between which of the following pairs of values?`,
    choices: [
      `—9 and —7`,
      `—3 and 3`,
      `4.5 and 5.5`,
      `6.75 and 9.25`,
    ],
    answerIndex: 1,
    rationale: `Choice B is correct. Multiplying both sides of the given equation by (7)(9), or 63, yields (63) (7°) = (63) (25%), or 9(a — 5) = 7(a —5).
Subtracting 7(a — 5) from both sides of this equation yields 2(2 — 5) = 0. Dividing both sides of this equation by 2 yields z — 5 = 0.
Therefore, if 2 = 23, then the value of x — 5 is 0. It follows that of the given choices, the value of x — 5 is between —3 and 3.
Choice A is incorrect and may result from conceptual or calculation errors.
Choice C is incorrect and may result from conceptual or calculation errors.
Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
  {
    id: 'a1fd2304',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-CED.3', 'A-REI.10', 'A-SSE.1', 'A-SSE.2', 'F-IF.6', 'G-GPE.5'],
    images: ['/questions/a1fd2304-1.jpg'],
    prompt: `How many liters of a 25% saline solution must be added to 3 liters of a 10% saline solution to obtain a 15% saline solution?`,
    correctAnswer: `1.5`,
    rationale: `The correct answer is 1.5. The total amount, in liters, of a saline solution can be expressed as the liters of each type of saline solution multiplied
by the percent concentration of the saline solution. This gives 3(0.1 0), x(0.25), and (x + 3)(0.1 5), where x is the amount, in liters, of 25%
saline solution and 10%, 15%, and 25% are represented as 0.10, 0.15, and 0.25, respectively. Thus, the equation
3(0.10)+0.25x = 0.15(x +3) must be true. Multiplying 3 by 0.10 and distributing 0.15 to (x +3) yields
0.30+0.25x =0.15x +0.45. Subtracting 0.15x and 0.30 from each side of the equation gives 0.10x = 0.15. Dividing each side of the
equation by 0.10 yields X = 1.5. Note that 1.5 and 3/2 are examples of ways to enter a correct answer.`,
  },
  {
    id: '628300a9',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-REI.1', 'A-SSE.1', 'A-SSE.2'],
    images: ['/questions/628300a9-1.jpg'],
    prompt: `Ascience teacher is preparing the 5 stations of a science laboratory. Each station will have either Experiment A materials or Experiment B
materials, but not both. Experiment A requires 6 teaspoons of salt, and Experiment B requires 4 teaspoons of salt. If x is the number of stations
that will be set up for Experiment A and the remaining stations will be set up for Experiment B, which of the following expressions represents the
total number of teaspoons of salt required?`,
    choices: [
      `5x`,
      `10x`,
      `2x+20`,
      `D. 10x +20`,
    ],
    answerIndex: 2,
    rationale: `Choice C is correct. It is given that x represents the number of stations that will be set up for Experiment A and that there will be 5 stations total,
so it follows that 5 — xis the number of stations that will be set up for Experiment B. It is also given that Experiment A requires 6 teaspoons of
salt and that Experiment B requires 4 teaspoons of salt, so the total number of teaspoons of salt required is 6x + 4(5 — x), which simplifies to 2x
+20.
Choices A, B, and D are incorrect and may be the result of not understanding the description of the context.`,
  },
  {
    id: '0bd33265',
    type: 'gridin',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/0bd33265-1.jpg'],
    prompt: `The equation h = Ser e7. 15) + 32 gives the corresponding temperature h, in degrees Fahrenheit, of any substance that has a temperature of v
kelvins, where v > 0. If a substance has a temperature of 467.33 degrees Fahrenheit, what is the corresponding temperature, in kelvins, of this
substance?`,
    correctAnswer: `515`,
    rationale: `The correct answer is 515. It's given that the equation h = Mer a7s-15) + 32 gives the corresponding temperature h, in degrees Fahrenheit, of
any substance that has a temperature of v kelvins, where v > 0. Substituting 467.33 for hin the given equation yields 467.33 = (or 278.18)
+ 32. Subtracting 32 from both sides of this equation yields 435.33 = Ser P78. 15) | Multiplying both sides of this equation by 5 yields 2,176.65
= 9(v — 273.15). Dividing both sides of this equation by 9 yields 241.85 = v— 273.15. Adding 273.15 to both sides of this equation yields
515 = v. Therefore, if a substance has a temperature of 467.33 degrees Fahrenheit, the corresponding temperature, in kelvins, of this substance
is 515.`,
  },
  {
    id: 'bbf9e5ce',
    type: 'mcq',
    topic: 'algebra',
    difficulty: 'hard',
    standardIds: ['A-SSE.2', 'F-BF.1', 'F-BF.3', 'F-IF.5', 'F-IF.7', 'F-IF.9', 'F-LE.1', 'F-LE.2', 'F-LE.5'],
    images: ['/questions/bbf9e5ce-1.jpg'],
    prompt: `For groups of 25 or more people, a museum charges $21 per person for the first 25 people and $14 for each additional person. Which function f

gives the total charge, in dollars, for a tour group with n people, where n > 25?`,
    choices: [
      `f(n) = 14n +175`,
      `f(n) = 14n + 525`,
      `f(n) = 35n — 350`,
      `f(n) = 14n + 21`,
    ],
    answerIndex: 0,
    rationale: `Choice A is correct. A tour group with 7 people, where m > 25, can be split into two subgroups: the first 25 people and the additional n — 25

people. Since the museum charges $21 per person for the first 25 people and $14 for each additional person, the charge for the first 25 people

is $21(25) and the charge for the additional n — 25 people is $14(nm — 25). Therefore, the total charge, in dollars, is given by the function f(n)

= 21(25) + 14(n— 25), or f(n) = 14n+ 175.

Choice B is incorrect and may result from conceptual or calculation errors.

Choice C is incorrect and may result from conceptual or calculation errors.

Choice D is incorrect and may result from conceptual or calculation errors.`,
  },
]