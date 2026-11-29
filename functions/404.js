async function serveNotFound(context) {
  const asset = await context.next();
  if (!asset.ok) return asset;

  const response = new Response(asset.body, {
    status: 404,
    headers: asset.headers,
  });
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

export const onRequestGet = serveNotFound;
export const onRequestHead = serveNotFound;
