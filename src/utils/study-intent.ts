import {hasStudyResources, matchesStudySearch, type StudyResource, type StudySubject} from './study-directory';

export function studyIntent(input:string) {
  let text=input.slice(0,180).normalize('NFKC').toLowerCase()
    .replace(/کمپیوٹر/g,' computer ').replace(/ریاضی/g,' mathematics ')
    .replace(/نوٹس/g,' notes ').replace(/فزکس/g,' physics ')
    .replace(/\b(?:maths?|mathematics)\b/g,'mathematics')
    .replace(/\b(?:ms|microsoft)\s+word\b/g,'word')
    .replace(/\b(?:class\s*11(?:th)?|11th(?:\s+class)?|(?:1st|first)\s+year|ics\s+part\s*(?:1|i))\b/g,'11th')
    .replace(/\b(?:class\s*12(?:th)?|12th(?:\s+class)?|(?:2nd|second)\s+year|ics\s+part\s*(?:2|ii))\b/g,'12th');
  const grade=/\b11th\b/.test(text)?'11th-class':/\b12th\b/.test(text)?'12th-class':'';
  const resource:StudyResource=/\b(?:mcqs?|quiz|quizzes)\b/.test(text)?'mcqs':
    /\b(?:papers?|pastpapers?)\b/.test(text)?'papers':
    /\b(?:notes?|pdfs?|exercises?|numericals?)\b/.test(text)?'notes':'all';
  const ch=text.match(/\b(?:ch(?:apter)?\.?)\s*(\d{1,3})\b/);
  if(ch)text=text.replace(ch[0],' ');
  const terms=text.replace(/\b(?:11th|12th|ke|ki|kay|ka|k|mcqs?|quiz|quizzes|notes?|pdfs?|exercises?|numericals?|past\s*papers?|papers?)\b/g,' ').replace(/\s+/g,' ').trim();
  return {terms,grade,resource,chapter:ch?Number(ch[1]):null,
    ics:/\bics\b/i.test(input), exercises:/\b(?:numericals?|exercises?)\b/i.test(input)};
}

export function findStudyResults<T extends StudySubject>(subjects:T[],input:string,grade:string,resource:StudyResource){
  const intent=studyIntent(input);
  return subjects.filter(s=>{
    if((grade&&grade!==s.classSlug)||(intent.grade&&intent.grade!==s.classSlug)||!hasStudyResources(s,resource))return false;
    if(intent.chapter===null)return matchesStudySearch(s,intent.terms);
    return s.chapters.some(ch=>{
      const number=Number(ch.label.match(/\bchapter\s+(\d+)/i)?.[1]??ch.number);
      if(number!==intent.chapter||(resource==='mcqs'&&!ch.mcqs)||(resource==='notes'&&!ch.notes))return false;
      return matchesStudySearch({...s,chapters:[ch]},intent.terms);
    });
  }).sort((a,b)=>Number(b.title.toLowerCase()===intent.terms)-Number(a.title.toLowerCase()===intent.terms));
}
