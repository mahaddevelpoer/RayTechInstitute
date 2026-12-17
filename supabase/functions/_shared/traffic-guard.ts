// One token bucket per handler and warm isolate. Never store raw client addresses.
export function burstGuard(capacity:number, periodMs:number, now=Date.now) {
  let tokens=capacity, previous=now();
  return () => {
    const time=Math.max(previous,now());
    tokens=Math.min(capacity,tokens+(time-previous)*capacity/periodMs);
    previous=time;
    if(tokens<1)return Math.max(1,Math.ceil((1-tokens)*periodMs/capacity/1000));
    tokens-=1;
    return 0;
  };
}

export function protectPosts(handler:(req:Request)=>Promise<Response>, origins:string[], capacity:number) {
  const take=burstGuard(capacity,10000);
  return async (req:Request) => {
    const retry=req.method==='POST'?take():0;
    if(!retry)return handler(req);
    const origin=req.headers.get('origin')||'';
    const headers=new Headers({'Cache-Control':'no-store','Retry-After':String(retry),'Vary':'Origin'});
    if(origins.includes(origin))headers.set('Access-Control-Allow-Origin',origin);
    return Response.json({success:false,error:'Service busy. Please wait a moment before retrying.'},{status:429,headers});
  };
}

// Share one in-flight read, never cache exceptions, and cool down on upstream faults.
export function publicFeed(load:()=>Promise<unknown>, now=Date.now) {
  let cached:unknown, expires=0, pending:Promise<unknown>|undefined;
  const take=burstGuard(300,10000,now);
  return async (req:Request) => {
    const headers={'Access-Control-Allow-Origin':'*','Cache-Control':'no-store'};
    if(req.method!=='GET')return new Response(null,{status:405,headers:{...headers,Allow:'GET'}});
    const retry=take();
    if(retry)return Response.json([],{status:429,headers:{...headers,'Retry-After':String(retry)}});
    if(now()>=expires){
      pending??=Promise.resolve().then(load).then(data=>{
        if(!Array.isArray(data))throw Error('Unexpected feed format');
        cached=data;expires=now()+30000;
      }).catch(()=>{cached=undefined;expires=now()+5000}).finally(()=>{pending=undefined});
      await pending;
    }
    if(!cached)return Response.json([],{status:503,headers:{...headers,'Retry-After':'5'}});
    const remaining=Math.max(0,Math.floor((expires-now())/1000));
    return Response.json(cached,{headers:{...headers,'Cache-Control':'public, max-age='+remaining}});
  };
}
