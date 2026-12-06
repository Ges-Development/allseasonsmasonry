import { NextResponse } from 'next/server';
import { getCms } from '@/lib/payload';

export async function POST(request: Request) {
  const payload = await getCms();
  if (!payload) {
    return NextResponse.json({ error: 'CMS not configured' }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  if (!body?.name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }

  const interestedService =
    body.interestedService && String(body.interestedService).trim()
      ? Number(body.interestedService)
      : undefined;

  await payload.create({
    collection: 'leads',
    data: {
      name: String(body.name),
      email: body.email ? String(body.email) : undefined,
      phone: body.phone ? String(body.phone) : undefined,
      message: body.message ? String(body.message) : undefined,
      interestedService: Number.isFinite(interestedService) ? interestedService : undefined,
      sourcePage: body.sourcePage ? String(body.sourcePage) : '/contact',
      submittedAt: new Date().toISOString(),
      status: 'new',
    },
    overrideAccess: true,
  });

  return NextResponse.json({ ok: true });
}
