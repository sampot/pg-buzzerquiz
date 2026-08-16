/** Optional Playgrounds stub. */
export default {
  async fetch(request) {
    return Response.json({ ok: true, name: "pg-buzzerquiz", path: new URL(request.url).pathname });
  },
};
