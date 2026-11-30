export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, app: "yoru-no-choice" });
    }
    return env.ASSETS.fetch(request);
  }
};
