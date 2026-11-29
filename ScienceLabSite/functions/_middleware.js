export async function onRequest(c) {
  const u = new URL(c.request.url);
  if (u.pathname.includes("upload")) {
    const a = c.request.headers.get("Authorization");
    if (a !== "Basic " + btoa("admin:scincelab.htmlhff2013")) {
      return new Response("Unauthorized", {
        status: 401,
        headers: { "WWW-Authenticate": "Basic realm=Admin" }
      });
    }
  }
  return c.next();
}

