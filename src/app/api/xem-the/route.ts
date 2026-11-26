import { localCardDirectory } from '@/lib/local-card-directory';

export async function POST(request: Request) {
  const host = request.headers.get('host') ?? '';
  const origin = request.headers.get('origin');
  if (process.env.NODE_ENV !== 'development' || !/^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(host) ||
    (origin && origin !== new URL(request.url).protocol + '//' + host)) return new Response(null, { status: 404 });
  const body = await request.json().catch(() => null);
  const directory = localCardDirectory();
  if (!directory || body?.key !== directory.accessKey) return new Response(null, { status: 403 });
  const id = body.id || directory.sampleId;
  const member = typeof id === 'string' && /^\d{10}$/.test(id) && directory.members[id];
  if (!member) return new Response(null, { status: 404 });
  return Response.json(member, { headers: { 'Cache-Control': 'no-store' } });
}
