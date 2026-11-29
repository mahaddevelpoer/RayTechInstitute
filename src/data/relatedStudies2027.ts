import data from '../../content/related-studies-2027/generated.json';
import type {ClassItem,ChapterItem,MCQItem,NoteItem,PastPaperItem,SubjectItem} from '@/types/educational';
export const RELATED_STUDIES_CLASSES=data.classes as ClassItem[];
export const RELATED_STUDIES_SUBJECTS=data.subjects as SubjectItem[];
export const RELATED_STUDIES_CHAPTERS=data.chapters as ChapterItem[];
export const RELATED_STUDIES_NOTES=data.notes as NoteItem[];
export const RELATED_STUDIES_MCQS=data.mcqs as MCQItem[];
export const RELATED_STUDIES_PAPERS=data.papers as PastPaperItem[];
export function relatedStudiesNoteSeo(id:string):string|undefined{return (data.noteSeo as Record<string,string>)[id];}
export function relatedStudiesPaperSeo(id:string):{title:string;description:string}|undefined{return (data.paperSeo as Record<string,{title:string;description:string}>)[id];}
export function mergeRelatedResources<T extends {id:string}>(existing:T[],reviewed:T[]):T[]{
 const replacements=new Map(reviewed.map(row=>[row.id,row]));
 const mapped=existing.map(row=>{
  const next=replacements.get(row.id);if(!next)return row;
  for(const key of ['classSlug','subjectSlug','chapterNumber','slug']){
   if(key in row&&key in next&&(row as Record<string,unknown>)[key]!==(next as Record<string,unknown>)[key])throw new Error('Related study resource identity changed: '+row.id);
  }
  const result={...row,...next};
  if('downloadCount' in row)Object.assign(result,{downloadCount:row.downloadCount});
  if('createdAt' in row)Object.assign(result,{createdAt:row.createdAt});
  return result;
 });
 const ids=new Set(existing.map(row=>row.id));return [...mapped,...reviewed.filter(row=>!ids.has(row.id))];
}
