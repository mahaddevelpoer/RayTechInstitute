const e=(number,prompt,answer,pages=[13])=>({group:'Exercise 1',number,prompt,answer,pages});
export default {
 practiceTopics:[
  {title:'Population, samples, ratios and proportions',questions:[1,2,3,4,5,6,7,8,9,11]},
  {title:'Study design, variables and order statistics',questions:[10,12,13,14,15,16,17,18,19]},
  {title:'Summation, products and factorials',questions:[20,21,22,23,24,25,26]},
  {title:'Summaries, inference and data sources',questions:[27,28,29,30]},
 ],
 subject:'statistics',number:1,title:'Introduction to Statistics',bookPages:[1,14],reviewedFor:['bise2027'],reviewedOn:'2026-12-04',
 syllabusLabel:'supplied Punjab Grade 11 Statistics textbook',
 syllabusSource:'The supplied ALP notification does not contain a Statistics deletion schedule. This chapter follows the supplied textbook edition; no claim of verified Annual Examination 2027 inclusion or deletion is made.',
 summary:'Statistics helps us collect, organise and interpret data when outcomes vary. Learn how a sample differs from a population, how to classify variables, and how summation and product notation work. Separate descriptive summaries from population inferences, then practise every Chapter 1 exercise group with explanations of source-key errors.',
 scope:'Book-edition coverage: supplied Punjab Grade 11 Statistics textbook, Chapter 1, printed pages 1-14. Its answer key is on printed page 250. No Statistics deletion schedule appears in the supplied ALP notification, so no topics or exercise questions have been removed on that basis. These are original study explanations, not a board marking scheme or certification of the 2027 examination selection.',
 excluded:{},
 notes:`## Quick summary

Statistics helps us collect, organise and interpret data when outcomes vary. A population is the full group of interest; a sample is the part studied. Measurements and categories become data. Descriptive statistics summarises those observations, while inferential statistics uses a suitable model and sample to draw qualified conclusions about the population.

## What does statistics mean?

As a subject, statistics studies how to design investigations, collect data, organise and summarise observations, analyse patterns and draw conclusions under uncertainty. A single number without context seldom answers a statistical question. We need to know what was measured, which people or objects were included and how the observations were obtained.

The textbook discusses four uses of the word: the scientific discipline; collections of numerical facts such as admission statistics; an informal or symbolic use concerning an individual counted in a larger record; and the plural of statistic, a quantity calculated from sample observations. These are uses of a word, not four stages of an investigation. Data can also be categorical, so do not interpret the historical emphasis on numerical facts as excluding categories.

## Population, sample, parameter and statistic

Suppose a college has many students and we survey 500 of them. Among the respondents, 300 are female and 200 are male. The college's entire student body is the population, and the 500 selected students form the sample. The sample female proportion is 300/500 = 0.60, or 60%. This does not automatically prove that exactly 60% of all college students are female.

| Term | Meaning | College example |
| --- | --- | --- |
| Population | Entire group to which the question refers | All students in the college |
| Sample | Selected subset observed for the study | The 500 surveyed students |
| Parameter | Numerical characteristic of the population | Female proportion among all college students |
| Statistic | Numerical quantity calculated from the sample | Sample female proportion, 0.60 |
| Sampling variability | Results can differ between samples | Another 500 students may give a different proportion |

A parameter is fixed for a specified population at a specified time, though it may be unknown. A statistic varies across possible samples; once one particular sample is observed, its calculated value is a number. A large sample is not automatically representative. Who was included and how they were selected matter.

**Easy idea:** population poora group hai, sample us group ka woh hissa hai jis se hum data lete hain. Sample ka result poori population par lagane se pehle selection aur uncertainty dekhni hoti hai.

## Ratio, proportion and percentage

A ratio compares two quantities. In the example, the male-to-female ratio is 200:300 = 2:3. A proportion compares a part with its total: 200/500 = 0.40 for males. For non-negative counts and a positive total, a proportion lies from 0 to 1 inclusive. Multiply by 100 for a percentage: 0.40 becomes 40%. A general ratio need not be at most 1: the female-to-male ratio is 300/200 = 1.5.

## Experiments and sample surveys

In an experiment, investigators allocate treatments to experimental units, for example different fertiliser amounts to plots. The allocation method matters: a biased assignment can give misleading comparisons. In a sample survey, the investigator selects units and records responses without assigning experimental treatments. A sampling frame is the list or operational record used to select those units.

Random allocation of treatments and random selection of units answer different design questions. Neither should be assumed simply because the word sample appears. The textbook introduces statistical models as mathematical descriptions of a process and its variation. A model is an assumption-based representation, not a guarantee that the real world follows it exactly.

## Constants, variables and types of data

A constant has one fixed value in the context being considered. A variable can take different values across individuals or observations. Repetition of a value does not turn a variable into a constant: several students can have the same height while other heights remain possible.

| Type | What is recorded? | Example | Common trap |
| --- | --- | --- | --- |
| Quantitative, discrete | Counts or separated numerical values | Number of students in a class | A count cannot take a fractional person |
| Quantitative, continuous | Measurements on a continuum | Height, mass, temperature | Rounding a reading does not change the underlying quantity into a count |
| Qualitative, nominal | Unordered categories | Crop type, soap brand | Numeric category codes do not make this quantitative |
| Qualitative, ordinal | Ordered categories | Low, medium or high satisfaction | Category order does not guarantee equal numerical gaps |

The book calls qualitative variables categorical. It also distinguishes quantities set in advance, such as a chosen fertiliser dose, from random outcomes whose values are not known exactly before observation. A random variable is not a human mistake; it represents uncertain numerical outcomes.

## Order statistics and a simple observation model

Arrange observations from smallest to largest to obtain order statistics. For 8, 3, 8 and 5, the ordered observations are 3, 5, 8, 8. The first order statistic is the minimum and the fourth is the maximum. Repeated values are retained. Descending order lists them from largest to smallest instead.

The chapter's additive model is Y_i = μ + ε_i, so ε_i = Y_i − μ. Here Y_i is observation i, μ is a common population mean in the simple model, and ε_i is a random deviation. Under the zero-mean error assumption, E(ε_i) = 0. This does not force every finite observed set of errors about the population mean to sum to exactly zero.

For example, observations 9 and 12 around a population mean of 10 have deviations −1 and 2, which sum to 1. In contrast, deviations from their own sample mean 10.5 are −1.5 and 1.5 and do sum to zero. Keep this distinction when answering the book's simplified fill-in-the-blank statement about random errors.

## Summation, product and factorial notation

The capital Greek letter Σ means add. In Σ from i = 2 to 5 of Y_i, start at index 2 and finish at index 5: Y₂ + Y₃ + Y₄ + Y₅. There are 5 − 2 + 1 = 4 terms. The index is a label; it is not an extra factor multiplied by the term.

The product symbol Π means multiply: Π from i = 1 to 3 of Y_i = Y₁Y₂Y₃. If the term is squared, square each term before multiplying: Π from i = 1 to 3 of Y_i² = Y₁²Y₂²Y₃². A constant added inside each summand is repeated at every index.

**Worked example:** for Y₁ = 2, Y₂ = 3 and Y₃ = 5, the sum is 10, the product is 30, the sum of squares is 4 + 9 + 25 = 38, and the square of the sum is 100. Therefore ΣY_i² and (ΣY_i)² are different expressions.

For a positive integer n, n! means 1 × 2 × ... × n. Thus 4! = 24, 1! = 1 and 0! is defined as 1. Do not confuse the product symbol Π with the constant π used in circle formulas.

## Descriptive and inferential statistics

Descriptive statistics organises, summarises and presents the data actually observed, using tables, graphs and numerical summaries. Inferential statistics goes further, using sample information and assumptions to estimate or assess a population characteristic. Describing a sample average is descriptive; estimating a population average from that sample is inferential.

The main stages of a statistical problem are:

1. Define the population and the question clearly.
2. Plan the experiment or sampling procedure.
3. Collect, check, organise and analyse the observations.
4. Select a suitable model and make appropriately qualified population statements.

Inferences have uncertainty. An association in observational data alone does not establish a cause-and-effect relationship. Statistical software can calculate results quickly, but a poor design or unsuitable model still produces an unreliable conclusion.

## Why is statistics useful?

In social science it supports comparisons and study of relationships. In economics it helps analyse data and plan forecasts. In plant science it supports experimental design, crop comparisons and assessment of variation. In physical science it helps compare measurements and investigate models. In medical research it supports study design and analysis of treatment evidence. These are applications of statistical reasoning, not promises that a forecast or treatment conclusion will always be correct.

## Primary and secondary data

Primary data are collected first-hand for the current investigation. Secondary data were collected earlier by someone else or for another purpose and are reused. The same dataset can be primary to its original collector and secondary to a later researcher.

The supplied edition describes primary data as newly collected and untreated, and secondary data as already collected and processed. For clear understanding, distinguish origin from formatting: first-hand observations do not stop being primary to their collector when sorted, and an old raw dataset can be secondary to a new user. Primary/secondary and grouped/ungrouped are different classifications.

| Collection method | Benefit | Limitation to check |
| --- | --- | --- |
| Personal investigation | Direct observation and control over collection | Time and scale |
| Trained investigators | Many respondents can be contacted | Training, consistency and cost |
| Posted or online questionnaire | Convenient collection across locations | Non-response and misunderstanding |
| Local representatives | Quick local estimates | Inconsistent definitions and rough estimates |
| Telephone contact | Rapid follow-up | Coverage, response bias and accuracy of replies |
| Internet collection | Efficient electronic forms | Access gaps, duplicates, privacy and selection bias |

Secondary sources include government statistical publications, local-government records, financial institutions, teaching and research organisations, journals, newspapers and online databases. Check the original collector, date, definitions, coverage and method. Being online does not by itself make a dataset reliable.

## Revision checklist

- Identify the target population before naming its sample.
- Match parameter with population and statistic with sample.
- Distinguish a general ratio from a part-to-whole proportion.
- Classify measured quantities, counts and categories separately.
- Expand every Σ or Π using its own limits.
- Explain assumptions before generalising sample results.
- Use the Chapter 1 exercise explanations when a printed answer key conflicts with the definitions.
`,
 exercises:[
 e('1.1','Explain the subject and the different uses of the word statistics.','Statistics is the study of designing investigations and learning from variable data under uncertainty. It includes collection, organisation, summaries, analysis and interpretation. In this chapter the word has four uses: a scientific discipline; numerical facts or records; an informal symbolic use about a person counted in a wider record; and the plural of a statistic calculated from a sample. Give a small example for each, such as the discipline taught in class, college admission figures, an accident record and sample averages.'),
 e('1.2(i)','Distinguish population and sample.','A population is the entire group about which the question is asked. A sample is the selected part observed. If a college surveys 500 students, all college students form the population and those 500 form the sample. Specify the group and study period. A sample supports useful generalisation only when its selection and limitations are considered.'),
 e('1.2(ii)','Distinguish parameter and statistic.','A parameter describes a population, for example the proportion among all college students. A statistic is calculated from sample observations, such as 300/500 = 0.60. The population parameter is fixed for the defined population but may be unknown; a statistic can vary from one possible sample to another.'),
 e('1.3','Distinguish qualitative and quantitative variables.','A qualitative variable records categories, such as crop type or soap brand. A quantitative variable records meaningful numerical amounts, such as height or number of students. Quantitative variables may be continuous measurements or discrete counts. A numeric label for a category is still a label, so coding crops as 1, 2 and 3 does not make crop type a measured quantity.'),
 e('1.4(i)(a-d)','Write the four displayed sums using Σ notation.','| Part | Summation form | Index check |\n| --- | --- | --- |\n| (a) | Σ from i = 3 to 15 of Y_i | 13 terms, starting with Y₃ |\n| (b) | Σ from i = 1 to 4 of Y_i² | Square each of four terms |\n| (c) | Σ from i = 1 to 3 of (Y_i − μ)² | Three squared deviations |\n| (d) | Σ from i = 20 to 30 of bY_i, or bΣ from i = 20 to 30 of Y_i | Eleven terms; b is constant |'),
 e('1.4(ii)(a)','Expand the sum of Y_i from i = 1 to 5.','Y₁ + Y₂ + Y₃ + Y₄ + Y₅. Both endpoints are included.'),
 e('1.4(ii)(b)','Expand the sum of (Y_i − μ) from i = 5 to 8.','(Y₅ − μ) + (Y₆ − μ) + (Y₇ − μ) + (Y₈ − μ) = Y₅ + Y₆ + Y₇ + Y₈ − 4μ. The subtraction of μ occurs four times.'),
 e('1.4(ii)(c)','Expand the sum of Y_i² from i = 1 to 3.','Y₁² + Y₂² + Y₃². This is a sum of squares, not (Y₁ + Y₂ + Y₃)².'),
 e('1.4(ii)(d)','Expand the sum of (Y_i − 9) from i = 2 to 4.','(Y₂ − 9) + (Y₃ − 9) + (Y₄ − 9) = Y₂ + Y₃ + Y₄ − 27. There are three indexed terms.'),
 e('1.4(ii)(e)','Expand the product of Y_i from i = 1 to 3.','Y₁ × Y₂ × Y₃. The printed product symbol means multiply, rather than add.'),
 e('1.4(ii)(f)','Expand the product of (aY_i)² from i = 3 to 6.','(aY₃)²(aY₄)²(aY₅)²(aY₆)² = a⁸Y₃²Y₄²Y₅²Y₆². Four squared factors contribute a² each, giving a⁸.'),
 e('1.4(ii)(g)','Expand the product of (X_i − Y_i) from i = 2 to 4.','(X₂ − Y₂)(X₃ − Y₃)(X₄ − Y₄). Keep the difference paired at the same index; it is not the difference between two separate products.'),
 e('1.5(i-vi)','Classify the six variables in the exercise.','| Part | Variable | Classification |\n| --- | --- | --- |\n| (i) | Sex category recorded for an insect | Categorical, nominal |\n| (ii) | Plant weight | Quantitative, continuous |\n| (iii) | Major crop type in Pakistan | Categorical, nominal |\n| (iv) | Satisfaction level | Categorical, ordinal when levels are ordered |\n| (v) | Teaching standard rated poor, average or good | Categorical, ordinal under this rating interpretation |\n| (vi) | Fahrenheit temperature | Quantitative, continuous |\n\nFor (v), the question names a broad concept rather than a measurement scale. The stated answer assumes categories; a separately defined numerical score would require its own classification.'),
 e('1.6','Explain the main aspects of a statistical problem.','First define the target population and the question, such as estimating a college-wide proportion. Next plan how to obtain observations, using a suitable sampling procedure or experimental design. Then collect, check, organise and analyse the data. Finally use a model appropriate to the design and data to draw qualified statements about the population. Explain assumptions and uncertainty; a convenient sample alone does not justify a precise claim about everyone.',[9,10,13]),
 e('1.7','Distinguish descriptive and inferential statistics.','Descriptive statistics organises and summarises the observations available, for example reporting that 300 of 500 sampled students belong to a recorded category. Inferential statistics uses sample results and a suitable model to estimate or assess population characteristics. The sample proportion 0.60 is a descriptive result; using it to estimate the unknown college-wide proportion is an inference with uncertainty.',[9,13]),
 e('1.8','Distinguish primary and secondary data and describe their sources.','Primary data are collected first-hand for the study, through personal observation, trained investigators, questionnaires, local contacts, telephone interviews or internet forms. Secondary data are reused from existing government publications, local-government records, financial institutions, research organisations, journals, newspapers or online databases. Choose sources according to relevance, definitions, date and collection quality. The textbook links primary data with raw observations and secondary data with processing; origin and processing are distinct, so sorting does not turn a researcher\'s own primary data into secondary data. A telephone or web response is not automatically accurate.',[11,12,13]),
 e('1.9(i-x)','Complete all ten blanks and explain the random-error qualification.','| Part | Answer | Explanation |\n| --- | --- | --- |\n| (i) | Population | The sample is used to learn about the target population |\n| (ii) | Less | The complete sentence is less than or equal to one |\n| (iii) | Parameter | Calculated for the population |\n| (iv) | Statistic | Calculated from the sample |\n| (v) | Constant | Fixed in the stated context |\n| (vi) | Zero, as the printed key states | A simplified statement requiring the qualification below |\n| (vii) | Random | Its outcome is uncertain before observation |\n| (viii) | Quantitative | Numerical measurement or count |\n| (ix) | Inferential statistics | Population conclusions based on sample information |\n| (x) | Primary data | First-hand collection for the study |\n\n**Important distinction for (vi):** printed page 250 supplies zero. Zero-mean random errors have expected sum zero, but an observed finite set about a population mean need not sum to exactly zero. Deviations from the same dataset\'s arithmetic mean do sum to zero. For observations 9 and 12 about population mean 10 the sum is 1, while deviations about sample mean 10.5 sum to zero.',[14,250]),
 e('1.10(i-x)','Assess all ten True/False statements and compare with the printed key.','| Part | Reasoned answer | Reason and source-key note |\n| --- | --- | --- |\n| (i) | True | A numerical population characteristic is a parameter; printed key T agrees |\n| (ii) | False | Statistical reasoning concerns collections and variation, not an isolated fact; printed key T conflicts with this chapter context |\n| (iii) | True, for comparable statistical facts | Related records can be placed in relation for meaningful comparison; printed key F is inconsistent with the intended statement |\n| (iv) | False | Primary/secondary describes origin, while grouped/ungrouped describes organisation; printed key F agrees |\n| (v) | True | A collection of observations is data; printed key F conflicts with the definition |\n| (vi) | True if repeated observations are meant | Different individuals can share the same observed value; a quantity with only one possible value in context is a constant. Printed key T agrees with the repetition reading |\n| (vii) | True for the chapter\'s isolated-value or counting interpretation | An ordinary bounded count has finitely many possible values; printed key F conflicts with that intended definition. Advanced probability uses a broader countable-support definition, so do not generalise the finite claim to every discrete distribution |\n| (viii) | True | Heights are quantitative continuous measurements; printed key F conflicts with the chapter\'s own height example |\n| (ix) | True in this textbook | The introduction explains four uses of the word; printed key T agrees |\n| (x) | True in the intended subset sense | A sample is a selected part of the population; printed key T agrees. Smallness alone does not ensure representativeness |\n\nThese explanations preserve the printed numbering and identify discrepancies instead of silently treating every printed letter as correct. Parts (iii), (vi) and (vii) require the stated interpretation; they are not used as ambiguous scored quiz questions.',[2,7,8,14,250]),
 ],
 exerciseMcqs:[],
 reviewIssues:[
  {question:'1.9(vi)',detail:'Printed zero key needs zero-mean expectation versus observed sample-deviation distinction.'},
  {question:'1.10(ii),(iii),(v),(vii),(viii)',detail:'Printed letters conflict with chapter definitions under the explained elementary reading.'},
  {question:'1.10(vi)',detail:'Repeated values versus a single possible constant value must be distinguished.'},
  {question:'1.5(v)',detail:'Teaching standards requires an explicitly stated categorical rating interpretation.'},
 ],
 practice:[
 ['A survey observes 200 pupils to study all pupils in a school. What is the population?','All pupils in that school',['Only the 200 observed pupils','Only pupils who answered yes','The survey questionnaire'],'The population is the full group about which the study asks a question.'],
 ['Which term describes the 200 selected pupils actually observed?','Sample',['Parameter','Population mean','Treatment'],'A sample is the selected subset from the target population.'],
 ['A numerical characteristic of the whole specified population is a:','Parameter',['Sample','Statistic','Questionnaire'],'A parameter describes the population, while a statistic is computed from a sample.'],
 ['The average height calculated from a selected sample is a:','Statistic',['Population','Sampling frame','Constant of nature'],'The calculation uses sample observations, so it is a statistic.'],
 ['Why might two samples from the same population give different proportions?','Sampling variability',['Every parameter must change','Every sample is a census','Proportions cannot be compared'],'Different selected units can give different sample results even with the same population.'],
 ['A group has 12 boys and 18 girls. What is the boys-to-girls ratio in simplest form?','2:3',['3:2','2:5','5:2'],'The comparison is 12:18; divide both entries by six.'],
 ['A group contains 12 boys out of 30 pupils. What proportion are boys?','0.4',['0.6','2.5','40'],'Part divided by total gives 12/30 = 0.4; forty is the percentage number instead.'],
 ['A proportion of 0.35 corresponds to what percentage?','35%',['0.35%','3.5%','350%'],'Multiply a proportion by 100 to express its percentage.'],
 ['Which interval contains a part-to-whole proportion for non-negative counts and a positive total?','0 to 1 inclusive',['Only numbers greater than 1','Only negative values','Only the value 100'],'The part cannot be negative or exceed the total, so the proportion lies between zero and one.'],
 ['Which study assigns different fertiliser treatments to plots?','An experiment',['A sample survey without treatments','A published census table','An order statistic'],'Treatment allocation is a distinguishing feature of an experiment.'],
 ['What is a sampling frame used for?','Selecting units from a defined list or record',['Multiplying observations','Defining factorials','Guaranteeing a response from everyone'],'A frame provides the operational list or record from which study units are selected.'],
 ['Which variable is categorical?','Type of crop',['Plant mass in grams','Height in centimetres','Number of leaves'],'Crop type records a category rather than a numerical amount.'],
 ['Which variable is an ordinary discrete count?','Number of pupils in a classroom',['A pupil\'s height','Air temperature','Mass of a grain'],'Pupils are counted in separated whole-number values.'],
 ['Which underlying quantity is continuous?','Plant height',['Number of books','Number of pupils','Number of survey replies'],'Height is a measurement that can vary continuously, even if readings are rounded.'],
 ['Low, medium and high satisfaction are normally what type of data?','Ordered categories',['Continuous measurements in metres','A count of people','Unordered physical constants'],'The labels have an order but do not establish equal numerical distances.'],
 ['A school codes crop categories as 1, 2 and 3. The crop variable remains:','Categorical',['A continuous height','A population mean','A measured mass'],'Numeric labels identify categories; they do not create quantitative measurements.'],
 ['Arrange 8, 3, 8 and 5 in ascending order.','3, 5, 8, 8',['8, 8, 5, 3','3, 8, 5, 8','3, 5, 8'],'Ascending order runs from smallest to largest and keeps repeated observations.'],
 ['For ordered observations 3, 5, 8 and 8, what is the minimum order statistic?','3',['5','8','24'],'The first value in ascending order is the minimum.'],
 ['In Y_i = μ + ε_i, what is ε_i?','Y_i − μ',['Y_i + μ','μ − Y_i²','Y_iμ'],'Subtract the common mean from both sides to obtain the deviation.'],
 ['Expand the sum of Y_i from i = 2 to 4.','Y₂ + Y₃ + Y₄',['Y₁ + Y₂ + Y₃ + Y₄','Y₂Y₃Y₄','Y₂ + Y₄'],'The summation includes each integer index from two through four.'],
 ['How many terms are in a sum indexed from i = 3 to 15 inclusive?','13',['12','15','18'],'Count both endpoints: 15 − 3 + 1 = 13.'],
 ['Expand the product of Y_i from i = 1 to 3.','Y₁Y₂Y₃',['Y₁ + Y₂ + Y₃','3Y₁','Y₁Y₃'],'The product symbol instructs multiplication of all indexed factors.'],
 ['For Y₁ = 2, Y₂ = 3 and Y₃ = 5, what is the sum of squares?','38',['100','30','10'],'Square before adding: 4 + 9 + 25 = 38.'],
 ['For Y₁ = 2, Y₂ = 3 and Y₃ = 5, what is their product?','30',['10','38','100'],'Multiply the observations: 2 × 3 × 5 = 30.'],
 ['What is 4 factorial?','24',['4','16','0'],'The factorial is 4 × 3 × 2 × 1 = 24.'],
 ['What is the defined value of 0 factorial?','1',['0','Undefined','10'],'The standard factorial convention sets 0! equal to one.'],
 ['Reporting the average of the students actually surveyed is an example of:','Descriptive statistics',['A guaranteed population conclusion','Treatment allocation','A sampling frame'],'It summarises the observations available without itself making a population inference.'],
 ['Estimating a population proportion from a sample uses:','Inferential statistics',['Only alphabetical sorting','Factorial notation','A product expansion'],'Inference uses sample information and assumptions to say something about a population.'],
 ['A researcher collects measurements first-hand for the current study. These are:','Primary data',['Automatically secondary data','Only grouped data','Always error-free data'],'Primary describes first-hand origin, not a guarantee of accuracy or a particular table format.'],
 ['A student reuses a government dataset collected earlier by another organisation. For this student it is:','Secondary data',['A newly assigned treatment','A primary personal measurement','A mathematical constant'],'The student is reusing existing observations rather than collecting them first-hand.'],
 ],
};
