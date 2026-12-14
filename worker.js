const imageAliases = {
  "/opengraph-image": "/og-image.png",
  "/twitter-image": "/og-image.png",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const assetPath = imageAliases[url.pathname];

    if (!assetPath) {
      return env.ASSETS.fetch(request);
    }

    const assetUrl = new URL(assetPath, request.url);
    const assetResponse = await env.ASSETS.fetch(new Request(assetUrl, request));
    const headers = new Headers(assetResponse.headers);
    headers.set("Content-Type", "image/png");

    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
