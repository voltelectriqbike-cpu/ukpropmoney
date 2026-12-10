import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HUB_PAGES } from '@/lib/prop-data';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 lg:py-28">
      <p className="font-mono text-sm font-medium tabular-nums text-emerald-800">
        404 · Page Not Found
      </p>
      <h1
        className="mt-3 font-serif font-bold tracking-tight text-slate-900"
        style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', lineHeight: 1.15, textWrap: 'balance' }}
      >
        We could not locate that UK prop money page
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
        The link may have moved or been mistyped. Return to our UK prop money catalogue or jump
        directly to one of our core production guides below.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
        >
          <span>Back to Homepage</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
        >
          Contact Studio Desk
        </Link>
      </div>

      <div className="mt-14 border-t border-slate-200 pt-10">
        <h2 className="font-serif text-xl font-bold text-slate-900">
          Popular UK Prop Money Pages
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {HUB_PAGES.map((hub) => (
            <li key={hub.slug}>
              <Link
                href={`/${hub.slug}`}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-800 transition-colors hover:border-emerald-700 hover:text-emerald-800"
              >
                <span>{hub.metaTitle}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
