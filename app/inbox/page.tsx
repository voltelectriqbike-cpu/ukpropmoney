import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { LiveInboxClient } from '@/components/inbox/LiveInboxClient';

export const metadata: Metadata = {
  title: 'Live Order Inbox',
  description: 'Protected real-time order and enquiry inbox for order@ukpropmoney.com.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function InboxPage() {
  return (
    <>
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <li>
                <Link href="/" className="transition-colors hover:text-emerald-800 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="text-slate-900">
                Live Order Inbox
              </li>
            </ol>
          </nav>

          <h1
            className="font-serif font-bold tracking-tight text-slate-900"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', lineHeight: 1.15 }}
          >
            Live Order Inbox (order@ukpropmoney.com)
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Incoming contact enquiries and shopping bag orders arrive here instantaneously and
            dispatch via Zoho Mail SMTP.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
        <LiveInboxClient />
      </section>
    </>
  );
}
