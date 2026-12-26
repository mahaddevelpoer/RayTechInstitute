const key='raytech:revision:v1';
const lifetime=86400000;
export type RecordItem={id:string;path:string;title:string;topic?:string;chapter:string;at:number;right?:boolean;marked?:boolean;answered?:number};
export function studyDay(now=new Date()){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Karachi',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 return ['year','month','day'].map(k=>parts.find(p=>p.type===k)?.value).join('-');
}
export function readRecords():RecordItem[]{
 const rows=JSON.parse(localStorage.getItem(key)||'[]');
 if(!Array.isArray(rows))return [];
 const now=Date.now();
 return rows.filter((r):r is RecordItem=>r&&typeof r.id==='string'&&typeof r.title==='string'&&typeof r.chapter==='string'&&
  (r.topic===undefined||typeof r.topic==='string')&&typeof r.path==='string'&&/^\/(?:classes|study)\/[a-z0-9_./-]+\/$/i.test(r.path)&&!r.path.includes('..')&&
  Number.isFinite(r.at)&&r.at<=now&&now-r.at<lifetime).slice(0,300);
}
export function updateRecord(id:string,title:string,chapter:string,change:Partial<Pick<RecordItem,'right'|'marked'|'topic'>>){
 const rows=readRecords();
 const existing=rows.find(r=>r.id===id);
 const at=Date.now();
 const next={...existing,id,title,chapter,path:location.pathname,at,...change,...(change.right!==undefined?{answered:at}:{})};
 localStorage.setItem(key,JSON.stringify([next,...rows.filter(r=>r.id!==id)].slice(0,300)));
}
export function clearRecords(ids:Set<string>){
 localStorage.setItem(key,JSON.stringify(readRecords().filter(r=>!ids.has(r.id))));
}
