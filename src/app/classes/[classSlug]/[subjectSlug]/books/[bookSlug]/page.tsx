import {AcademicBookPage,bookStaticParams,bookMetadata,type BookPageParams} from '@/components/educational/AcademicBookPages';
export const dynamicParams=false;
export function generateStaticParams(){return bookStaticParams();}
export async function generateMetadata({params}:{params:Promise<BookPageParams>}){return bookMetadata(await params,'overview');}
export default async function BookPage({params}:{params:Promise<BookPageParams>}){return <AcademicBookPage params={await params} mode="overview"/>;}
