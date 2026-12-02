import type {SubjectItem,ChapterItem} from '@/types/educational';
import {chapterPlacement} from './chapter-books';
import type {StudySubject} from './study-directory';
export interface StudentSubject {id:string;title:string;description:string;classSlug:string;subjectSlug:string;bookId?:string;href:string;notesHref:string;mcqsHref:string;papersHref?:string}
export function studentSubjects(subjects:SubjectItem[]):StudentSubject[]{
 const rows=subjects.flatMap<StudentSubject>(subject=>{
  const base=`/classes/${subject.classSlug}/${subject.slug}`;
  const common={classSlug:subject.classSlug,subjectSlug:subject.slug};
  if(subject.classSlug==='dit-intermediate'&&subject.slug==='dit-computer-science')return [
   {bookId:'computer-networking',title:'Computer Networks',description:'Network concepts, devices, communication and practical topics.'},
   {bookId:'ms-office',title:'MS Office',description:'Office applications, Word, Excel, PowerPoint and Access.'},
  ].map(book=>({...common,...book,id:subject.id+'-'+book.bookId,href:`${base}/books/${book.bookId}/`,notesHref:`${base}/notes/books/${book.bookId}/`,mcqsHref:`${base}/mcqs/books/${book.bookId}/`}));
  return [{...common,id:subject.id,title:subject.classSlug==='dit-intermediate'?(({'dit-ict':'ICT','dit-python':'Python','dit-operating-systems':'Operating System'} as Record<string,string>)[subject.slug]||subject.title):subject.title,description:subject.description,href:base+'/',notesHref:base+'/notes/',mcqsHref:base+'/mcqs/',papersHref:base+'/past-papers/'}];
 });
 const order=['computer-networking','ms-office','dit-ict','dit-python','dit-operating-systems'];
 return rows.sort((a,b)=>a.classSlug===b.classSlug&&a.classSlug==='dit-intermediate'?order.indexOf(a.bookId||a.subjectSlug)-order.indexOf(b.bookId||b.subjectSlug):0);
}
export function studentSubjectChapters(choice:StudentSubject,chapters:ChapterItem[]){return chapters.filter(c=>c.classSlug===choice.classSlug&&c.subjectSlug===choice.subjectSlug&&c.isActive!==false&&(!choice.bookId||chapterPlacement(c)?.bookId===choice.bookId)).map(c=>c.chapterNumber);}
/** Display books separately without changing saved resource or subject identities. */
export function studentStudySubjects(directory:StudySubject[]):Array<StudySubject&StudentSubject>{
 const rows=directory.flatMap(row=>studentSubjects([{id:row.id,classSlug:row.classSlug,slug:row.slug,title:row.title,description:row.description,iconName:'book'}]).map(choice=>{
  const label=choice.bookId==='computer-networking'?'Computer Networking':choice.bookId==='ms-office'?'MS Office':'';
  const chapters=label?row.chapters.filter(ch=>ch.label.startsWith(label+' /')):row.chapters;
  return {...row,...choice,slug:row.slug,chapters,notes:choice.bookId?chapters.reduce((n,ch)=>n+ch.notes,0):row.notes,mcqs:choice.bookId?chapters.reduce((n,ch)=>n+ch.mcqs,0):row.mcqs,papers:choice.bookId?0:row.papers};
 }));
 const order=['computer-networking','ms-office','dit-ict','dit-python','dit-operating-systems'];
 return rows.sort((a,b)=>a.classSlug===b.classSlug&&a.classSlug==='dit-intermediate'?order.indexOf(a.bookId||a.subjectSlug)-order.indexOf(b.bookId||b.subjectSlug):0);
}
