import test from 'node:test';
import assert from 'node:assert/strict';
import {loadTypescript} from './load-typescript.mjs';
const {burstGuard,protectPosts,publicFeed}=await loadTypescript('supabase/functions/_shared/traffic-guard.ts');
const read=()=>new Request('https://example.test/');
test('token budget refills gradually and cannot grow beyond its cap',()=>{
 let t=0;const take=burstGuard(2,10000,()=>t);
 assert.deepEqual([take(),take(),take()],[0,0,5]);
 t=4000;assert.equal(take(),1);t=5000;assert.equal(take(),0);
 t=60000;assert.deepEqual([take(),take(),take()],[0,0,5]);
});
test('parallel notice requests share one public database read and expire together',async()=>{
 let t=0,reads=0;const handler=publicFeed(async()=>[{version:++reads}],()=>t);
 const batch=await Promise.all(Array.from({length:20},()=>handler(read())));
 assert.equal(reads,1);
 for(const r of batch)assert.deepEqual(await r.json(),[{version:1}]);
 t=29000;assert.match((await handler(read())).headers.get('cache-control'),/max-age=1$/);
 t=30000;assert.deepEqual(await (await handler(read())).json(),[{version:2}]);
});
test('failed feed never serves stale data and recovers after cooldown',async()=>{
 let t=0,calls=0;const handler=publicFeed(async()=>{if(++calls===2)throw Error();return []},()=>t);
 assert.equal((await handler(read())).status,200);t=31000;
 for(let i=0;i<2;i++)assert.equal((await handler(read())).status,503);
 assert.equal(calls,2);t=36000;assert.equal((await handler(read())).status,200);
});
test('preflight bypasses POST budget and throttles have no cache or foreign CORS',async()=>{
 const h=protectPosts(async()=>new Response(null,{status:204}),['https://example.test'],1);
 const r=(method,origin='https://example.test')=>new Request('https://example.test/',{method,headers:{origin}});
 assert.equal((await h(r('OPTIONS'))).status,204);assert.equal((await h(r('POST'))).status,204);
 const denied=await h(r('POST','https://other.test'));assert.equal(denied.status,429);assert.equal(denied.headers.get('cache-control'),'no-store');assert.ok(denied.headers.has('retry-after'));assert.ok(!denied.headers.has('access-control-allow-origin'));
});
test('competition edge budgets are distinct and return before upstream processing',async()=>{
 const worker=(await loadTypescript('workers/competition-proxy.ts')).default;
 const used=[];const deny=name=>({limit:async()=>{used.push(name);return {success:false}}});
 for(const method of ['POST','GET']){
 const r=await worker.fetch(new Request('https://example.test/',{method,headers:{'CF-Connecting-IP':'192.0.2.1'}}),{READ_BURST:deny('read'),WRITE_BURST:deny('write')},{});
 assert.equal(r.status,429);assert.equal(r.headers.get('retry-after'),'10');
 }
 assert.deepEqual(used,['write','read']);
});
