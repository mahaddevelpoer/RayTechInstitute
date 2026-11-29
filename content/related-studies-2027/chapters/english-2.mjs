const e=(group,number,prompt,answer,pages)=>({group,number,prompt,answer,pages});
const essay=`Education is essential for nation-building because a country needs informed citizens, capable workers and responsible leaders. In his address to students at Dhaka University in March 1948, Quaid-e-Azam connected learning with public duty. His argument suggests that education should prepare young people to solve national problems rather than merely compete for a limited number of government posts.

First, education develops the knowledge needed for productive work. A growing economy requires people who understand technology, commerce, banking, law and industry. When students acquire useful skills, they can create opportunities and improve existing services. The speech supports this point through the example of a young man whose knowledge of banking helped him progress after leaving government employment. The example links individual preparation with wider economic development.

Second, education strengthens responsible citizenship. Students need to recognise the difference between genuine public service and exploitation for private gain. Careful reading, sound reasoning and informed discussion help them examine claims rather than accept every confident speaker. These habits support accountability and cooperation in a free society.

Some people argue that obtaining a degree is enough to secure personal success. However, a qualification has limited value when its holder cannot apply knowledge, work honestly or consider other career paths. Education must therefore combine understanding with practical competence and ethical judgment. The speech's criticism of a narrow clerical ambition reinforces this distinction.

Schools, universities and students share this responsibility. Institutions should connect learning with real problems, while students should study seriously and respect useful work. Education cannot solve every difficulty by itself, but it gives people the capacity to respond wisely. By joining knowledge, skill and public responsibility, it becomes a foundation for a stronger and more self-reliant nation.`;
const journal=`24 March 1948, Dhaka

Today I attended the university convocation and listened to Quaid-e-Azam. I had expected a formal academic address, but his friendly advice made the occasion feel personal. While he was speaking, I was thinking about the narrow career plans I had made.

Now I understand that independence brings responsibilities. Pakistan has faced severe difficulties, and useful work matters more than an impressive job title. I am reconsidering my plans and looking for ways to develop practical skills alongside my studies.

I will complete my education seriously and explore work in commerce or a technical field. By the end of next year, I will have completed a course that strengthens my ability to serve the community. This address has given me a clearer sense of purpose.`;
const translation=`اپنے ساتھ انصاف، اپنے والدین کے ساتھ انصاف اور درحقیقت ریاست کے ساتھ انصاف کا تقاضا یہ ہے کہ آپ کی بنیادی مصروفیت اپنی پوری توجہ صرف اپنی تعلیم پر مرکوز کرنا ہو۔ صرف اسی طرح آپ اپنے آپ کو زندگی کی اس جدوجہد کے لیے تیار کر سکتے ہیں جو آگے آپ کی منتظر ہے۔ صرف اسی طرح آپ اپنی ریاست کے لیے ایک قیمتی اثاثہ، قوت کا سرچشمہ اور باعثِ فخر بنیں گے۔ صرف اسی طرح آپ اس کے سامنے موجود بڑے سماجی اور معاشی مسائل حل کرنے میں اس کی مدد کر سکتے ہیں اور اسے اس قابل بنا سکتے ہیں کہ وہ دنیا کی ترقی یافتہ اور مضبوط ترین قوموں میں اپنا مقررہ مقام حاصل کرے۔`;
const reading=[
 ['Independence and its implications','Quaid-e-Azam explains that students are entering adult life in a sovereign state of their own, with a government responsible to its people. This change creates obligations as well as opportunities. Understanding it helps graduates see that their learning and conduct can strengthen the state, rather than treating freedom simply as a personal privilege.'],
 ['Militant and constructive spirits','The earlier struggle demanded resistance to colonial rule. After independence, the need is constructive work: managing institutions, helping people and solving practical problems. Such work requires sustained discipline, expertise and cooperation. The speaker considers it more demanding than protest because creating a functioning state involves continuing responsibilities rather than a single act of resistance.'],
 ['Youth responsibility and economic self-reliance','The ideas support one another. In paragraph 5, students are urged to study so they can help solve social and economic problems. In paragraph 8, they are encouraged to enter technical work, commerce, industry and banking. Education supplies the ability to work productively; responsible career choices turn that ability into national economic strength.'],
 ['Criticism of colonial education','The speaker argues that the older system encouraged graduates to see clerical government employment as their main goal. It produced a narrow career mentality instead of preparing students to explore a wider economy. His criticism asks young people to develop useful abilities and judge work by its contribution, rather than by a government title alone.'],
 ['Government service as the only ambition','The government cannot employ every graduate. If students prepare for no other path, many may become disappointed and vulnerable to people who exploit their frustration. The speaker does not condemn all public service; he criticises making it the sole ambition and encourages other productive occupations.'],
 ['Freedom and license','Freedom does not give a person the right to ignore the rights of others or the interests of the state. It must be exercised with discipline and responsibility. For example, expressing an opinion is compatible with respecting other people and accepting lawful obligations; acting without regard for consequences is not responsible freedom.'],
 ['Citizenship and career diversification','Responsible citizenship includes acquiring skills and using them honestly. Career diversification helps graduates support themselves while meeting needs in banking, industry, trade, law and technical work. The speech develops this link by moving from the duties of free citizens to the practical opportunities through which educated young people can fulfil those duties.'],
 ['Development of the government-jobs argument','The speaker first identifies a habit inherited from colonial education: equating success with a government appointment. He next explains that vacancies are limited and that disappointed graduates can be exploited. Finally, he proposes alternatives and gives the banking example. This progression turns criticism into practical advice that supports the wider message of constructive nation-building.']
];
const derivations=[['constructive','An adjective describes efforts.'],['realistic','An adjective describes the students’ approach.'],['exploit','The infinitive “to exploit” needs the base verb.'],['testimony','A noun names the evidence of resilience.'],['vigilant','An adjective follows stay and describes the required state.']];
const verbAnswers=[['c: gained','A completed event with the definite past date 1947 takes the simple past.'],['b: has faced','“Since its creation” connects past experience with the present.'],['a: focus','A modal such as must is followed by the base form.'],['b: will have established','“By the end of the year” gives a future completion point.'],['a: encouraged','Simple past suits the historical speech. Literary present can occur when discussing a text, but the historical reading is the exercise’s natural choice.'],['a: are enrolling','Now indicates a current activity.'],['a: work','This is the preferred general statement. “Are working” is also grammatical for current activity; the sentence alone does not uniquely exclude it. A different past context could support worked.'],['c: stressed','The sentence refers to the historical speech, making simple past the expected reading.']];
export default {
 subject:'english',number:2,title:'Responsibility of the Youth in Nation-Building',bookPages:[13,24],reviewedFor:['bise2027'],
 summary:'English Unit 2 explains Quaid-e-Azam’s advice to graduates about education, responsible freedom and productive careers. Learn how his argument moves from independence to practical nation-building. The separate exercises include comprehension answers, vocabulary, tense analysis, discussion models, an argumentative essay and an Urdu translation. Independent MCQs provide additional revision.',
 scope:'Punjab Grade 11 English reader, Unit 2, retained under the user-supplied ALP for Annual Examination 2027, PDF page 12. The speech is presented in the textbook as excerpts from the Dhaka University Convocation address of 24 March 1948. It is studied here as a historical text; its examples and quoted salaries are not current career or income advice. PBTE DIT English requires a separate syllabus selection.',
 notes:`## What is the central argument of Unit 2?

Quaid-e-Azam asks graduates to connect their education with public responsibility. Independence creates the opportunity to build institutions and improve economic life, but it also requires disciplined work. His central advice is to study seriously, recognise exploitation and consider productive careers beyond the limited supply of government appointments.

**Easy idea:** lesson ka paigham sirf government job se bachna nahi. Taleem, useful skills, zimmedari aur mulk ki practical zarooriyat ko apne career ke saath jorna asal point hai.

## Follow the development of the speech

| Stage | Main point | Why it matters |
| --- | --- | --- |
| Opening | Advice is offered with personal concern for students | Establishes a friendly, serious relationship |
| Independence | Students now belong to a sovereign state | Explains new opportunities and responsibilities |
| Constructive work | Building is harder than protest alone | Changes the focus from resistance to sustained service |
| Early challenges | Displacement and economic difficulties test the state | Explains the need for resilience and vigilance |
| Education | Students must prepare themselves through study | Connects learning with future contribution |
| Career choices | Government cannot employ every graduate | Encourages realistic diversification |
| Practical example | Banking knowledge supports a young man’s progress | Illustrates an alternative route to useful work |

Read historical statements in their setting. The passage’s description of early conflicts represents the speaker’s account and purpose in 1948. Its banking example illustrates the value of preparation; its salary figures should not be presented as modern earnings or a guaranteed career outcome.

## Freedom with responsibility

The distinction between freedom and license is central. A free citizen can make choices, but must consider other people’s rights and the shared life of the community. Responsible freedom therefore requires judgment, discipline and cooperation. The speaker links national independence with personal obligations rather than unlimited individual permission.

The speech also contrasts a militant spirit with a constructive spirit. The first concerns struggle against colonial rule; the second concerns building and running a country. Constructive work demands expertise, patience and honest administration. A strong answer should explain the change in purpose, not merely repeat the two labels.

## Education and career self-reliance

Education prepares graduates to understand problems and contribute to solutions. The speaker criticises an inherited assumption that a degree should lead only to clerical employment. He identifies other fields, including commerce, banking, trade, industry, law and technical work. Useful work is treated as dignified, including manual labour.

Avoid the claim that the speech rejects all government employment. Its criticism concerns making government service the only ambition when vacancies are limited. A reader can recognise the value of public service while understanding the need for other occupations.

## How to answer analytical questions

State the idea you are discussing, identify a relevant part of the passage and explain the connection. For a question linking youth responsibility with economic self-reliance, use both the advice about serious study and the later advice about productive careers. Two disconnected quotations do not by themselves explain how the ideas interact.

For the writer’s tone, distinguish encouragement from a lack of seriousness. The opening is friendly, but the warnings and instructions are purposeful. The overall effect is encouraging and forward-looking, with firm expectations about conduct.

## Vocabulary in context

| Word or phrase | Contextual sense | Original example |
| --- | --- | --- |
| laurels | Achievements or honours | The prize recognised her academic laurels. |
| threshold | A point of entry or beginning | Graduation can mark the threshold of a career. |
| vigilance | Alert attention to possible danger | Careful judgment requires vigilance. |
| disgruntled | Dissatisfied or annoyed | Disgruntled applicants needed fair guidance. |
| exploit | Use someone unfairly for private benefit | A dishonest organiser may exploit frustration. |
| avenue | A possible route or opportunity | Technical training opened another avenue. |
| upheaval | Severe disturbance or disruption | Families struggled after the upheaval. |

The glossary gives incumbent as a noun referring to an office-holder. In the speech’s phrase “duty which is incumbent upon”, it functions differently: the adjective means required as a responsibility. Learn the sense used in the sentence rather than transferring a dictionary entry mechanically.

## Word families and grammar

A word’s grammatical role determines its form: construction is a noun, constructive an adjective and constructively an adverb. In “They offered constructive advice”, the adjective modifies advice. In “They responded constructively”, the adverb modifies responded.

Not every family preserves exactly the same meaning. Serviceable means usable or fit for a purpose, while serviceably means adequately in that sense. These are valid forms related to service, but they do not simply mean performing service selflessly. The exercise answer identifies this difference.

## Understand the tense pattern

| Form | Typical structure | Original example |
| --- | --- | --- |
| Simple present | base verb; third-person singular −s | She studies regularly. |
| Simple past | past form | They attended the meeting. |
| Simple future | will + base verb | We will apply tomorrow. |
| Present continuous | am/is/are + −ing | They are preparing a plan. |
| Past continuous | was/were + −ing | She was studying when I called. |
| Future continuous | will be + −ing | We will be working at noon. |
| Present perfect | has/have + past participle | They have completed the task. |
| Past perfect | had + past participle | She had left before I arrived. |
| Future perfect | will have + past participle | We will have finished by Friday. |
| Present perfect continuous | has/have been + −ing | He has been learning for a year. |
| Past perfect continuous | had been + −ing | They had been waiting before the office opened. |
| Future perfect continuous | will have been + −ing | By June, she will have been teaching for a year. |

Find the complete verb phrase, including auxiliaries. A word ending in −ing is not automatically a continuous tense: it may be a non-finite participle. Likewise, must work contains a modal and a base verb; it is not a past or perfect construction.

In a conditional such as “The nation will thrive if its citizens work together”, the main clause expresses a future result and the if-clause uses simple present. In an event timeline, use the stated events as well as verb forms: a refugee crisis occurring after independence cannot be placed before independence simply because the exercise uses had faced.

## Prepare the writing and speaking tasks

An argumentative essay needs a clear claim, evidence from the passage and reasoning that connects the two. The model essay argues that education contributes practical skills and informed citizenship. It also considers why a degree without application is insufficient. The textbook does not specify a word limit for this task; follow any additional teacher or examination instruction.

The journal is a creative classroom response, not a historical record. It should make the imagined student’s past experience, current reflection and future intention clear through different tenses. The exercise model identifies eight forms so that you can check the grammar.

For translation, preserve the relationships between ideas rather than copying English word order into Urdu. In this passage, “battle of life” refers to the challenges of life; “asset” means a useful contribution to the state, not only money or property. The separate exercise contains a complete Urdu rendering.

During discussion or debate, connect claims with examples and respond to another speaker’s point. Unity does not require pretending that everyone has the same opinion; respectful disagreement can help a group make a better-informed decision.`,
 references:['[Merriam-Webster: serviceable and serviceably](https://www.merriam-webster.com/dictionary/serviceable)','[Cambridge Dictionary: incumbent as an adjective and noun](https://dictionary.cambridge.org/dictionary/english/incumbent)'],
 excluded:{},
 exercises:[
 ...reading.map(([prompt,answer],i)=>e('Reading and Critical Thinking A',String(i+1),prompt,answer,[i<3?17:18])),
 ...derivations.map(([answer,why],i)=>e('Reading and Critical Thinking C',String(i+1),'Select the appropriate word form in the source sentence.',`**${answer}.** ${why}`,[i<3?19:20])),
 e('Vocabulary and Grammar A','1-4','Complete all four word-family rows.',`| Source word | Noun | Adjective | Adverb |\n| --- | --- | --- | --- |\n| free | freedom | free | freely |\n| serve | service | serviceable | serviceably |\n| construct | construction | constructive | constructively |\n| responsible | responsibility | responsible | responsibly |\n\n**Meaning note:** serviceable and serviceably mean fit for use and adequately in that sense. They are legitimate related forms, but are not identical in meaning to serving people. “Responsible” is already an adjective, even though it appears in the source’s base-word column. Word-family charts are not a reason to invent uncommon or incorrect forms.`,[20]),
 e('Vocabulary and Grammar B','1','Use the construct word family in original sentences.',`**Verb:** Engineers construct safe bridges.\n\n**Noun:** The construction of the library took a year.\n\n**Adjective:** The group offered constructive criticism.\n\n**Adverb:** The students responded constructively to the feedback.\n\nThe adjective and adverb here concern a helpful approach; their meaning is related to, but broader than, physically building something.`,[20]),
 e('Vocabulary and Grammar D','1','Identify the verb phrases in the adapted passage.',`| Source phrase | Analysis |\n| --- | --- |\n| have broken | Present perfect: have + past participle |\n| are | Simple present of be |\n| is | Simple present of be |\n| working for the good of the State | Non-finite participial phrase in this sentence; not an independent present-continuous verb phrase |\n| must work | Modal must + base verb, expressing obligation |\n| will overcome | Simple future in the school tense convention |\n| continue | Simple present in the if-clause |\n\nThe words responsible, united and disciplined describe states or qualities here; their appearance does not turn them into separate finite tense forms.`,[22]),
 e('Vocabulary and Grammar E','1','Model journal using at least five different tense forms.',`**Creative classroom model, not a historical diary.**\n\n${journal}\n\n**Tense check:** attended: simple past; had expected: past perfect; was speaking / was thinking: past continuous; understand: simple present; has faced / has given: present perfect; am reconsidering: present continuous; will complete: simple future; will have completed: future perfect. These supply eight distinct forms.`,[22]),
 e('Vocabulary and Grammar F','1-5','Identify the forms and arrange the historical/current/future events.',`1. **had faced:** past perfect, referring to the refugee crisis after independence and before an understood later past reference.\n2. **broke:** simple past, independence in 1947.\n3. **must remain:** modal obligation with a base verb, expressing an ongoing duty rather than a dated past event.\n4. **are dedicating:** present continuous, activity in the exercise’s current frame.\n5. **will thrive:** future result; **work:** simple present in the conditional clause.\n\n**Reasoned timeline:** event 2 (independence) comes before event 1 (the crisis explicitly described as after independence). Events 3 and 4 concern ongoing or current duty/activity. Event 5 describes a possible future outcome. A past-perfect form alone cannot reverse the historical ordering stated by the sentence.`,[22]),
 ...verbAnswers.map(([answer,why],i)=>e('Vocabulary and Grammar G',String(i+1),'Choose the verb form for the corresponding source sentence.',`**Preferred answer: ${answer}.** ${why}`,[22])),
 e('Oral Communication','A','Model group discussion: unity and early challenges.',`**Claim:** a new state needs cooperation to solve problems that no individual can solve alone.\n\n**Text evidence:** the address describes displacement, rehabilitation needs and economic difficulties.\n\n**Explanation:** coordinated effort allows people with different skills to contribute to shared recovery and productive work.\n\n**Discussion practice:** one speaker introduces the claim, another explains an example, and a third summarises a classmate’s point before adding a response. Respect different interpretations and distinguish the speech’s historical account from present-day claims.`,[23]),
 e('Oral Communication','B','Original classroom role-play responding to the historical address.',`**Fictional classroom dialogue; these are not recorded statements by historical figures.**\n\nStudent A: I thought a government appointment was the only sign of success.\n\nStudent B: The address asks us to consider the skills the country needs. What other field interests you?\n\nStudent A: I could study banking or learn a technical skill while completing my degree.\n\nStudent B: Then explain how that preparation could help both you and your community.\n\nStudent A: It could help me earn honestly and provide a useful service.\n\nRehearse clear pronunciation, listen before replying and identify which ideas are supported by the textbook.`,[23]),
 e('Oral Communication','C','Model debate outline: unity in nation-building.',`**Opening claim:** unity helps people cooperate on shared national problems.\n\n**Supporting reason:** common goals make it easier to coordinate resources, study seriously and build useful institutions.\n\n**Possible counterargument:** agreement can become unthinking conformity if criticism is discouraged.\n\n**Response:** constructive unity includes honest discussion and fair treatment; people can disagree about methods while cooperating on shared responsibilities.\n\n**Conclusion:** active listening helps a debate clarify differences and find workable common ground. Use the speech as evidence and state the interpretation in your own words.`,[23]),
 e('Writing Skills','A','Original argumentative essay: education and nation-building.',essay,[23,24]),
 e('Writing Skills','B','Urdu translation of the complete specified study-responsibility paragraph.',translation,[24])
 ],
 exerciseMcqs:[
 ['Reading B1','Purpose of the personal opening','c: connect with students personally','The opening frames the address as friendly advice, while acknowledging its informal nature.',18],
 ['Reading B2','Outcome of independence','c: a free government responsible to its people','This is the constitutional responsibility emphasised in the passage.',18],
 ['Reading B3','Warning about freedom','c: it must not be mistaken for lawlessness','Freedom is linked with discipline and respect for others.',18],
 ['Reading B4','Early circumstances','c: challenging but full of hope','The speech describes severe difficulties alongside resilience.',18],
 ['Reading B5','Historical event mentioned','b: Punjab and Delhi riots','These events illustrate the passage’s account of displacement and hardship.',18],
 ['Reading B6','Purpose of serious study','b: a strong and self-reliant nation','Students should prepare to address social and economic needs.',19],
 ['Reading B7','Narrow job mentality','b: colonial influence limiting growth','The criticism concerns relying on government jobs alone.',19],
 ['Reading B8','Alternative career paths','c: manual work, trade, industry and technical fields','The speech identifies several productive occupations.',19],
 ['Reading B9','Illustrative example','c: progress in banking after government service','The example supports the value of specialised preparation.',19],
 ['Reading B10','Overall tone','c: encouraging and visionary','Firm advice is combined with confidence in the students’ potential.',19],
 ['Grammar C1','Laurels','b: achievements','The context concerns academic honours, not physical leaves or decoration.',20],
 ['Grammar C2','Selfish','c: self-centred','The surrounding words concern personal gain.',20],
 ['Grammar C3','Threshold','d: entrance','It marks entry into the wider world, rather than the end of life.',20],
 ['Grammar C4','Constructing','a: creating','The sense is building institutions and national life.',20],
 ['Grammar C5','Upheaval','c: disruption','The context describes severe disturbance after partition.',20]
 ],
 practice:[
 ['What is the central connection in Unit 2?','Education with responsible nation-building',['A degree with guaranteed government employment','Freedom with unlimited personal permission','Banking with guaranteed modern salaries'],'The passage joins learning, public duty and productive work.'],
 ['Why does the speech criticise government service as the only ambition?','Vacancies are limited and other useful careers exist',['All public service is dishonourable','Degrees are always useless','Students should abandon education'],'The criticism is of narrow ambition, not every government occupation.'],
 ['What does freedom without license require?','Respect for others and shared responsibilities',['Ignoring every obligation','Avoiding all career choices','Depending only on protest'],'The passage links freedom with discipline and cooperation.'],
 ['Which activity best illustrates a constructive spirit?','Using skills to solve a practical community problem',['Rejecting every responsibility','Waiting for a title without preparation','Repeating a slogan without action'],'Constructive work contributes to institutions and people.'],
 ['Which pair best supports the relationship between learning and economic self-reliance?','Serious study and productive career skills',['Only a degree title and no skills','Personal frustration and exploitation','An unrelated date and a slogan'],'The speech connects preparation with useful work.'],
 ['In this lesson, laurels most nearly means what?','Achievements',['Punishments','Failures','Confusion'],'The context is academic success.'],
 ['What does vigilance mean?','Alert attention to danger or trouble',['Carelessness','A guaranteed salary','A university building'],'The speech urges careful judgment.'],
 ['In “a duty incumbent upon us”, incumbent means what?','Required as a responsibility',['The name of an official here','Optional entertainment','A type of employment'],'The adjective sense differs from the office-holder noun sense.'],
 ['What is the noun in the responsible word family?','Responsibility',['Responsibly','Responsible','Respondingly'],'Responsibility names the quality or duty.'],
 ['Choose the adverb in the construct family.','Constructively',['Construction','Constructive','Construct'],'The −ly form can modify an action.'],
 ['What does serviceable usually mean?','Usable or fit for purpose',['Always selflessly serving people','Unable to function','A person holding office'],'A related word can have a distinct meaning.'],
 ['Which verb phrase is present perfect?','Have broken',['Broke','Had broken','Will break'],'Present perfect uses have/has plus a past participle.'],
 ['Which verb phrase is past perfect?','Had expected',['Have expected','Am expecting','Will expect'],'Past perfect uses had plus a past participle.'],
 ['Which verb phrase is future perfect?','Will have completed',['Will complete','Completed','Has completed'],'It expresses completion by a future reference point.'],
 ['Why is working not always a continuous tense by itself?','It can be a non-finite participle without a finite auxiliary',['Every −ing word is simple past','Only nouns end in −ing','Continuous forms never use auxiliaries'],'The full grammatical construction determines the analysis.'],
 ['What follows the modal must in “must ___ attention”?','Focus',['Focused','Focusing','Focuses'],'A modal is followed by the base verb.'],
 ['Choose the expected form with the definite past date 1947.','Gained',['Has gained','Is gaining','Will gain'],'A completed event at a definite past time uses simple past.'],
 ['Which form fits an ongoing experience beginning at creation?','Has faced',['Had facing','Is faced yesterday','Will faced'],'Since often connects a past starting point to the present.'],
 ['In “will thrive if citizens work together”, what is work?','Simple present in the conditional clause',['Simple past','Future perfect','Past continuous'],'The main future result does not require will in the if-clause.'],
 ['What should determine the order of the timeline exercise?','Stated event relationships as well as verb forms',['Past perfect must always precede independence','The printed item numbers alone','The longest sentence first'],'The crisis is explicitly after independence, despite its past-perfect phrasing.'],
 ['What should a sound argumentative essay include?','A claim, evidence and reasoning',['Only a title','Unconnected quotations','An invented source presented as fact'],'Reasoning explains how evidence supports a claim.'],
 ['How should an imagined convocation journal be labelled?','A creative classroom response',['A verified historical diary','An official transcript','A new government policy'],'The writing exercise invites imagination, not a fabricated historical record.'],
 ['Why are salary amounts in the speech not current career predictions?','They belong to a historical example',['They automatically adjust for inflation','Every graduate earns the same amount','They are modern verified wage data'],'The passage illustrates an argument in its 1948 context.'],
 ['What improves a group debate?','Listening and responding to another speaker’s reasoning',['Ignoring every alternative','Inventing quotations','Repeating only the opening claim'],'Active listening supports a meaningful response.'],
 ['What does asset mean in the translation passage?','A valuable contribution or source of strength',['Only a bank account','A problem for the state','An unrelated building'],'Its contextual meaning is broader than financial property.']
 ],
 writingSamples:[{label:'Argumentative essay',text:essay,min:250,max:400}]
};
