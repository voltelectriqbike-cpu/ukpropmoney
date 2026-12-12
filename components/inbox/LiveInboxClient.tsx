'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Lock, Mail, RefreshCw, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import type { InboxMessage } from '@/lib/inbox-store';

type AuthMode = 'loading' | 'env' | 'locked' | 'claim_required';

function formatTimestamp(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function LiveInboxClient() {
  const [authMode, setAuthMode] = useState<AuthMode>('loading');
  const [token, setToken] = useState<string | null>(null);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [smtpConfigured, setSmtpConfigured] = useState(false);
  const [recipientEmail, setRecipientEmail] = useState('order@ukpropmoney.com');
  const [streamConnected, setStreamConnected] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/inbox/auth')
      .then((res) => res.json())
      .then((data: { mode?: AuthMode }) => {
        if (active && data.mode) {
          setAuthMode(data.mode);
        }
      })
      .catch(() => {
        if (active) setAuthMode('locked');
      });
    return () => {
      active = false;
    };
  }, []);

  const fetchInbox = useCallback(async (authToken: string) => {
    const res = await fetch('/api/inbox', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.status === 401) {
      setToken(null);
      return;
    }
    if (!res.ok) return;
    const data = (await res.json()) as {
      messages: InboxMessage[];
      smtpConfigured: boolean;
      recipientEmail: string;
    };
    setMessages(data.messages);
    setSmtpConfigured(data.smtpConfigured);
    setRecipientEmail(data.recipientEmail);
    setSelectedId((prev) => prev ?? data.messages[0]?.id ?? null);
  }, []);

  useEffect(() => {
    if (!token) return;

    const controller = new AbortController();

    fetch('/api/inbox', {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    })
      .then((res) => {
        if (res.status === 401) {
          setToken(null);
          return null;
        }
        return res.ok ? res.json() : null;
      })
      .then(
        (
          data: {
            messages: InboxMessage[];
            smtpConfigured: boolean;
            recipientEmail: string;
          } | null
        ) => {
          if (!data) return;
          setMessages(data.messages);
          setSmtpConfigured(data.smtpConfigured);
          setRecipientEmail(data.recipientEmail);
          setSelectedId((prev) => prev ?? data.messages[0]?.id ?? null);
        }
      )
      .catch(() => {
        // ignore abort
      });

    async function connectStream() {
      try {
        const res = await fetch('/api/inbox/stream', {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        if (!res.ok || !res.body) {
          setStreamConnected(false);
          return;
        }
        setStreamConnected(true);
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const frames = buffer.split('\n\n');
          buffer = frames.pop() ?? '';

          for (const frame of frames) {
            const lines = frame.split('\n');
            let eventType = 'message';
            let dataPayload = '';
            for (const line of lines) {
              if (line.startsWith('event:')) {
                eventType = line.slice(6).trim();
              } else if (line.startsWith('data:')) {
                dataPayload += line.slice(5).trim();
              }
            }
            if (eventType === 'new_email' && dataPayload) {
              try {
                const incoming = JSON.parse(dataPayload) as InboxMessage;
                setMessages((prev) => {
                  if (prev.some((m) => m.id === incoming.id)) return prev;
                  return [incoming, ...prev];
                });
                setSelectedId((prev) => prev ?? incoming.id);
              } catch {
                // ignore malformed frame
              }
            }
          }
        }
      } catch {
        setStreamConnected(false);
      }
    }

    connectStream();

    return () => {
      controller.abort();
      setStreamConnected(false);
    };
  }, [token, fetchInbox]);

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    setAuthSubmitting(true);
    try {
      const action = authMode === 'claim_required' ? 'claim' : 'login';
      const res = await fetch('/api/inbox/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, passcode }),
      });
      const data = (await res.json()) as { token?: string; error?: string; mode?: AuthMode };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
      } else {
        setToken(data.token);
        if (data.mode) setAuthMode(data.mode);
        setPasscode('');
      }
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleSelectMessage(msg: InboxMessage) {
    setSelectedId(msg.id);
    if (!msg.read && token) {
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, read: true } : m)));
      await fetch('/api/inbox', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: msg.id }),
      });
    }
  }

  if (authMode === 'loading') {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center text-sm text-zinc-600">
        Checking order inbox status...
      </div>
    );
  }

  if (!token) {
    const isClaim = authMode === 'claim_required';
    return (
      <div className="mx-auto max-w-md rounded-xl border border-zinc-200 bg-white p-8">
        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-yellow-700" aria-hidden="true" />
          <h2 className="font-serif text-xl font-bold text-zinc-900">
            {isClaim ? 'Create Order Inbox Passcode' : 'Unlock Order Inbox'}
          </h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          {isClaim
            ? 'Set an operator passcode (minimum 8 characters) to protect customer enquiries sent to order@ukpropmoney.com.'
            : 'Enter your operator passcode to view incoming orders and live form dispatches.'}
        </p>

        <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
          {authError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900"
            >
              {authError}
            </div>
          )}
          <div>
            <label htmlFor="inbox-passcode" className="block text-sm font-semibold text-zinc-900">
              {isClaim ? 'New Passcode (8+ characters)' : 'Inbox Passcode'}
            </label>
            <input
              id="inbox-passcode"
              type="password"
              required
              minLength={isClaim ? 8 : 1}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode"
              className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:border-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-700/20"
            />
          </div>
          <button
            type="submit"
            disabled={authSubmitting}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-yellow-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-yellow-800 disabled:opacity-60"
          >
            {authSubmitting
              ? 'Verifying...'
              : isClaim
                ? 'Save Passcode & Open Inbox'
                : 'Unlock Live Inbox'}
          </button>
        </form>
      </div>
    );
  }

  const selectedMessage = messages.find((m) => m.id === selectedId) ?? messages[0] ?? null;

  return (
    <div className="space-y-6">
      {/* Status & Controls Strip */}
      <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-700">
          <span className="font-semibold text-zinc-900">Inbox: {recipientEmail}</span>
          <span aria-hidden="true">·</span>
          <span>{streamConnected ? 'Instant live feed active' : 'Reconnecting live feed'}</span>
          <span aria-hidden="true">·</span>
          <span>
            {smtpConfigured
              ? 'Zoho Mail SMTP active'
              : 'Zoho SMTP awaiting ZOHO_SMTP_PASS secret'}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => fetchInbox(token)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={() => setToken(null)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center">
          <Mail className="mx-auto h-10 w-10 text-zinc-300" aria-hidden="true" />
          <h2 className="mt-4 font-serif text-xl font-bold text-zinc-900">
            Waiting for incoming form submissions
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">
            Submit an enquiry on the Contact page or submit an order directly from your Shopping
            Bag. Emails to {recipientEmail} appear here instantaneously.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-yellow-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-yellow-800"
          >
            Send Test Enquiry
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Message List */}
          <div className="lg:col-span-5 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            <div className="border-b border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-semibold text-zinc-700">
              Received Messages ({messages.length})
            </div>
            <ul className="max-h-[560px] divide-y divide-zinc-200 overflow-y-auto">
              {messages.map((msg) => {
                const isSelected = selectedMessage?.id === msg.id;
                return (
                  <li key={msg.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectMessage(msg)}
                      className={`w-full px-4 py-4 text-left transition-colors ${
                        isSelected ? 'bg-yellow-50/70' : 'hover:bg-zinc-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-zinc-900">
                          {msg.fromName}
                          {!msg.read && (
                            <span className="ml-2 font-medium text-yellow-800">· New</span>
                          )}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                          {msg.referenceId}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs font-medium text-zinc-800">
                        {msg.subject}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-500">
                        <span>{msg.fromEmail}</span>
                        <span>{formatTimestamp(msg.createdAt)}</span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Selected Email Detail Pane */}
          <div className="lg:col-span-7 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
            {selectedMessage && (
              <div className="space-y-6">
                <div className="border-b border-zinc-200 pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                    <span className="font-mono tabular-nums text-yellow-800">
                      {selectedMessage.referenceId}
                    </span>
                    <span>{formatTimestamp(selectedMessage.createdAt)}</span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-bold text-zinc-900">
                    {selectedMessage.subject}
                  </h2>

                  <dl className="mt-4 grid gap-2 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-zinc-500">From</dt>
                      <dd className="font-semibold text-zinc-900">
                        {selectedMessage.fromName} ({selectedMessage.fromEmail})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-zinc-500">To</dt>
                      <dd className="font-semibold text-zinc-900">{selectedMessage.to}</dd>
                    </div>
                    <div>
                      <dt className="text-zinc-500">Telephone</dt>
                      <dd className="font-mono tabular-nums text-zinc-800">
                        {selectedMessage.phone || 'Not provided'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-zinc-500">Production / Pack Tier</dt>
                      <dd className="text-zinc-800">
                        {selectedMessage.productionName || 'Independent'} · {selectedMessage.packTier}
                      </dd>
                    </div>
                    {selectedMessage.deliveryLabel && (
                      <div>
                        <dt className="text-zinc-500">Delivery Option &amp; Fee</dt>
                        <dd className="font-semibold text-yellow-900">
                          {selectedMessage.deliveryLabel}
                        </dd>
                      </div>
                    )}
                    {selectedMessage.paymentLabel && (
                      <div>
                        <dt className="text-zinc-500">Payment Method</dt>
                        <dd className="font-semibold text-zinc-900">
                          {selectedMessage.paymentLabel}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                {/* Zoho Delivery Status */}
                <div className="flex items-start gap-2.5 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs text-zinc-700">
                  {selectedMessage.smtpStatus === 'sent' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
                  ) : selectedMessage.smtpStatus === 'awaiting_zoho_password' ? (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                  )}
                  <span>{selectedMessage.smtpNote}</span>
                </div>

                {/* Email Body */}
                <div className="rounded-lg border border-zinc-200 bg-white p-5 text-sm leading-relaxed whitespace-pre-wrap text-zinc-800">
                  {selectedMessage.bodyText}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${encodeURIComponent(selectedMessage.fromEmail)}?subject=${encodeURIComponent(
                      `Re: ${selectedMessage.subject}`
                    )}`}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-yellow-700 px-5 py-2 text-xs font-semibold text-white hover:bg-yellow-800"
                  >
                    Reply to {selectedMessage.fromName}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
