const ALLOWED_ORIGINS = ['https://ilk-er.com', 'https://www.ilk-er.com', 'http://localhost:3000'];

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export function badOrigin(req) {
  const origin = req.headers.get('origin') || '';
  return origin && !ALLOWED_ORIGINS.includes(origin);
}

export async function readJson(req, maxBytes) {
  const raw = await req.text();
  if (raw.length > maxBytes) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
