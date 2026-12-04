// Reviewed source authoring only. Does not write to a database or deploy a site.
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import physics1 from '../content/related-studies-2027/chapters/physics-1.mjs';
import physics2 from '../content/related-studies-2027/chapters/physics-2.mjs';
import physics3 from '../content/related-studies-2027/chapters/physics-3.mjs';
import mathematics1 from '../content/related-studies-2027/chapters/mathematics-1.mjs';
import mathematics2 from '../content/related-studies-2027/chapters/mathematics-2.mjs';
import mathematics3 from '../content/related-studies-2027/chapters/mathematics-3.mjs';
import english1 from '../content/related-studies-2027/chapters/english-1.mjs';
import english2 from '../content/related-studies-2027/chapters/english-2.mjs';
import english3 from '../content/related-studies-2027/chapters/english-3.mjs';
import statistics1 from '../content/related-studies-2027/chapters/statistics-1.mjs';
import physicsPaper from '../content/related-studies-2027/papers/multan-physics-2026-g1.mjs';
import mathsPaper from '../content/related-studies-2027/papers/multan-mathematics-2026-g1.mjs';
const root='content/related-studies-2027';
const authored=[physics1,physics2,physics3,mathematics1,mathematics2,mathematics3,english1,english2,english3,statistics1];
const practiceTopics=new Map();
for(const chapter of authored){
 const topics=new Map();
 for(const group of chapter.practiceTopics||[]){
  if(!group.title?.trim()||!group.questions.length)throw Error('Empty practice topic');
  for(const question of group.questions){
   if(!Number.isInteger(question)||question<1||question>chapter.practice.length||topics.has(question))throw Error('Invalid or repeated topic question: '+chapter.subject+' '+question);
   topics.set(question,group.title.trim());
  }
 }
 if(chapter.practiceTopics&&topics.size!==chapter.practice.length)throw Error('Incomplete practice-topic coverage: '+chapter.subject);
 practiceTopics.set(chapter,topics);
}
const hash=value=>createHash('sha256').update(value).digest('hex');
const manifests=JSON.parse(await fs.readFile('docs/reviews/dit-related-studies-20261129/source-review.json','utf8'));
const pdfManifest=JSON.parse(await fs.readFile(root+'/pdf-manifest.json','utf8').catch(()=>'{}'));
const sourceSha256=hash(JSON.stringify(manifests));
const output={classes:[],subjects:[],chapters:[],notes:[],mcqs:[],papers:[],documents:[],noteSeo:{},paperSeo:{},sourceSha256,coverage:[],paperCoverage:[]};
const placements=[{course:'bise2027',classSlug:'11th-class',label:'11th Class',subject:s=>s},{course:'dit',classSlug:'dit-semester-2',label:'DIT Mathematics-I',subject:s=>'dit-'+s}];
const subjectRegistry={
 physics:{title:'Physics',id:'subj-11-phy',icon:'Atom',seo:'Physics',alpPage:33},
 mathematics:{title:'Mathematics',id:'subj-11-math',icon:'Calculator',seo:'Maths',alpPage:24},
 english:{title:'English',id:'subj-11-eng',icon:'BookOpen',seo:'English',newSyllabus:true,alpPage:12},
 statistics:{title:'Statistics',id:'subj-11-stat',icon:'Calculator',seo:'Statistics'},
 economics:{title:'Economics',id:'subj-11-econ',icon:'BookOpen',seo:'Economics'},
 civics:{title:'Civics',id:'subj-11-civics',icon:'BookOpen',seo:'Civics'},
 urdu:{title:'Urdu',id:'subj-11-urdu',icon:'BookOpen',seo:'Urdu',newSyllabus:true},
 islamiat:{title:'Islamiat',id:'subj-11-islamiat',icon:'BookOpen',seo:'Islamiat',newSyllabus:true,month:'10'},
};
const bookUrl=subject=>{const config=subjectRegistry[subject];if(!config)throw Error('Unknown subject: '+subject);return `https://cdn.ilmkidunya.com/files/customfiles/2026/${config.month||'09'}/${encodeURIComponent(`11th Class ${config.title}${config.newSyllabus?' New Syllabus':''} Punjab Board Full Book PDF.pdf`)}`;};
for(const chapter of authored)for(const placement of placements){
 if(!chapter.reviewedFor.includes(placement.course))continue;
 const {classSlug,course}=placement,subjectSlug=placement.subject(chapter.subject);
 if(course==='dit'&&!output.classes.length)output.classes.push({id:'class-dit-semester-2',slug:'dit-semester-2',title:'DIT: Second Semester',numericGrade:11,programTitle:'D.I.T (2-Year)',semesterNumber:2,description:'PBTE DIT second-semester related studies. Available reviewed resources currently cover Mathematics-I Chapters 1 and 2, with separate notes, prescribed exercise solutions and practice MCQs. Other subject chapters are being prepared.',isActive:true});
 const prefix=`related-${course}-${chapter.subject}-ch${chapter.number}`,base=`/classes/${classSlug}/${subjectSlug}`;
 const config=subjectRegistry[chapter.subject];if(!config)throw Error('Unknown subject: '+chapter.subject);
 const subjectTitle=config.title;
 const syllabusLabel=chapter.syllabusLabel||'Punjab BISE ALP 2027';
 const syllabusSource=chapter.syllabusSource||(config.alpPage?'User-supplied PECTAA ALP notification dated 6 November 2026, Annual Examination 2027; PDF page '+config.alpPage+'.':null);
 if(course==='bise2027'&&!syllabusSource)throw Error('Explicit syllabus source or coverage qualification required: '+chapter.subject);
 if(!output.subjects.some(s=>s.classSlug===classSlug&&s.slug===subjectSlug))output.subjects.push({id:course==='bise2027'?config.id:`subject-related-${course}-${chapter.subject}`,classSlug,slug:subjectSlug,title:course==='dit'?subjectTitle+'-I':subjectTitle,iconName:config.icon,description:course==='dit'?'PBTE DIT Mathematics-I: reviewed chapter resources with a separate prescribed-exercise selection.':'Punjab Grade 11 chapter notes, separately numbered textbook exercises and independent practice. Coverage is shown per chapter.'});
 output.chapters.push({id:`chapter-${prefix}`,classSlug,subjectSlug,chapterNumber:chapter.number,title:chapter.title,isActive:true,...(course==='dit'?{bookTitle:subjectTitle+'-I'}:{})});
 const rows=chapter.exercises.filter(row=>!row.courses||row.courses.includes(course));
 const independent=chapter.practice.filter(row=>course!=='dit'||!row[4]);
 const guideId=prefix+'-notes',exerciseId=prefix+'-exercises',guideHref=base+'/notes/'+guideId+'/',exerciseHref=base+'/notes/'+exerciseId+'/';
 const scope=course==='dit'?(chapter.ditScope||'PBTE DIT Mathematics-I customized syllabus: Chapter 1 uses Exercises 1.1, 1.2 and 1.3. This is a different selection from the BISE ALP.'):chapter.scope;
 const sources=`## Sources and syllabus\n\n[Supplied ${subjectTitle} textbook](${bookUrl(chapter.subject)}), printed pages ${chapter.bookPages.join('-')}. ${course==='dit'?'[Official PBTE DIT second-semester syllabus](https://pbte.edu.pk/Academics/textbooks/2026/DIT/Syllabus%20of%20DIT%2002%20year/2.%20Course%20Contents%20DIT%202nd%20Semester%20First%20Year.pdf), PDF pages 18-23.':syllabusSource} Original RayTech study answers; these are not official board marking schemes.`;
 const navigation=`## Choose your study section\n\n[Chapter notes](${guideHref}) | [Solved textbook exercises](${exerciseHref}) | [Independent MCQ practice](${base}/mcqs/?chapter=${chapter.number}) | [Past papers](${base}/past-papers/)`;
 const sourceText=[sources,...(chapter.references||[])].join('\n\n');
 let guide=[navigation,'## Syllabus selection',scope,course==='dit'?chapter.ditNotes:chapter.notes,sourceText].join('\n\n');
 let exercise=['## How to use these exercise solutions','Attempt each textbook question before reading its solution. Exercise and question numbers are preserved, while prompts are concise study adaptations. Short answers, constructed responses, long answers and numericals are separate from the independent MCQ bank. The original textbook remains the reference for exact wording.',navigation,'## Syllabus selection',scope];
 const excluded=course==='bise2027'?chapter.excluded:null;
 if(excluded&&Object.values(excluded).some(values=>values.length))exercise.push('## Excluded material',...Object.entries(excluded).filter(([,v])=>v.length).map(([key,values])=>`- **${key}:** ${values.join('; ')}.`));
 for(const group of [...new Set(rows.map(r=>r.group))]){
  const labels={short:'Short-answer exercises',crq:'Constructed-response exercises',long:'Comprehensive exercises',numerical:'Numerical exercises'};
  exercise.push('## '+(labels[group]||group));
  for(const row of rows.filter(r=>r.group===group)){
   exercise.push(`### ${labels[group]||group} question ${row.number}`,row.prompt,row.answer,`**Source:** textbook printed page${row.pages.length>1?'s':''} ${row.pages.join(', ')}.`);
   if(chapter.subject==='mathematics'&&row.group==='Exercise 1.2'&&row.number==='8')exercise.push('![Argand diagram showing both square roots as opposite labelled points](/images/related-studies-2027/complex-square-roots-exercise-1-2.svg)');
   if(chapter.subject==='mathematics'&&row.group==='Exercise 1.5'&&row.number==='1')exercise.push('![Eight labelled coordinate plots for retained Exercise 1.5 question 1](/images/related-studies-2027/complex-polar-exercise-1-5.svg)');
   for(const file of chapter.diagrams?.[row.group+':'+row.number]||[]){const href='/images/related-studies-2027/'+file;exercise.push(`![Original coordinate plots for ${row.group} question ${row.number}](${href})`,`[Open these plots at full size](${href})`);}
  }
 }
 if(course==='bise2027'&&chapter.exerciseMcqs.length){exercise.push('## Textbook exercise MCQs','These are separate from the independent practice bank. Source ambiguities are explained rather than silently assigned an unsupported key.');for(const [number,question,answer,explanation,page] of chapter.exerciseMcqs)exercise.push(`### Textbook MCQ ${number}`,question,`**Answer / source note:** ${answer}. ${explanation}`,`**Source:** textbook printed page ${page}.`);}
 exercise.push(sourceText);
 const exerciseContent=exercise.join('\n\n')+'\n';
 for(const [kind,id,title,content,description] of [
  ['notes',guideId,`${placement.label} ${subjectTitle==='Mathematics'&&course==='dit'?'':subjectTitle+' '}Ch ${chapter.number}: ${chapter.title} Notes`.replace(/\s+/g,' ').trim(),guide,chapter.summary],
  ['exercises',exerciseId,`${placement.label} ${subjectTitle==='Mathematics'&&course==='dit'?'':subjectTitle+' '}Ch ${chapter.number}: Solved Textbook Exercises`.replace(/\s+/g,' ').trim(),exerciseContent,`Work through ${chapter.title} using separately numbered textbook exercise solutions. Follow the ${course==='dit'?'PBTE DIT':syllabusLabel} selection, read each method and check numerical results. Exercise answers and source issues are kept separate from independent multiple-choice practice.`]
 ]){
  const key=id,pdf='/documents/related-studies-2027/'+key+'.pdf';
  output.notes.push({id,classSlug,subjectSlug,chapterNumber:chapter.number,chapterTitle:chapter.title,title,description,resourceKind:kind,pdfUrl:pdf,downloadCount:0,lastUpdated:chapter.reviewedOn||'2026-11-29',content,...(pdfManifest[key]?{fileSize:(pdfManifest[key].bytes/1024).toFixed(0)+' KB'}:{})});
  output.documents.push({key,title,content:description+'\n\n'+content,contentSha256:hash(description+'\n\n'+content),reviewedOn:chapter.reviewedOn||'2026-11-29',kind,course,subject:chapter.subject,sourceSha256});
  output.noteSeo[id]=`${course==='dit'?'DIT Maths-I':'11th '+config.seo} Ch ${chapter.number} ${kind==='exercises'?'Solved Exercises':'Notes and Examples'}`;
 }
 for(const [index,[question,correct,wrong,explanation]] of independent.entries()){
  if(new Set([correct,...wrong]).size!==4)throw Error('Duplicate MCQ options: '+question);
  const correctIndex=createHash('sha256').update(prefix+':'+index).digest()[0]%4,options=[...wrong];options.splice(correctIndex,0,correct);
  const sourceQuestion=chapter.practice.indexOf(independent[index])+1;
  const topic=practiceTopics.get(chapter).get(sourceQuestion)||`${chapter.title}: independent practice`;
  output.mcqs.push({id:`${prefix}-practice-${index+1}`,classSlug,subjectSlug,chapterNumber:chapter.number,topic,createdAt:(chapter.reviewedOn||'2026-11-29')+'T00:00:00.000Z',question,options,correctIndex,explanation:explanation+` Source scope: ${course==='dit'?'PBTE DIT Mathematics-I':syllabusLabel}; supplied textbook chapter ${chapter.number}.`});
 }
 output.coverage.push({subject:chapter.subject,course,chapter:chapter.number,title:chapter.title,exerciseQuestionGroups:rows.length,textbookMcqs:course==='bise2027'?chapter.exerciseMcqs.length:0,independentMcqs:independent.length,guideId,exerciseId});
}
for(const paper of [physicsPaper,mathsPaper]){
 const subjectTitle=paper.subject==='physics'?'Physics':'Mathematics';
 const pdfUrl='/documents/related-studies-2027/'+paper.id+'.pdf';
 const table='## Paper identity and timing\n\n'+['| Field | Verified source detail |','| --- | --- |',`| Board and session | ${paper.board}, First Annual ${paper.year} |`,`| Course and group | Grade 11, new course, Group ${paper.group} |`,`| Objective code | ${paper.code}; answer letters are code-specific |`,`| Objective section | ${paper.marks.objective} marks; ${paper.time.objective} |`,`| Subjective section | ${paper.marks.subjective} marks; ${paper.time.subjective} |`,`| Source PDF pages | Subjective: ${paper.sourcePages.subjective}; objective: ${paper.sourcePages.objective} |`].join('\n');
 const body=['## Quick summary',paper.summary,table,'## Read the original paper first',`[Official board paper collection](${paper.source}) | [Original ${subjectTitle} paper and board key scan](${paper.original})`,'Question labels below are short topic references, with original RayTech explanations. Use the source scan for exact prompts, diagrams and answer-option wording. Handwritten ticks on a scan are not an authoritative key. These worked answers are a study companion, not an official board marking scheme.','## Syllabus and answer-key scope',paper.scope,'## Question 1: objective answer explanations'];
 for(const [number,topic,letter,explanation] of paper.objective)body.push(`### 1(${number}): ${topic}`,`**Answer: ${letter}.** ${explanation}`);
 for(const section of paper.sections){body.push('## '+section.title,section.instruction);for(const answer of section.answers){body.push(`### ${answer.number}: ${answer.topic}`,answer.answer);if(paper.diagrams?.[answer.number])body.push(`![Comparison of discrete alpha energies and a continuous beta spectrum](${paper.diagrams[answer.number]})`);}}
 body.push('## Textbook basis and further practice',paper.bookReferences,`[Chapter notes and separate solved exercises](/classes/11th-class/${paper.subject}/notes/) | [Independent practice MCQs](/classes/11th-class/${paper.subject}/mcqs/)`,'## Sources',`[BISE Multan official 2026 paper collection](${paper.source})`, `[Original board scan: ${subjectTitle}, new course, Group ${paper.group}](${paper.original})`,'Solutions prepared 29 November 2026. Source question numbering and paper identity were checked against the scan. No claim of coverage for other Punjab boards is made by this page.');
 const content=body.slice(2).join('\n\n')+'\n';
 output.papers.push({id:paper.id,classSlug:'11th-class',subjectSlug:paper.subject,board:paper.board,year:paper.year,session:'Annual',resourceKind:'study-guide',title:paper.title,pdfUrl,description:paper.summary,content});
 const pdfContent='## Quick summary\n\n'+paper.summary+'\n\n'+content;
 output.documents.push({key:paper.id,title:paper.title,content:pdfContent,contentSha256:hash(pdfContent),kind:'past-paper',course:'bise2026',subject:paper.subject,sourceSha256});
 output.paperSeo[paper.id]={title:`Multan 2026 ${subjectTitle==='Mathematics'?'Maths':subjectTitle} G1 Solved Paper`,description:paper.subject==='physics'?'Study Multan Board 11th Physics 2026 Group I with worked numericals, explained MCQs and short answers. Includes the original paper source.':'Revise Multan Board 11th Maths 2026 Group I with worked MCQs, algebra, calculus and vector answers. Source scan issues are explained.'};
 output.paperCoverage.push({id:paper.id,board:paper.board,year:paper.year,group:paper.group,objectiveCode:paper.code,objectiveAnswers:paper.objective.length,writtenAnswers:paper.sections.reduce((n,s)=>n+s.answers.length,0),source:paper.original,reviewIssues:paper.reviewIssues||[]});
}
await fs.writeFile(root+'/generated.json',JSON.stringify(output,null,2)+'\n');
console.log(JSON.stringify({chapters:output.chapters.length,notes:output.notes.length,mcqs:output.mcqs.length,papers:output.papers.length,documents:output.documents.length,coverage:output.coverage,paperCoverage:output.paperCoverage,productionWrites:0}));
