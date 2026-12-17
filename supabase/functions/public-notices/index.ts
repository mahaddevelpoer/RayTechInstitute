import {publicFeed} from '../_shared/traffic-guard.ts';

Deno.serve(publicFeed(async () => {
  const url = new URL("/rest/v1/site_notices", Deno.env.get("SUPABASE_URL"));
  url.search = "select=id,message,breaking&published=eq.true&order=breaking.desc,updated_at.desc&limit=30";
  const response = await fetch(url, {
    headers:{apikey:Deno.env.get("SUPABASE_ANON_KEY")!},
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw Error('Notice feed unavailable');
  return response.json();
}));
