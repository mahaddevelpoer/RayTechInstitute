export async function siteNotices(
  base: string,
  key: string,
  p: Record<string, unknown>,
) {
  if (!base || !key || !["list", "save", "delete"].includes(String(p.op))) {
    throw Error();
  }
  const url = new URL("/rest/v1/site_notices", base);
  const headers = {
    apikey: key,
    Authorization: "Bearer " + key,
    "Content-Type": "application/json",
    Prefer: "return=representation",
  };
  if (p.op !== "list") {
    const del = p.op === "delete";
    if (del || p.id) {
      if (
        typeof p.id !== "string" || !/^[a-f0-9-]{36}$/.test(p.id) ||
        typeof p.updated_at !== "string" ||
        !Number.isFinite(Date.parse(p.updated_at))
      ) throw Error();
      url.searchParams.set("id", "eq." + p.id);
      url.searchParams.set("updated_at", "eq." + p.updated_at);
    }
    const message = typeof p.message === "string" ? p.message.trim() : "";
    if (
      !del &&
      (!/[ء-ی]/u.test(message) ||
        /[^\u0600-\u06ff\u200c\u200d 0-9.,!():؟،۔٪-]/u.test(message) ||
        message.length > 220 || typeof p.breaking !== "boolean" ||
        typeof p.published !== "boolean")
    ) throw Error();
    const res = await fetch(url, {
      method: del ? "DELETE" : p.id ? "PATCH" : "POST",
      headers,
      body: del ? undefined : JSON.stringify({
        message,
        published: p.published,
        breaking: p.breaking,
        updated_at: new Date().toISOString(),
      }),
    });
    if (!res.ok || (await res.json()).length !== 1) throw Error();
  }
  url.search = "order=updated_at.desc";
  const res = await fetch(url, { headers });
  if (!res.ok) throw Error();
  return await res.json();
}
