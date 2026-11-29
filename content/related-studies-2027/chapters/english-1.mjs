const e=(group,number,prompt,answer,pages)=>({group,number,prompt,answer,pages});
const essay=`The Farewell Sermon of Rasoolullah ﷺ presents a lasting message of human dignity, equality and moral responsibility. Delivered during the final pilgrimage, it reminded the community that faith must shape everyday conduct. Its central principles remain relevant wherever people face discrimination, injustice or divisions created by wealth, race and social status.

One important teaching is the equality of human beings. The sermon rejects claims of superiority based on ethnicity or colour. A person's worth is connected with righteous conduct rather than inherited privilege. In a modern classroom, this principle means respecting every learner and providing fair opportunities without judging family background or language. It also challenges prejudice in workplaces and public institutions.

A second teaching is justice. Rights should be protected through consistent principles rather than personal influence. Leaders must accept responsibility for their decisions, while individuals should avoid harming others for private advantage. Honest dealings, fair treatment and respect for the vulnerable make justice visible in ordinary life. These practices strengthen confidence between neighbours, employers, workers and public officials.

The sermon also affirms moral integrity. Belief becomes meaningful when people act truthfully and recognise their obligations to others. A society cannot remain peaceful if its members demand rights while neglecting responsibilities. Respectful disagreement and concern for other people's dignity therefore belong beside personal honesty.

The continuing value of the Farewell Sermon lies in turning these principles into action. Individuals can resist prejudice, keep promises and treat others fairly. Communities can promote equal opportunity and accountable leadership. By connecting faith with responsible conduct, the sermon offers guidance for building relationships based on justice, compassion and shared human worth.`;
const biography=`Hazrat Khadijah (RA) holds an honoured place in the early history of Islam. The textbook describes her as a respected woman of Makkah with intelligence, strong character and considerable business ability. She managed a prosperous trading enterprise and valued integrity in the people she trusted with its affairs.

Having heard of the honesty of Rasoolullah ﷺ, she entrusted him with a trade expedition to Syria. His upright dealings and respectful conduct impressed her deeply. Their marriage was founded on mutual respect and affection. Her support later became especially important when the first revelation marked the beginning of his divine mission.

Hazrat Khadijah (RA) offered reassurance at a time of great responsibility and uncertainty. She believed in the truth of his mission and stood beside him during the difficult early years. Her contribution was both emotional and financial. By placing her resources and confidence behind the cause of Islam, she helped provide stability while the first believers faced opposition and hardship.

Her life brings together practical ability, generosity and steadfast faith. She is remembered as the first believer and as a model of loyal support in adversity. Her example teaches that service includes wise action, encouragement and the responsible use of resources. For students, her biography illustrates how courage and compassion can strengthen a community during its most demanding beginnings.`;
const reading=[
 ['Lasting legacy','The lesson presents Rasoolullah ﷺ as an example of truthfulness, mercy, justice and responsible leadership. These values can guide people across cultures because every community needs fairness and trust. His response to hardship and his concern for others show how moral principles can shape both personal behaviour and social institutions.'],
 ['Hilf al-Fudul','Hilf al-Fudul was an alliance formed to defend people facing oppression and uphold justice. Participation showed concern for rights before the beginning of the divine mission. The lesson uses this event to show that commitment to fairness was a consistent part of his character rather than a response to personal advantage.'],
 ['Support of Hazrat Khadijah (RA)','She provided reassurance and stood beside Rasoolullah ﷺ during the difficult early years of his mission. She also offered financial support through her resources. This combination helped him face opposition with a dependable source of encouragement and practical assistance. Her faith and loyalty were therefore central to the early community.'],
 ['Charter of Madinah','The Charter of Madinah provided a framework for communities living together under shared responsibilities. The lesson associates it with civic equality, religious freedom and protection under law. It helped unite diverse groups and made cooperation and fairness principles of public life rather than privileges limited to one tribe.'],
 ['Importance of the Hijrah','The migration from Makkah to Madinah moved the Muslim community away from severe persecution and created an opportunity to organise its collective life. In Madinah, a society could develop institutions and relationships based on shared obligations. The Hijrah therefore changed the circumstances in which Islam could grow and be practised.'],
 ['Writer’s focus and purpose','The writer selects examples of mercy, justice and equality to emphasise moral leadership. This choice encourages readers to connect historical events with responsibilities in their own lives. It is reasonable to infer that the purpose is both informative and instructive: to explain the mission and inspire thoughtful, ethical conduct.'],
 ['Universal message of the final sermon','The sermon challenges superiority based on race, colour or ancestry and links worth with righteous action. Its message asks people to recognise one another’s dignity and behave justly. These principles extend beyond a particular social group and can be understood as a call for equal respect and moral responsibility.'],
 ['Conquest and general amnesty','The Conquest of Makkah gave Rasoolullah ﷺ the power to retaliate against earlier opponents. Instead, the general amnesty demonstrated mercy and willingness to move beyond revenge. This decision helped replace hostility with the possibility of reconciliation and a more united society, revealing the strength of compassionate leadership.']
];
const forms=[['idolatry','A noun is needed after “widespread”.'],['character','The noun names the qualities of a person.'],['honesty','A noun follows “a reputation for”.'],['upholding','After the preposition “to” in “commitment to”, use a noun or gerund.'],['impressed','The past participle describes the effect on Hazrat Khadijah (RA).'],['generosity','The noun names the quality.'],['revolutionary','An adjective modifies “transformation”.'],['resilience','A noun is coordinated with “patience”.'],['equality','A noun is needed after “civic”.'],['decisive','An adjective modifies “moment”.']];
const grammar=[['composed','adjective','It describes the reply, even though it is formed from a verb.'],['launch','verb','The infinitive “to launch” expresses an action.'],['conduct','noun','It names behaviour and is the subject of “was questioned”.'],['across','preposition','It relates the journey to “the desert”.'],['constructive','adjective','It describes the criticism.'],['eloquently','adverb','It modifies how he spoke.'],['balance','verb','The infinitive “to balance” names the action to be learned.'],['abstract','adjective','It describes the concepts.'],['command','noun','It names the order that was executed.'],['outside','adverb','Here it tells where they waited and has no following noun complement.']];
const prepositions=[['with','The usual collocation is “pleased with her results”; “pleased about” can also be grammatical with a focus on the situation.'],['in','Use “in” before a city name.'],['during','It identifies the time within the meeting; “in the meeting” also has a natural contextual reading.'],['about','The object is attendance, the matter about which the teacher is strict.'],['to','“Back to the library” marks the return destination.'],['for','It emphasises an employment relationship. “At the same company” is also grammatical when referring to the workplace.'],['on','Use “on the first weekend” when a particular weekend is specified; “at weekends” is a different construction.'],['about','It introduces the subject of the argument. “An argument over” something is also idiomatic.'],['around','It suggests visiting different places. “Across Europe” is also possible when movement over the region is intended.'],['at','The standard construction is “arrive at the airport”, not “arrive to”.']];
export default {
 subject:'english',number:1,title:'Khatam-un-Nabiyeen Hazrat Muhammad ﷺ',bookPages:[1,12],reviewedFor:['bise2027'],
 summary:'English Unit 1 studies the life, character and mission of Rasoolullah ﷺ through the values of honesty, mercy, justice and equality. Learn the sequence of events and explain the writer’s purpose. Use the separate numbered textbook answers for comprehension, vocabulary, grammar, discussion and writing, then attempt independent MCQs.',
 scope:'Punjab Grade 11 English reader, Annual Examination 2027. Unit 1 remains in the user-supplied ALP; excluded units are 4, 7, 9 and 12, as listed on ALP PDF page 12. This reader resource is not a substitute for the separate English Grammar and Composition book or the PBTE DIT English syllabus.',
 notes:`## What is the main idea of Unit 1?

The lesson follows the life and mission of Rasoolullah ﷺ to show how strong character can transform a community. Personal honesty, concern for people facing injustice and patience during persecution prepare the reader to understand later examples of civic cooperation, forgiveness and equal human dignity.

**Easy idea:** sirf waqiat ki dates yaad na karein. Har waqia ke saath yeh samjhein ke us mein honesty, justice, mercy ya leadership kaunsa pehlu nazar aata hai.

## Events and the values they illustrate

| Episode in the lesson | What happens | Main lesson |
| --- | --- | --- |
| Childhood and upbringing | Family members care for him after early personal loss | Resilience and responsibility |
| Honest trade | Fair conduct earns trust | Integrity in everyday dealings |
| Hilf al-Fudul | An alliance supports people facing oppression | Justice beyond personal interest |
| Support of Hazrat Khadijah (RA) | Reassurance and resources support the early mission | Faith, loyalty and practical service |
| First revelation | The mission begins with divine guidance | Knowledge and moral responsibility |
| Hijrah and Madinah | Community life develops with shared obligations | Cooperation and civic fairness |
| Conquest of Makkah | General amnesty offers reconciliation | Mercy instead of revenge |
| Farewell Sermon | Human dignity and righteous conduct are emphasised | Equality and moral integrity |

Use the source wording when answering a factual question, but explain its meaning in your own sentences. Do not confuse the first revelation with the later Hijrah, or a community charter with a military event.

## How to write a comprehension answer

Start by naming the event or principle the question asks about. Add one relevant detail from the lesson. End by explaining its significance. For example, a question about the general amnesty needs both the fact of forgiveness and its role in replacing hostility with reconciliation. A paragraph about childhood alone would not answer that question.

For a question about the writer’s purpose, distinguish fact from inference. The events are described in the passage; an explanation of why the writer selected them is an interpretation supported by those examples. Phrases such as “The writer emphasises…” help show that distinction.

## Essential vocabulary in simple language

| Word | Easy meaning | Original example |
| --- | --- | --- |
| acumen | Skill in understanding and making good decisions | A careful trader needs business acumen. |
| alliance | An agreement to work together | The groups formed an alliance to protect rights. |
| benefactor | Someone who gives help or support | A benefactor helped the school buy books. |
| ostracism | Deliberate exclusion from a group | Ostracism can isolate a person from neighbours. |
| persecution | Cruel treatment because of belief or identity | The passage describes persecution faced by early Muslims. |
| solitude | Being alone, often for reflection | She sought solitude to think quietly. |
| vengeance | Revenge for an earlier harm | Forgiveness rejects the cycle of vengeance. |
| yearning | A deep desire | The students felt a yearning for knowledge. |

Vocabulary questions test the meaning in a particular sentence. “Fabric” may mean cloth in another context, but the fabric of society refers to its structure and relationships.

## Denotation and connotation

Denotation is a word’s direct or dictionary meaning. Connotation includes feelings and associations suggested by a context. In this unit, migration refers to an actual movement between places. Darkness, when describing ignorance or injustice, is figurative rather than a statement about the absence of sunlight.

A word can have a literal meaning and positive associations at the same time. Justice directly means fairness; it can also suggest hope and security. Explain the word’s function in the sentence instead of assuming that every important moral term must be figurative.

## Grammar: function matters more than appearance

| Category | Function | Original example |
| --- | --- | --- |
| Noun | Names a person, place, thing or idea | Honesty builds trust. |
| Pronoun | Refers to a noun or noun phrase | They worked together. |
| Verb | Expresses an action or state | Leaders listen. |
| Adjective | Describes a noun or pronoun | A fair decision helped everyone. |
| Adverb | Modifies a verb, adjective or adverb | She answered calmly. |
| Preposition | Relates its complement to another part of the sentence | The book is on the desk. |
| Conjunction | Joins words, phrases or clauses | We listened and took notes. |
| Interjection | Expresses a brief reaction | Oh, I understand now. |

The textbook introduction mentions eight traditional parts of speech, although its displayed table lists seven. Interjection completes the traditional set; it is included here as a clarification, not an extra numbered textbook exercise.

The same spelling can perform different jobs. “They command the team” uses command as a verb; “The command was clear” uses it as a noun. Likewise, outside is an adverb in “We waited outside”, but a preposition in “We waited outside the hall”.

## Agreement, word forms and prepositions

Identify the subject before selecting a verb. “Each” takes a singular verb even when followed by “of the students”. With neither…nor, the school exercise uses agreement with the nearer subject: “Neither the teacher nor the students were late”. A collective noun can vary with meaning and variety of English; the unit’s committee acts as one body and takes “plans”.

Choose a word form by its grammatical role. A noun follows “with great” in “with great confidence”; an adjective describes “creative ideas”; an adverb describes acting “impulsively”. Do not choose a form merely because it looks familiar.

Learn prepositions in phrases and context. “Arrive at the airport” is standard. Some textbook pairs allow more than one sensible construction, such as working for a company or working at a company. The exercise solutions identify the preferred reading and explain valid alternatives instead of treating them as universally wrong.

## Writing and speaking practice

For the explanatory essay, focus on two or three principles from the Farewell Sermon and relate each to a concrete modern situation. Use an introduction, developed paragraphs and a conclusion within 250-300 words. For the 200-250 word biographical sketch, organise Hazrat Khadijah’s background, character and support to the early mission in a factual, respectful sequence.

During group discussion, name a leadership quality, connect it to an episode in the lesson and explain its relevance today. Different members can handle the example, explanation and conclusion. Listen to alternative interpretations and support your answer with the text.

## Revision checklist

1. Explain the importance of the Hijrah, the charter and the general amnesty separately.
2. Link each value to an example instead of listing qualities without evidence.
3. Learn contextual meanings and the difference between literal and figurative use.
4. Identify parts of speech from the complete sentence.
5. Attempt all numbered exercises before checking the separate solutions.
6. Draft writing tasks in your own words and check the required word limits.`,
 excluded:{},
 exercises:[
 ...reading.map(([topic,answer],i)=>e('Reading and Critical Thinking A',String(i+1),topic,answer,[6])),
 ...forms.map(([answer,why],i)=>e('Reading and Critical Thinking B',String(i+1),'Choose the word form for the corresponding textbook blank.',`**Answer: ${answer}.** ${why}`,[7])),
 ...[
 ['migration','Denotative: an actual move between places. The context also carries associations of difficulty and hope.'],['darkness','Connotative: it symbolises ignorance and injustice, not the literal absence of light.'],['unity','Primarily denotative: actual agreement or togetherness among groups. Its positive associations include cooperation and peace.'],['justice','Primarily denotative: fairness and respect for rights. It also suggests security and moral responsibility.'],['revelation','Denotative in this religious context: the divine message received. It also carries associations of guidance and transformation.']
 ].map(([word,answer],i)=>e('Vocabulary and Grammar A',String(i+1),`Denotation and connotation of “${word}”.`,answer,[i<2?8:9])),
 ...grammar.map(([word,answer,why],i)=>e('Vocabulary and Grammar B',String(i+1),`Identify “${word}” in its source sentence.`,`**${answer}.** ${why}`,[10])),
 ...[['plans','The committee is treated as one body.'],['were','The nearer subject, students, is plural.'],['has','Each is singular.'],['takes','Third-person singular present simple agrees with she.'],['reviewed','The past form fits the completed action before the lecture.']].map(([answer,why],i)=>e('Vocabulary and Grammar C',String(i+1),'Select the verb for the source sentence.',`**${answer}.** ${why}`,[10])),
 ...[['confidence','A noun follows “with great”.'],['encourages','Use a singular present verb for the habitual action of the teacher. A past narrative could use encouraged, but the exercise provides no such past context.'],['creative','An adjective modifies ideas.'],['impulsively','An adverb modifies acted.'],['valuable','An adjective modifies contribution.']].map(([answer,why],i)=>e('Vocabulary and Grammar D',String(i+1),'Use the appropriate derived word form.',`**${answer}.** ${why}`,[i===4?11:10])),
 ...prepositions.map(([answer,why],i)=>e('Vocabulary and Grammar E',String(i+1),'Choose a preposition in the source sentence.',`**Preferred answer: ${answer}.** ${why}`,[11])),
 e('Oral Communication A','1-4','Model discussion plan: the quality of justice.',`1. **Demonstration:** justice means defending rights even when there is no personal gain.\n2. **Text example:** participation in Hilf al-Fudul shows a practical commitment to supporting people facing oppression.\n3. **Community effect:** fair treatment encourages trust and reduces resentment between groups.\n4. **Lesson today:** leaders should apply the same rules to supporters and opponents, listen to complaints and protect vulnerable people.\n\nGive each speaker a clear role and present these points as an explanation, not as a claim that there is only one valid group response.`,[11]),
 e('Writing Skills','A','Explanatory essay on the Farewell Sermon, 250-300 words.',essay,[11,12]),
 e('Writing Skills','B','Biographical sketch of Hazrat Khadijah (RA), 200-250 words.',biography,[12])
 ],
 exerciseMcqs:[
 ['Reading C1','Fabric of society','b: structure','It refers to social relationships, not cloth.',7],
 ['Reading C2','Pact','c: agreement','An alliance rests on an agreement.',8],
 ['Reading C3','Retreat','b: take shelter','This is the closest option offered; here it more precisely means withdrawing to a quiet place for reflection.',8],
 ['Reading C4','Threat','b: danger','The surrounding sentence describes a perceived challenge.',8],
 ['Reading C5','Charter','c: document','A charter records principles or arrangements.',8],
 ['Reading C6','Ostracism','c: exclusion','It means being deliberately kept outside a group.',8],
 ['Reading C7','Decisive','c: firm and conclusive','The event has a determining influence.',8],
 ['Reading C8','Persecution','c: cruel treatment','The meaning concerns hostile treatment for belief.',8],
 ['Reading C9','Migration','a: relocation','It is movement to a different place.',8],
 ['Reading C10','Peaceful coexistence','b: shared living','Different communities live alongside one another peacefully.',8]
 ],
 practice:[
 ['Which event in the lesson illustrates organised support for people facing oppression?','Hilf al-Fudul',['The final pilgrimage alone','A trade calculation','A grammar exercise'],'The alliance defended rights and upheld justice.'],
 ['What is the strongest structure for a comprehension answer?','Point, relevant detail and explanation',['An unrelated childhood account','Only copied keywords','A list of dates without explanation'],'The answer must address the question and explain the example.'],
 ['Which idea best represents general amnesty in the lesson?','Forgiveness and reconciliation',['Private revenge','Trade expansion alone','A change in grammar rules'],'The decision illustrates mercy after gaining power.'],
 ['What does the Charter of Madinah illustrate in this unit?','Cooperation through shared civic principles',['Only a trading receipt','A description of a mountain','An unrelated personal diary'],'The text connects it with fairness and community responsibilities.'],
 ['In “the fabric of society”, fabric refers to what?','Social structure',['Cotton cloth','A style of clothing','A sewing machine'],'Context changes the relevant sense of the word.'],
 ['Which word means deliberate exclusion from a group?','Ostracism',['Acumen','Solitude','Generosity'],'Solitude is being alone; ostracism involves exclusion by others.'],
 ['What is business acumen?','Skill in understanding business and making decisions',['A refusal to decide','A kind of building','Only physical strength'],'Acumen concerns practical understanding and judgment.'],
 ['Darkness used as a symbol of ignorance has which meaning?','Connotative',['A literal report of sunset','A measurement of light','A proper noun'],'The context gives darkness a symbolic association.'],
 ['In “Her composed reply calmed us”, composed is what?','Adjective',['Noun','Preposition','Conjunction'],'It describes the noun reply.'],
 ['In “We waited outside”, outside functions as what?','Adverb',['Noun','Pronoun','Conjunction'],'It states where the waiting happened without a following complement.'],
 ['In “We waited outside the hall”, outside functions as what?','Preposition',['Interjection','Noun','Pronoun'],'It introduces the complement the hall.'],
 ['Choose the correct phrase: “Each of the learners ___ ready.”','is',['are','have','were'],'Each takes singular agreement in this construction.'],
 ['Choose the correct phrase: “She speaks with great ___.”','confidence',['confident','confidently','confide'],'A noun is required after with great.'],
 ['Choose the correct phrase: “They acted ___.”','impulsively',['impulse','impulsive','impulses'],'The action acted is modified by an adverb.'],
 ['Which phrase uses the standard airport preposition?','Arrived at the airport',['Arrived to the airport','Arrived on the airport','Arrived of the airport'],'Arrive at is used for this specific place.'],
 ['Why can both “working for” and “working at” a company be acceptable?','They emphasise employment and workplace respectively',['All prepositions have identical meanings','Neither phrase is grammatical','For is always a conjunction'],'The choice depends on the relationship being described.'],
 ['What should an explanatory essay mainly develop?','Clear ideas supported by explanation and examples',['Only a list of names','Unconnected memories','Only the title repeated'],'The writing task asks for explanation, not a list.'],
 ['What should a biographical sketch emphasise?','Accurate life details in an organised sequence',['Invented private conversations','Unverified personal judgments','Only unrelated quotations'],'The task requires factual, respectful narration.'],
 ['Which units does the supplied English ALP exclude?','4, 7, 9 and 12',['1, 2, 3 and 4','Every grammar exercise','Unit 1 only'],'The user-supplied ALP PDF page 12 lists four excluded units.'],
 ['What is a sound way to discuss the writer’s purpose?','Support an interpretation with selected examples',['Treat every inference as a direct quotation','Ignore the text','Use a different lesson entirely'],'Purpose questions require an evidence-based interpretation.']
 ],
 writingSamples:[{label:'Writing A',text:essay,min:250,max:300},{label:'Writing B',text:biography,min:200,max:250}]
};
