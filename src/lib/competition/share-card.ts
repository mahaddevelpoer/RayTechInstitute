import type {CompetitionStanding} from './api';
import qr from './join-qr.json';

export const joinUrl='https://raytechinstitute.com/competition/play/';
export const inviteKey='raytech:last-finished-round';
export function rememberResult(result:CompetitionStanding){
 try{sessionStorage.setItem(inviteKey,result.resultId);if(result.resultId!=='practice')sessionStorage.setItem('raytech:last-ranked',result.resultId)}catch{/* Sharing remains available from the result. */}
}
export async function resultCard(result:CompetitionStanding|null,name:string,preview=false){
 const canvas=document.createElement('canvas');
 canvas.width=1080;canvas.height=1920;
 const c=canvas.getContext('2d');
 if(!c)throw Error('Image export unavailable');
 const ink='#0a2346',blue='#1346ac',paper='#fffdf4',gold='#ffd35d',mint='#9ff1da';
 const rect=(x:number,y:number,w:number,h:number,fill:string,r=0)=>{
  c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
 };
 const text=(value:string,y:number,size:number,color:string,weight=800,width=884,x=540)=>{
  c.fillStyle=color;c.font=weight+' '+size+'px Arial, sans-serif';c.textAlign='center';
  c.fillText(value,x,y,width);
 };
 const disc=(x:number,y:number,r:number,col:string)=>{
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill();
 };
 rect(0,0,1080,1920,blue);
 for(let i=0;i<14;i++){
  c.lineWidth=4;c.strokeStyle='#285ac2';c.beginPath();c.arc(1030,235,110+i*40,0,Math.PI*2);c.stroke();
  c.beginPath();c.arc(0,1830,100+i*40,0,Math.PI*2);c.stroke();
 }
 text('RAYTECH   /   INSTITUTE',197,38,paper);
 rect(70,315,940,1330,paper,52);
 c.save();c.translate(540,327);c.rotate(-.14);
 for(let i=0;i<28;i++){c.rotate(Math.PI/14);disc(0,88,18,gold)}
 disc(0,0,92,gold);disc(0,0,81,ink);disc(0,0,76,gold);
 text('DIT',23,63,ink,900,133,0);c.restore();
 text('W E E K L Y   C H A L L E N G E',500,32,blue);
 text(name.trim()||'A classmate',626,86,ink,800,828);
 text(result?'Can you beat my score?':'Join me this week!',704,45,blue,600);
 const practice=result?.resultId==='practice';
 rect(126,767,828,353,ink,32);
 text(result?preview?'SAMPLE SCORE':practice?'PRACTICE SCORE':result.underReview?'SCORE UNDER REVIEW':'MY LAST SCORE':'MIXED QUESTIONS',850,32,mint);
 text(result?result.score+' / '+result.total:'50',1036,167,gold,900,737);
 c.setLineDash([14,13]);c.strokeStyle='#a0b0bf';c.lineWidth=4;
 c.beginPath();c.moveTo(84,1190);c.lineTo(996,1190);c.stroke();c.setLineDash([]);
 disc(70,1190,29,blue);disc(1010,1190,29,blue);
 const step=6,left=146,top=1260;
 rect(left,top,qr.length*step,qr.length*step,'white');
 qr.forEach((row,y)=>Array.from(row).forEach((bit,x)=>{if(bit==='1')rect(left+x*step,top+y*step,step,step,ink)}));
 text('Your turn.',1352,76,ink,900,470,676);
 text('Scan to enter the DIT round',1420,34,blue,700,497,676);
 text('Every Sunday · 3 PM PKT',1476,32,ink,500,493,676);
 text(joinUrl.replace('https://',''),1584,36,ink,700,800);
 text('5 BOOKS     /     50 QUESTIONS     /     1 ATTEMPT',1746,29,paper,700,910);
 return new Promise<Blob>((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('Image export unavailable')),'image/png'));
}
