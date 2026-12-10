import { NextRequest, NextResponse } from 'next/server';
import {
  listInboxMessages,
  markInboxMessageRead,
  verifyInboxBearerToken,
} from '@/lib/inbox-store';
import { getZohoOrderRecipient, isZohoSmtpConfigured } from '@/lib/mail';

export async function GET(req: NextRequest) {
  if (!verifyInboxBearerToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({
    messages: listInboxMessages(),
    smtpConfigured: isZohoSmtpConfigured(),
    recipientEmail: getZohoOrderRecipient(),
  });
}

export async function PATCH(req: NextRequest) {
  if (!verifyInboxBearerToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: { id?: string } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  if (!body.id || typeof body.id !== 'string') {
    return NextResponse.json({ error: 'Missing message id' }, { status: 400 });
  }

  const updated = markInboxMessageRead(body.id);
  return NextResponse.json({ ok: updated });
}
