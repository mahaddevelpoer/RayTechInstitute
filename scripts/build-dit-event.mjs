import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const read=p=>fs.readFileSync(p,'utf8');
const root='content/dit/';
const chapters=JSON.parse(read(root+'book-answers/generated.json'));
const images=JSON.parse(read(root+'photo-sources-20261130/manifest.json')).images;
if(process.env.DIT_IMAGES)for(const x of images.filter(x=>x.selected))assert.equal(createHash('sha256').update(fs.readFileSync(process.env.DIT_IMAGES+'/'+x.file)).digest('hex'),x.sha256);
const line=read('src/data/academicResourceSnapshot.ts').split('\n').find(l=>l.startsWith('export const INITIAL_MCQS'));
const existing=JSON.parse(JSON.parse(line.split('JSON.parse(')[1].split(');')[0])).filter(x=>x.classSlug==='dit-intermediate'&&!/^dit-(concept|print|guide)-/.test(x.id));
const groups={},fresh=[],exercise=[],pending=[];
let group;
for(const row of read(root+'december-concepts.txt').trim().split(/\r?\n/)){
 if(!row.includes('|')){group=groups[row]=[];continue;}
 group.push(row.split('|'));
}
const maps=[
 '1-3 5-16 41-42;4 17-25 44-46;26-28 43 50;29-30 47;31-38 48-49;39-40',
 '1-2 4-6;7-19;3 20-27;28-35;36-49;50',
 '1-2 30;4-8;9-10;11-15;3;16-18;19-25;26-29',
 '1-3 7-8 11-20;5 10 21-30;4 31-34;35-36;6 9 37-40',
 '1-6;7-20;21-43;44-48;49-50',
 '1-5;6-10;11-22 25-28 31 33-37 40;23-24 29 32 38;30 39',
 '1-28;29-46 48-49;47;50-55;56-60',
 '1-11 13-15 25 27-31 35 38;16-19 32 37;12 20-21 26 33-34;22-24 36 39-40',
 '1-14;15-19 22-27;20-21 28-31;32-45'
];
const pages=['8-10 11-12 12-13 13-14 14-16 16-17','28-29 29-31 32-33 33-35 36-41 41-43','54 54-55 55-56 56-57 57 57-58 58-60 60-61','69-71 71-72 72-73 73 73-74','83 84-86 86-98 99-101 101-102','114 114-115 115-118 119 119','128-135 135-141 142-143 143-145 145-148 148-149 149 149-151 151-152','8-19 19-24 24-27 27-29','40-47 48-56 57-60 61-68'];
for(const [i,c] of chapters.entries()){
 const subjectSlug='dit-'+c.book,chapterNumber=c.chapter;
 const topics=[...new Set(existing.filter(x=>x.subjectSlug===subjectSlug&&x.chapterNumber===chapterNumber).map(x=>x.topic))].sort();
 const base={classSlug:'dit-intermediate',subjectSlug,chapterNumber};
 for(const [j,topic] of topics.entries()){
  const id=(c.book==='python'?'P':'')+c.chapter+'.'+(c.book==='python'?[[1,3,4,5],[1,2,4,5]][c.chapter-1][j]:j+1);
  const concepts=groups[id];assert.equal(concepts?.length,5,id);
  for(let k=0;k<10;k++){
   const [answer,definition,scenario]=concepts[k%5];assert(scenario);
   const options=concepts.filter((_,n)=>n!==k%5&&n!==(k+(k<5?1:3))%5).map(x=>x[0]);
   const correctIndex=(j+3*k+i+Math.floor(k/3))%4;options.splice(correctIndex,0,answer);
   const question=k<5?'Which term matches this description? '+definition+'.':scenario+'. Which option best fits this situation?';
   fresh.push({...base,topic,id:'dit-concept-'+c.key+'-'+(j+1)+'-'+(k+1),question,options,correctIndex,explanation:answer+' · '+definition+'. '+scenario+'. Study reference: '+c.title+', pp. '+pages[i].split(' ')[j]+'.'});
  }
 }
 for(const x of c.mcqs){
  const j=maps[i].split(';').findIndex(list=>list.split(' ').some(s=>{let [l,h=l]=s.split('-').map(Number);return x.number>=l&&x.number<=h;}));assert(topics[j],c.key+' '+x.number);
  const item={...base,topic:topics[j],id:'dit-print-'+c.key+'-'+x.number,question:x.question,options:x.options,correctIndex:'abcd'.indexOf(x.printedKey),explanation:'Printed exercise · '+c.title+', p. '+x.references[0].printedPage+', Q'+x.number+'.'};
  (x.reviewRequired?pending:exercise).push(item);
 }
}
assert.equal(fresh.length,520);assert.equal(exercise.length,372);
const guides=[];
const guideTopics=[...new Set(existing.filter(x=>x.id.startsWith('dit-complete-')&&!(x.subjectSlug==='dit-python'&&x.chapterNumber<=2)).map(x=>x.topic))];
const sets={};let section;
for(const line of read(root+'guide-practice.txt').trim().split(/\r?\n/)){
 if(!line.includes('|')){section=sets[line]=[];continue;}
 section.push(line.split('|'));
}
for(const [i,items] of Object.entries(sets)){
 const topic=guideTopics[i],source=existing.find(x=>x.topic===topic);assert(source&&items.length>=4);
 const {classSlug,subjectSlug,chapterNumber}=source;
 for(const [n,[answer,question]] of items.entries()){
  const options=[1,2,3].map(j=>items[(n+j)%items.length][0]);
  const correctIndex=(Number(i)+n*3)%4;options.splice(correctIndex,0,answer);
  guides.push({classSlug,subjectSlug,chapterNumber,topic,id:'dit-guide-'+i+'-'+n,question,options,correctIndex,explanation:'Guide practice · '+topic+'. '+answer+' is the match for this case.'});
 }
}
const practice=[...fresh,...exercise,...guides];
const all=[...existing,...practice];
const keys=new Set(all.map(x=>x.subjectSlug+':'+x.chapterNumber+':'+x.topic));
const low=[...keys].filter(key=>all.filter(x=>x.subjectSlug+':'+x.chapterNumber+':'+x.topic===key).length<10);
assert.deepEqual(low,[]);
const bank=[],seen=new Set();
for(const t of [...exercise,...fresh,...guides,...existing]){
 let n=t.chapterNumber,b=t.subjectSlug.slice(4);
 if(b==='computer-science'){const o=[2,3,5,11,12],net=[1,4,6,7,8,9,10,13];b=o.includes(n)?'office':'networks';n=(b==='office'?o:net).indexOf(n)+1}
 if(b==='operating-systems')b='os';
 const scope=b+'-'+n;
 const en=s=>s.split('\n')[0].trim();
 let prompt=en(t.question),options=t.options.map(en);
 if(prompt.length<10)prompt='Choose the correct completion. '+prompt;
 if(!options.every(Boolean)||new Set(options.map(s=>s.toLowerCase())).size!==4||seen.has(prompt.toLowerCase())||!options[t.correctIndex])continue;
 seen.add(prompt.toLowerCase());
 const difficulty=t.id.startsWith('dit-print')?'easy':t.id.startsWith('dit-concept')&&!prompt.startsWith('Which term')?'hard':'medium';
 bank.push({id:t.id,prompt,options,correctIndex:t.correctIndex,scope,seconds:45,topic:en(t.topic||'Chapter '+n).split(' / ')[0],difficulty,explanation:en(t.explanation||'')});
}
assert.equal(new Set(bank.map(x=>x.scope)).size,35);
assert.equal(new Set(fresh.map(x=>x.question)).size,520);
const output=JSON.stringify(practice);
if(process.argv.includes('--write'))fs.writeFileSync(root+'december-practice.json',output+'\n');
else assert.equal(read(root+'december-practice.json').trim(),output);
if(process.env.DIT_SEED){
 const json=JSON.stringify(bank);assert(!json.includes('$bank$'));
 fs.writeFileSync(process.env.DIT_SEED,"insert into competition_private.dit_pool(id,bank) values ('winter26',$bank$"+json+"$bank$::jsonb) on conflict do nothing; select competition_private.ensure_dit_round();");
}
console.log({topicsOverall:keys.size,lowest:Math.min(...[...keys].map(key=>all.filter(x=>x.subjectSlug+':'+x.chapterNumber+':'+x.topic===key).length)),guides:guides.length,practiceTotal:all.length,newConcepts:fresh.length,topics:Object.keys(groups).length,printed:exercise.length,held:pending.length,ranked:bank.length,rankedPrinted:bank.filter(x=>x.id.startsWith('dit-print')).length});
export {bank};
