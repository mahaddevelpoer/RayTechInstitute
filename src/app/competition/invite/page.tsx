import type {Metadata} from 'next';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {Invite} from '@/components/competition/Invite';
import '../competition.css';

export const metadata:Metadata={title:'Invite a classmate to the DIT Weekly Challenge | RayTech',description:'Create a personal DIT challenge card and invite a friend to take the weekly test.',robots:{index:false,follow:true}};
export default function Page(){
 return <div className="academic-page"><Header/><main id="main-content" tabIndex={-1}><Invite/></main><Footer/></div>;
}
