import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const out='public/images/related-studies-2027';
const make=(part,labels,functions,bounds,points)=>({part,labels,functions,bounds,points});
export const functionGraphSets=[
 ['functions-2-2-intercepts.svg','Exercise 2.2 Q1: line intercepts',[
  make('i',['y = -5x + 10'],[x=>-5*x+10],[-1,4,-5,15],[[2,0],[0,10]]),
  make('ii',['y = 2x - 1'],[x=>2*x-1],[-2,3,-6,6],[[.5,0],[0,-1]]),
  make('iii',['y = x/2 - 3'],[x=>x/2-3],[-2,8,-5,2],[[6,0],[0,-3]]),
  make('iv',['y = 3x + 3/2'],[x=>3*x+1.5],[-2,2,-5,8],[[-.5,0],[0,1.5]])]],
 ['functions-2-2-intersections-a.svg','Exercise 2.2 Q2: intersections i-iv',[
  make('i',['f = 2x + 5','g = -x + 5'],[x=>2*x+5,x=>-x+5],[-4,4,-4,14],[[0,5]]),
  make('ii',['f = 3x - 2','g = 10 - x'],[x=>3*x-2,x=>10-x],[-1,5,-6,16],[[3,7]]),
  make('iii',['f = 2x - 4','g = 3x - 1'],[x=>2*x-4,x=>3*x-1],[-5,2,-16,8],[[-3,-10]]),
  make('iv',['f = -3x - 4','g = x/2 + 3'],[x=>-3*x-4,x=>x/2+3],[-4,2,-12,10],[[-2,2]])]],
 ['functions-2-2-intersections-b.svg','Exercise 2.2 Q2: intersections v-viii',[
  make('v',['f = x - 1','g = x² - 4x + 3'],[x=>x-1,x=>x*x-4*x+3],[-1,6,-3,10],[[1,0],[4,3]]),
  make('vi',['f = 3x + 4','g = x² + 2x - 8'],[x=>3*x+4,x=>x*x+2*x-8],[-5,6,-12,24],[[-3,-5],[4,16]]),
  make('vii',['f = -2x - 1','g = x² - 4x'],[x=>-2*x-1,x=>x*x-4*x],[-2,5,-12,8],[[1,-3]]),
  make('viii',['f = x² - 3x + 2','g = x + 6'],[x=>x*x-3*x+2,x=>x+6],[-2,6,-2,16],[[2-2*Math.sqrt(2),8-2*Math.sqrt(2)],[2+2*Math.sqrt(2),8+2*Math.sqrt(2)]])]],
 ['functions-2-2-roots-a.svg','Exercise 2.2 Q3: square-root graphs',[
  make('i',['y = √(3x)'],[x=>x<0?NaN:Math.sqrt(3*x)],[-1,10,-1,6],[[0,0],[3,3]]),
  make('ii',['y = √x + 5'],[x=>x<0?NaN:Math.sqrt(x)+5],[-1,10,4,9],[[0,5],[4,7],[9,8]]),
  make('iii',['y = -√x/2'],[x=>x<0?NaN:-Math.sqrt(x)/2],[-1,10,-2.5,1],[[0,0],[4,-1],[9,-1.5]]),
  make('iv',['y = -√(x + 1) + 2'],[x=>x< -1?NaN:-Math.sqrt(x+1)+2],[-2,10,-2,3],[[-1,2],[0,1],[3,0],[8,-1]])]],
 ['functions-2-2-roots-b.svg','Exercise 2.2 Q3: cube-root graphs',[
  make('v',['y = ∛(2x + 1)'],[x=>Math.cbrt(2*x+1)],[-6,6,-3,3],[[-.5,0],[0,1]]),
  make('vi',['y = 2∛x - 3'],[x=>2*Math.cbrt(x)-3],[-10,10,-8,2],[[0,-3],[1,-1],[8,1]]),
  make('vii',['y = ∛(x² + x - 2)'],[x=>Math.cbrt(x*x+x-2)],[-4,3,-2,3],[[-2,0],[-.5,-Math.cbrt(2.25)],[1,0]])]]
];
const specs=functionGraphSets.map(([file,title,panels])=>({file,title,panels:panels.map(p=>{const [lo,hi]=p.bounds;const xs=[...new Set([...Array.from({length:901},(_,n)=>lo+(hi-lo)*n/900),...p.points.map(([x])=>x),0,-1].filter(x=>x>=lo&&x<=hi))].sort((a,b)=>a-b);return {part:p.part,labels:p.labels,bounds:p.bounds,points:p.points,xs,curves:p.functions.map(fn=>xs.map(x=>{const y=fn(x);return Number.isFinite(y)?y:null;}))};})}));
const qa='artifacts/related-studies-authoring-20261129';await fs.mkdir(qa,{recursive:true});await fs.mkdir(out,{recursive:true});const input=qa+'/function-plot-data.json';await fs.writeFile(input,JSON.stringify(specs));
execFileSync(process.env.RAYTECH_PYTHON||(process.platform==='win32'?'python':'python3'),['scripts/plot-function-graphs.py',input],{stdio:'inherit'});
