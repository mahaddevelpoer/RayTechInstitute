-- DIT rounds use a fixed Sunday PKT anchor rather than the legacy Monday key.
create table if not exists competition_private.dit_pool(id text primary key,bank jsonb not null);
create table if not exists competition_private.dit_locks(
 round_id text not null, network text not null, device text not null, expires timestamptz not null,
 primary key(round_id,network), unique(round_id,device));
create table if not exists competition_private.dit_appeals(
 round_id text, network text, requested timestamptz default now(), primary key(round_id,network));
revoke all on competition_private.dit_pool,competition_private.dit_locks,competition_private.dit_appeals from public,anon,authenticated;
create or replace function competition_private.ensure_dit_round() returns text language plpgsql set search_path='' as $$
declare anchor timestamptz:='2026-12-27 10:00:00+00'; s timestamptz; k text;
begin
 s:=anchor+greatest(0,floor(extract(epoch from (now()-anchor))/604800))::integer*interval '168 hours';
 k:='dit-'||to_char(s at time zone 'UTC','YYYYMMDD');
 if not exists(select 1 from competition_private.rounds where id=k) then
 insert into competition_private.rounds(id,config,bank,enabled)
 select k,jsonb_build_object('id',k,'title','DIT Weekly Challenge','subject','Five books · 50 mixed questions','questionCount',50,
 'startsAt',s,'endsAt',s+interval '168 hours','resultsAt',s+interval '168 hours','times',jsonb_build_object('easy',45,'medium',45,'hard',45),
 'blueprint',jsonb_build_object('easy',0,'medium',50,'hard',0)), '[]'::jsonb,true
 from competition_private.dit_pool where id='winter26' and jsonb_array_length(bank)>=50 on conflict do nothing;
 end if;
 return k;
end $$;
revoke all on function competition_private.ensure_dit_round() from public,anon,authenticated;
create or replace function public.dit_gateway(p_action text,p_uid text default null,p_payload jsonb default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare r jsonb; k text; b jsonb:=p_payload->'body'; ref text:=p_payload->>'roundId'; scope text:=coalesce(p_payload->>'scope',''); until_time timestamptz;
begin
 if p_action in ('catalog','cleanup','attempt','insert','appeal') then k:=competition_private.ensure_dit_round();end if;
 if p_action='cleanup' then
  delete from competition_private.dit_locks where expires<now();
  delete from competition_private.dit_appeals where requested<now()-interval '14 days';
 elsif p_action='catalog' then
  r:=public.competition_gateway('catalog',null,'{}'::jsonb);
  select coalesce(jsonb_agg(case when item->>'id' like 'dit-%' then item||'{"available":true}'::jsonb else item end order by item->>'startsAt' desc),'[]') into r from jsonb_array_elements(r) item;
  return r;
 elsif p_action='round' and ref ~ '^dit-[0-9]{8}$' then
  select jsonb_build_object('config',t.config,'bank',case when p_payload->>'includeBank'='yes' then pool.bank else '[]'::jsonb end,'enabled',t.enabled,'revision',t.updated_at::text)
  into r from competition_private.rounds t cross join competition_private.dit_pool pool where t.id=ref and pool.id='winter26';return r;
 elsif p_action='attempt' then
  select jsonb_build_object('body',body,'version',version) into r from competition_private.attempts where uid=p_uid and round_id=k;
  if r is not null then return r; end if;
  select jsonb_build_object('body',body,'version',version) into r from competition_private.attempts where uid=p_uid and round_id not like 'dit-%' and week_key=date_trunc('week',now() at time zone 'Asia/Karachi')::date;
  return r;
 elsif p_action='insert' and b->>'roundId' like 'dit-%' then
  select (config->>'endsAt')::timestamptz into until_time from competition_private.rounds where id=k and enabled and updated_at::text=b->>'roundRevision' and (config->>'startsAt')::timestamptz<=now() and (config->>'endsAt')::timestamptz>now() for share;
  if until_time is null or k<>b->>'roundId' or jsonb_array_length(b->'paper')<>50 or coalesce(p_payload->>'network','') !~ '^[0-9a-f]{64}$' or coalesce(p_payload->>'device','') !~ '^[0-9a-f]{64}$' then raise exception 'ROUND_CHANGED';end if;
  perform pg_advisory_xact_lock(hashtextextended(p_uid,0));
  select jsonb_build_object('body',body,'version',version) into r from competition_private.attempts where uid=p_uid and round_id=k;
  if r is not null then return r;end if;
  insert into competition_private.dit_locks values(k,p_payload->>'network',p_payload->>'device',until_time) on conflict do nothing;
  if not found then raise exception 'DIT_USED';end if;
  insert into competition_private.attempts(id,uid,week_key,round_id,body) values((b->>'id')::uuid,p_uid,to_date(substr(k,5),'YYYYMMDD'),k,b);
  return jsonb_build_object('body',b,'version',1);
 elsif p_action='appeal' then
  if k<>ref or not exists(select 1 from competition_private.dit_locks where round_id=k and (network=p_payload->>'network' or device=p_payload->>'device')) then return 'false';end if;
  insert into competition_private.dit_appeals(round_id,network) values(k,p_payload->>'network') on conflict do nothing;
  return to_jsonb(found);
 elsif p_action='appeal_retry' then
  delete from competition_private.dit_appeals where round_id=ref and network=p_payload->>'network';return 'true';
 elsif p_action='leaderboard' and scope<>'' then
  with scores as (
    select uid,id,body,case when scope='season' then (body->>'score')::int else (body->'breakdown'->scope->>'score')::int end points,
     case when scope='season' then 50 else (body->'breakdown'->scope->>'total')::int end possible
    from competition_private.attempts where round_id ~ '^dit-[0-9]{8}$' and (scope='season' or round_id=ref)
    and body->>'status'='completed' and coalesce((body->>'underReview')::boolean,false)=false
  ), totals as (
   select uid,sum(points) score,sum(possible) total,count(*) weeks,(array_agg(id order by body->>'completedAt' desc))[1] latest,max(body->>'completedAt') finished
   from scores where possible>0 group by uid
  ), board as (
   select t.*,dense_rank() over(order by score desc,weeks desc) place from totals t order by score desc,weeks desc,finished,latest
   limit 20 offset least(100000,greatest(0,coalesce((p_payload->>'offset')::int,0)))
  )
  select coalesce(jsonb_agg(jsonb_build_object('resultId',latest,'displayName',a.body->>'displayName','photoUrl',a.body->>'photoUrl','rank',place,'score',score,'total',total,'weeks',weeks,'completedAt',finished) order by place,finished,latest),'[]') into r from board join competition_private.attempts a on a.id=latest;
  return r;
 elsif p_action='admin_rounds' then
  select coalesce(jsonb_agg(jsonb_build_object('config',config,'enabled',enabled,'bankCount',case when id like 'dit-%' then (select jsonb_array_length(bank) from competition_private.dit_pool where id='winter26') else jsonb_array_length(bank) end) order by updated_at desc),'[]') into r from competition_private.rounds;
  return r;
 elsif p_action='admin_attempts' and ref like 'dit-%' then
  with totals as (
   select uid,count(*) weeks,sum((body->>'score')::int) points from competition_private.attempts where round_id like 'dit-%' and body->>'status'='completed' and not coalesce((body->>'underReview')::boolean,false) group by uid
  )
  select coalesce(jsonb_agg(jsonb_build_object('attemptId',a.id,'displayName',a.body->>'displayName','status',a.body->>'status','score',a.body->'score','total',50,'visibilityEvents',jsonb_array_length(a.body->'events'),'underReview',a.body->'underReview','weeks',coalesce(t.weeks,0),'points',coalesce(t.points,0),'fast',coalesce((a.body->>'fast')::integer,0),'guest',a.uid like 'guest:%') order by t.points desc nulls last,a.created_at desc),'[]') into r from competition_private.attempts a left join totals t using(uid) where a.round_id=ref;
  return r;
 elsif p_action='result' then
  r:=public.competition_gateway(p_action,p_uid,p_payload);
  if r->>'roundId' like 'dit-%' then r:=r||jsonb_build_object('breakdown',(select body->'breakdown' from competition_private.attempts where id=(r->>'resultId')::uuid));end if;
  return r;
 end if;
 return public.competition_gateway(p_action,p_uid,p_payload);
end $$;
revoke all on function public.dit_gateway(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.dit_gateway(text,text,jsonb) to service_role;

CREATE OR REPLACE FUNCTION public.competition_notifications(p_action text,p_uid text DEFAULT NULL,p_payload jsonb DEFAULT '{}') RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE result jsonb;
BEGIN
CASE p_action
WHEN 'preferences' THEN SELECT jsonb_build_object('enabled',enabled) INTO result FROM competition_private.notification_preferences WHERE uid=p_uid;result:=coalesce(result,'{"enabled":false}');
WHEN 'save' THEN
INSERT INTO competition_private.notification_preferences(uid,email,enabled,token)VALUES(p_uid,p_payload->>'email',(p_payload->>'enabled')::boolean,p_payload->>'token')ON CONFLICT(uid) DO UPDATE SET email=excluded.email,enabled=excluded.enabled,updated_at=now();result:=jsonb_build_object('saved',true);
WHEN 'unsubscribe' THEN UPDATE competition_private.notification_preferences SET enabled=false,updated_at=now() WHERE token=p_payload->>'token';result:=jsonb_build_object('saved',true);
WHEN 'pending' THEN
SELECT coalesce(jsonb_agg(item),'[]') INTO result FROM (
SELECT jsonb_build_object('id',a.id,'email',n.email,'token',n.token,'name',a.body->>'displayName','score',a.body->'score','total',jsonb_array_length(a.body->'paper'),'dit',a.round_id like 'dit-%','title',r.config->>'title') item
FROM competition_private.attempts a JOIN competition_private.rounds r ON r.id=a.round_id JOIN competition_private.notification_preferences n ON n.uid=a.uid AND n.enabled
WHERE r.enabled AND (coalesce(r.config->>'resultsAt',r.config->>'endsAt'))::timestamptz<=now() AND a.body->>'status'='completed' AND NOT coalesce((a.body->>'underReview')::boolean,false) AND (a.body->>'score')::int>0
AND ((a.round_id like 'dit-%' AND (a.body->>'score')::int>=40) OR NOT EXISTS(SELECT 1 FROM competition_private.attempts other WHERE other.round_id=a.round_id AND other.body->>'status'='completed' AND NOT coalesce((other.body->>'underReview')::boolean,false) AND (other.body->>'score')::int>(a.body->>'score')::int))
AND NOT EXISTS(SELECT 1 FROM competition_private.winner_deliveries d WHERE d.attempt_id=a.id) LIMIT 25) winners;
WHEN 'sent' THEN INSERT INTO competition_private.winner_deliveries(attempt_id)VALUES((p_payload->>'id')::uuid)ON CONFLICT DO NOTHING;result:=jsonb_build_object('saved',true);
ELSE RAISE EXCEPTION 'UNKNOWN_OPERATION';END CASE;RETURN result;END $$;
