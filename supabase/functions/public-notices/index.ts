// Public read-only feed. The anonymous role can only read published rows.
Deno.serve(async (req) => {
  const headers = { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=30" };
  if (req.method !== "GET") return new Response(null, {status:405, headers:{...headers,Allow:"GET"}});
  try {
    const url = new URL("/rest/v1/site_notices", Deno.env.get("SUPABASE_URL"));
    url.search = "select=id,message,breaking&published=eq.true&order=breaking.desc,updated_at.desc&limit=30";
    const response = await fetch(url, {headers:{apikey:Deno.env.get("SUPABASE_ANON_KEY")!}});
    if (response.ok) return Response.json(await response.json(), {headers});
  } catch {}
  return Response.json([], {status:503, headers:{...headers,"Cache-Control":"no-store"}});
});
