import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {TopicMCQPractice} from '@/components/educational/TopicMCQPractice';
import {INITIAL_CLASSES,INITIAL_SUBJECTS} from '@/data/staticCatalog';
import {INITIAL_MCQS,INITIAL_CHAPTERS,INITIAL_NOTES} from '@/data/academicResourceSnapshot';
import {buildMcqTopics} from '@/utils/mcq-topics';
import {serializeJsonLd,buildSeoTitle} from '@/utils/seo';
import {withSocialMetadata} from '@/utils/social-metadata';
import {DEFAULT_SOCIAL_IMAGE} from '@/data/social';
import {siteUrl} from '@/lib/site';
import {staticExportParams} from '@/utils/staticExport';

import pdfBanks from '../../../../../../../../content/mcq-only/pdf-manifest.json';

const topics=buildMcqTopics(INITIAL_MCQS,INITIAL_CHAPTERS);
type Params={classSlug:string;subjectSlug:string;chapterSlug:string;topicSlug:string};
function find(params:Params){return topics.find(t=>t.classSlug===params.classSlug&&t.subjectSlug===params.subjectSlug&&t.chapterSlug===params.chapterSlug&&t.slug===params.topicSlug);}
export const dynamicParams=false;
export function generateStaticParams(){return staticExportParams(topics.map(t=>({classSlug:t.classSlug,subjectSlug:t.subjectSlug,chapterSlug:t.chapterSlug,topicSlug:t.slug})),['classSlug','subjectSlug','chapterSlug','topicSlug']);}
export async function generateMetadata({params}:{params:Promise<Params>}):Promise<Metadata>{
 const t=find(await params);if(!t)return withSocialMetadata({robots:{index:false,follow:true}});
 const level=t.classSlug.startsWith('dit')?'DIT':t.classSlug.split('-')[0];
 const aliases:Record<string,string>={'computer-science':'Computer','dit-computer-science':(t.chapterLabel.startsWith('MS Office')?'Office':'Networks'),'dit-ict':'ICT','dit-python':'Python','dit-operating-systems':'OS','dit-ms-office':'MS Office','mathematics':'Maths'};
 const subject=aliases[t.subjectSlug]||INITIAL_SUBJECTS.find(s=>s.classSlug===t.classSlug&&s.slug===t.subjectSlug)?.title||t.subjectSlug;
 const prefix=`${level} ${subject} ${t.displayChapterNumber}: `;const budget=Math.max(1,40-prefix.length-5);
 const label=t.title==='Office Automation Software'?'OA Software':t.title;
 const short=label.length>budget?label.slice(0,budget).replace(/\s+\S*$/,''):label;
 let title=buildSeoTitle(`${prefix}${short} MCQs`);
 if(title.length<50)title=buildSeoTitle(`${prefix}${short} MCQs & Answers`);
 if(title.length<50)title=buildSeoTitle(`${prefix}${short} Practice MCQs & Answers`);
 const fullContext=prefix+t.title;const context=fullContext.length>55?fullContext.slice(0,55).replace(/\s+\S*$/,''):fullContext;
 let description=`${context}. Practise ${t.questions.length} MCQs, check answers and explanations, or take a test of up to ten questions.`;
 if(description.length<120)description+=' Free topic practice.';
 const canonical=siteUrl(t.href);
 return withSocialMetadata({title,description,alternates:{canonical},robots:{index:true,follow:true},openGraph:{title,description,url:canonical,type:'website',images:[DEFAULT_SOCIAL_IMAGE]}});
}
export default async function TopicMCQPage({params}:{params:Promise<Params>}){
 const p=await params;const t=find(p);if(!t)notFound();
 const grade=INITIAL_CLASSES.find(c=>c.slug===p.classSlug);const subject=INITIAL_SUBJECTS.find(s=>s.classSlug===p.classSlug&&s.slug===p.subjectSlug);if(!grade||!subject)notFound();
 const book=p.classSlug==='dit-intermediate'&&p.subjectSlug==='dit-computer-science'?(t.bookTitle==='MS Office'?'ms-office':t.bookTitle==='Computer Networking'?'computer-networking':''):'';
 const subjectName=book?(book==='ms-office'?'MS Office':'Computer Networks'):subject.title;
 const index=`/classes/${p.classSlug}/${p.subjectSlug}/mcqs/${book?`books/${book}/`:''}`;
 const bank=pdfBanks.find(b=>b.classSlug===p.classSlug&&b.subjectSlug===p.subjectSlug&&(book?('bookId' in b&&b.bookId===book):!('bookId' in b)));
 const guide=INITIAL_NOTES.find(n=>n.classSlug===p.classSlug&&n.subjectSlug===p.subjectSlug&&n.chapterNumber===t.chapterNumber&&n.resourceKind!=='exercises');
 const notesHref=guide?`/classes/${p.classSlug}/${p.subjectSlug}/notes/${guide.id.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}/`:undefined;
 const chapterPdf=bank?.chapterPdfs.find(m=>m.storedChapterNumber===t.chapterNumber);
 const siblings=topics.filter(row=>row.classSlug===p.classSlug&&row.subjectSlug===p.subjectSlug&&row.chapterNumber===t.chapterNumber);
 const position=siblings.findIndex(row=>row.slug===t.slug);
 const data={'@context':'https://schema.org','@type':'Quiz',name:t.title+' MCQs',url:siteUrl(t.href),educationalLevel:grade.title,isAccessibleForFree:true,inLanguage:t.questions.some(q=>/[\u0600-\u06ff]/.test(q.question))?['en','ur']:['en'],hasPart:t.questions.map(q=>({'@type':'Question',name:q.question,text:q.question,acceptedAnswer:{'@type':'Answer',text:q.options[q.correctIndex]},suggestedAnswer:q.options.map(text=>({'@type':'Answer',text}))}))};
 return <div className="academic-page"><Header/><main id="main-content" tabIndex={-1} className="page-main topic-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(data)}}/><nav className="breadcrumb" aria-label="Breadcrumb"><Link prefetch={false} href={`/classes/${p.classSlug}/`}>{grade.title}</Link><span>/</span><Link prefetch={false} href={index}>{subjectName} MCQs</Link><span>/</span><span>{t.chapterLabel}</span></nav><div className="topic-page-intro"><h1>{t.title}</h1></div><TopicMCQPractice key={t.href} questions={t.questions} chapter={subjectName+' · '+t.chapterLabel} notesHref={notesHref} nextHref={siblings[position+1]?.href}/>{chapterPdf&&<a className="chapter-mcq-download" href={chapterPdf.url} download>Download chapter MCQs PDF</a>}<nav className="topic-sibling-nav" aria-label="Other MCQ topics">{position>0&&<Link prefetch={false} href={siblings[position-1].href}>Previous topic: {siblings[position-1].title}</Link>}<Link prefetch={false} href={index}>All {subjectName} topics</Link>{position+1<siblings.length&&<Link prefetch={false} href={siblings[position+1].href}>Next topic: {siblings[position+1].title}</Link>}</nav></main><Footer/></div>;
}
