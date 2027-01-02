export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p.endsWith("/")) {
      url.pathname = p + "index.html";
      const r = await env.ASSETS.fetch(new Request(url.toString(), request));
      if (r.status !== 404) return r;
    } else if (!p.split("/").pop().includes(".")) {
      url.pathname = p + "/";
      return Response.redirect(url.toString(), 301);
    }
    return new Response("No encontrado", { status: 404 });
  }
};
