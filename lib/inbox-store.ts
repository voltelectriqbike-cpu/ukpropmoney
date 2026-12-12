import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export interface InboxMessage {
  id: string;
  referenceId: string;
  to: string;
  fromName: string;
  fromEmail: string;
  phone: string;
  productionName: string;
  packTier: string;
  deliveryLabel?: string;
  paymentLabel?: string;
  subject: string;
  bodyText: string;
  sourceForm: 'contact-page' | 'bag-drawer';
  smtpStatus: 'sent' | 'awaiting_zoho_password' | 'smtp_error';
  smtpNote: string;
  createdAt: string;
  read: boolean;
}

interface StoredAuthRecord {
  salt: string;
  hash: string;
}

type InboxListener = (msg: InboxMessage) => void;

const INBOX_FILE = path.join('/tmp', 'ukpropmoney-inbox.json');
const AUTH_FILE = path.join('/tmp', 'ukpropmoney-inbox-auth.json');

const globalStore = globalThis as typeof globalThis & {
  __ukpmInboxMessages?: InboxMessage[];
  __ukpmInboxListeners?: Set<InboxListener>;
  __ukpmSessionSecret?: string;
  __ukpmClaimedAuth?: StoredAuthRecord | null;
};

function getSessionSecret(): string {
  if (!globalStore.__ukpmSessionSecret) {
    globalStore.__ukpmSessionSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalStore.__ukpmSessionSecret;
}

function getListeners(): Set<InboxListener> {
  if (!globalStore.__ukpmInboxListeners) {
    globalStore.__ukpmInboxListeners = new Set();
  }
  return globalStore.__ukpmInboxListeners;
}

function loadInitialMessages(): InboxMessage[] {
  if (globalStore.__ukpmInboxMessages) {
    return globalStore.__ukpmInboxMessages;
  }
  try {
    if (fs.existsSync(INBOX_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(INBOX_FILE, 'utf8'));
      if (Array.isArray(parsed)) {
        globalStore.__ukpmInboxMessages = parsed;
        return parsed;
      }
    }
  } catch {
    // ignore corrupt temp cache
  }
  globalStore.__ukpmInboxMessages = [];
  return globalStore.__ukpmInboxMessages;
}

function persistMessages(messages: InboxMessage[]): void {
  try {
    fs.writeFileSync(INBOX_FILE, JSON.stringify(messages.slice(0, 100)), 'utf8');
  } catch {
    // non-fatal in read-only environments
  }
}

export function listInboxMessages(): InboxMessage[] {
  return [...loadInitialMessages()];
}

export function pushInboxMessage(message: InboxMessage): void {
  const messages = loadInitialMessages();
  messages.unshift(message);
  if (messages.length > 100) {
    messages.length = 100;
  }
  persistMessages(messages);

  for (const listener of getListeners()) {
    try {
      listener(message);
    } catch {
      // ignore closed listener
    }
  }
}

export function markInboxMessageRead(id: string): boolean {
  const messages = loadInitialMessages();
  const target = messages.find((m) => m.id === id);
  if (!target) return false;
  target.read = true;
  persistMessages(messages);
  return true;
}

export function subscribeToInbox(listener: InboxListener): () => void {
  const listeners = getListeners();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// --- Server-Side Passcode & Bearer Token Auth ---

function loadClaimedAuth(): StoredAuthRecord | null {
  if (globalStore.__ukpmClaimedAuth !== undefined) {
    return globalStore.__ukpmClaimedAuth;
  }
  try {
    if (fs.existsSync(AUTH_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));
      if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
        globalStore.__ukpmClaimedAuth = parsed;
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  globalStore.__ukpmClaimedAuth = null;
  return null;
}

export function getInboxAuthMode(): 'env' | 'locked' | 'claim_required' {
  const envPass = process.env.ADMIN_INBOX_PASSCODE?.trim();
  if (envPass && envPass.length > 0) {
    return 'env';
  }
  return loadClaimedAuth() ? 'locked' : 'claim_required';
}

export function claimFirstRunPasscode(passcode: string): { ok: boolean; error?: string } {
  if (getInboxAuthMode() !== 'claim_required') {
    return { ok: false, error: 'Inbox passcode is already configured.' };
  }
  if (passcode.length < 8 || passcode.length > 128) {
    return { ok: false, error: 'Passcode must be 8–128 characters.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
  const record: StoredAuthRecord = { salt, hash };

  try {
    fs.writeFileSync(AUTH_FILE, JSON.stringify(record), { encoding: 'utf8', flag: 'wx' });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'EEXIST') {
      return { ok: false, error: 'Inbox passcode is already claimed.' };
    }
  }

  globalStore.__ukpmClaimedAuth = record;
  return { ok: true };
}

export function verifyInboxPasscode(candidate: string): boolean {
  if (!candidate) return false;

  const envPass = process.env.ADMIN_INBOX_PASSCODE?.trim();
  if (envPass && envPass.length > 0) {
    const a = Buffer.from(candidate, 'utf8');
    const b = Buffer.from(envPass, 'utf8');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  }

  const claimed = loadClaimedAuth();
  if (!claimed) return false;

  const derived = crypto.scryptSync(candidate, claimed.salt, 64);
  const stored = Buffer.from(claimed.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export function issueInboxBearerToken(): string {
  const exp = Date.now() + 1000 * 60 * 60 * 12; // 12h
  const payload = Buffer.from(JSON.stringify({ role: 'inbox_operator', exp })).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyInboxBearerToken(authHeader: string | null): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'inbox_operator' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}
