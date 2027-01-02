import { DitModelPapers } from "@/components/educational/DitModelPapers";
import Link from 'next/link';
import type {Metadata} from 'next';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {DitSemesterOverview} from '@/components/educational/DitSemesterOverview';
import {siteUrl} from '@/lib/site';
import {buildSeoTitle} from '@/utils/seo';
export const metadata:Metadata={title:buildSeoTitle('DIT Semester 1 Syllabus and Study PDFs'),description:'Check the DIT first semester syllabus, open chapter guides and download printable study books and MCQ banks. Source coverage is labelled.',alternates:{canonical:siteUrl('/classes/dit-intermediate/syllabus/')}};
export default function DitSyllabusPage(){return <div className="academic-page"><Header/><main id="main-content" tabIndex={-1} className="page-main"><nav className="breadcrumb"><Link prefetch={false} href="/classes/dit-intermediate/">DIT subjects</Link><span>/</span><span>Syllabus and downloads</span></nav><div className="directory-intro"><h1>DIT first semester syllabus and downloads</h1><p>Check available chapter coverage and download the printable study banks. Use the subject pages for notes and topic MCQs.</p></div><DitModelPapers/>
<DitSemesterOverview/></main><Footer/></div>;}
