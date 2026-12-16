import { NextResponse } from 'next/server';
import { getCms } from '@/lib/payload';
import { clip, safeSourcePage, validEmail, validPhone } from '@/lib/public-form';
import { clientKey, rateLimit } from '@/lib/rate-limit';

export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, 'leads'))) {
    return NextResponse.json({ error: 'Too many requests. Try again in a few minutes.' }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const name = clip(body?.name, 200);
  const email = clip(body?.email, 200);
  const phone = clip(body?.phone, 40);
  const message = clip(body?.message, 4000);

  if (!name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }
  if (!email && !phone) {
    return NextResponse.json({ error: 'Email or phone is required' }, { status: 400 });
  }
  if (email && !validEmail(email)) {
    return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 });
  }
  if (phone && !validPhone(phone)) {
    return NextResponse.json({ error: 'Enter a valid phone number' }, { status: 400 });
  }

  const serviceId = Number(body?.interestedService);
  const interestedService = Number.isInteger(serviceId) && serviceId > 0 ? serviceId : undefined;

  const payload = await getCms();
  if (!payload) {
    return NextResponse.json({ error: 'CMS not configured' }, { status: 503 });
  }

  try {
    await payload.create({
      collection: 'leads',
      data: {
        name,
        email: email || undefined,
        phone: phone || undefined,
        message: message || undefined,
        interestedService,
        sourcePage: safeSourcePage(body?.sourcePage),
        submittedAt: new Date().toISOString(),
        status: 'new',
      },
      overrideAccess: true,
    });
  } catch (error) {
    console.error('lead create failed', error);
    return NextResponse.json({ error: 'Could not save your request. Try again.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
