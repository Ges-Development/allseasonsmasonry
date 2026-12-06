import { NextResponse } from 'next/server';
import { getCms } from '@/lib/payload';

export async function POST(request: Request) {
  const payload = await getCms();
  if (!payload) {
    return NextResponse.json({ error: 'CMS not configured' }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  if (!body?.companyName || !body?.contract) {
    return NextResponse.json({ error: 'Company name and contract are required' }, { status: 400 });
  }

  await payload.create({
    collection: 'contract-inquiries',
    data: {
      contract: Number(body.contract),
      companyName: String(body.companyName),
      contactName: body.contactName ? String(body.contactName) : undefined,
      email: body.email ? String(body.email) : undefined,
      phone: body.phone ? String(body.phone) : undefined,
      message: body.message ? String(body.message) : undefined,
      submittedAt: new Date().toISOString(),
      status: 'new',
    },
    overrideAccess: true,
  });

  return NextResponse.json({ ok: true });
}
