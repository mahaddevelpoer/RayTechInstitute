import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {PGlite} from '@electric-sql/pglite';
import {loadTypescript} from './load-typescript.mjs';
import {bank} from './build-dit-event.mjs';
const {createCompetitionService,validateBank,competitionDatabaseError}=await loadTypescript('supabase/functions/_shared/competition-service.ts');
test('guest network, device, account, replay and mixed DIT standings',async()=>{
 validateBank(bank,true);
 const db=new PGlite();
 try{
 await db.exec('create role service_role;create role anon;create role authenticated;');
 for(const name of ['20261028020000_private_competition','20261030010000_competition_notifications','20261031010000_competition_standings_pagination','20261226090000_dit_weekly']){
  await db.exec(await fs.readFile('supabase/migrations/'+name+'.sql','utf8'));
 }
 const repo={async call(action,uid=null,payload={}){
  try{return (await db.query('select public.dit_gateway($1,$2,$3::jsonb) as data',[action,uid,JSON.stringify(payload)])).rows[0].data}
  catch(e){if(e.message==='DIT_USED')throw competitionDatabaseError(e);throw e;}
 }};
 await db.query("insert into competition_private.dit_pool values('winter26',$1)",[JSON.stringify(bank)]);
 const roundId=(await repo.call('catalog'))[0].id;
 await db.exec("update competition_private.rounds set config=config||jsonb_build_object('startsAt',now()-interval '1 hour','endsAt',now()+interval '1 hour','resultsAt',now()+interval '1 hour')");
 const service=createCompetitionService(repo,{uuid:randomUUID});
 const input={roundId,displayName:'Learner',photoUrl:null};
 const locks={network:'a'.repeat(64),device:'b'.repeat(64)};
 const uid='guest:test';
 let attempt=await service.start(uid,input,locks);
 assert.equal(attempt.total,50);assert(!('correctIndex' in attempt.question));
 assert.equal((await service.start(uid,input,locks)).id,attempt.id);
 await assert.rejects(service.start('google',input,{...locks,device:'c'.repeat(64)}),/already entered/);
 await assert.rejects(service.start('google',input,{...locks,network:'d'.repeat(64)}),/already entered/);
 assert(await repo.call('appeal','google',{...locks,roundId}));
 assert(!await repo.call('appeal','google',{...locks,roundId}));
 const paper=(await repo.call('attempt',uid)).body.paper;
 assert.equal(new Set(paper.map(x=>x.scope)).size,35);
 assert.equal(new Set(paper.map(x=>x.prompt)).size,50);
 for(const [i,q] of paper.entries()){
  const payload={attemptId:attempt.id,questionId:q.id,option:q.correctIndex};
  attempt=await service.answer(uid,payload);
  if(!i)assert.equal((await service.answer(uid,payload)).position,1);
 }
 assert.equal(attempt.result.score,50);
 assert.equal(attempt.result.breakdown.ict.score,10);
 for(const [scope,score] of [['ict',10],['season',50],['',50]]){
  const board=(await service.overview(roundId,0,scope)).leaderboard;
  assert.equal(board[0].score,score);assert(!('uid' in board[0]));
 }
 await db.exec("set role anon");await assert.rejects(repo.call('catalog'),/permission denied/);
 }finally{await db.close()}
});
