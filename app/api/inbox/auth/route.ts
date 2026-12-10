import { NextRequest, NextResponse } from 'next/server';
import {
  claimFirstRunPasscode,
  getInboxAuthMode,
  issueInboxBearerToken,
  verifyInboxPasscode,
} from '@/lib/inbox-store';

export async function GET() {
  return NextResponse.json({
    mode: getInboxAuthMode(),
  });
}

export async function POST(req: NextRequest) {
  let body: { action?: string; passcode?: string } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';

  if (body.action === 'claim') {
    const claimResult = claimFirstRunPasscode(passcode);
    if (!claimResult.ok) {
      return NextResponse.json({ error: claimResult.error }, { status: 400 });
    }
    return NextResponse.json({
      token: issueInboxBearerToken(),
      mode: getInboxAuthMode(),
    });
  }

  if (!verifyInboxPasscode(passcode)) {
    return NextResponse.json({ error: 'Invalid inbox passcode.' }, { status: 401 });
  }

  return NextResponse.json({
    token: issueInboxBearerToken(),
    mode: getInboxAuthMode(),
  });
}
