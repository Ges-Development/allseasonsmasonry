import { NextResponse } from 'next/server';
import { NotFound } from 'payload';
import { getCms } from '@/lib/payload';
import { clip, validEmail, validPhone } from '@/lib/public-form';
import { clientKey, rateLimit } from '@/lib/rate-limit';

export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, 'contract-inquiries'))) {
    return NextResponse.json({ error: 'Too many requests. Try again in a few minutes.' }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const companyName = clip(body?.companyName, 200);
  const contactName = clip(body?.contactName, 200);
  const email = clip(body?.email, 200);
  const phone = clip(body?.phone, 40);
  const message = clip(body?.message, 4000);
  const contractId = Number(body?.contract);

  if (!companyName) {
    return NextResponse.json({ error: 'Company name is required' }, { status: 400 });
  }
  if (!Number.isInteger(contractId) || contractId <= 0) {
    return NextResponse.json({ error: 'A listed contract is required' }, { status: 400 });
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

  const payload = await getCms();
  if (!payload) {
    return NextResponse.json({ error: 'CMS not configured' }, { status: 503 });
  }

  let contract: { status?: string | null };
  try {
    contract = await payload.findByID({
      collection: 'contracts',
      id: contractId,
      depth: 0,
      overrideAccess: true,
    });
  } catch (error) {
    if (error instanceof NotFound) {
      return NextResponse.json({ error: 'That contract is not available' }, { status: 400 });
    }
    console.error('contract lookup failed', error);
    return NextResponse.json({ error: 'Could not save your inquiry. Try again.' }, { status: 500 });
  }
  if (contract.status !== 'available') {
    return NextResponse.json({ error: 'That contract is not available' }, { status: 400 });
  }

  try {
    await payload.create({
      collection: 'contract-inquiries',
      data: {
        contract: contractId,
        companyName,
        contactName: contactName || undefined,
        email: email || undefined,
        phone: phone || undefined,
        message: message || undefined,
        submittedAt: new Date().toISOString(),
        status: 'new',
      },
      overrideAccess: true,
    });
  } catch (error) {
    console.error('contract inquiry create failed', error);
    return NextResponse.json({ error: 'Could not save your inquiry. Try again.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
