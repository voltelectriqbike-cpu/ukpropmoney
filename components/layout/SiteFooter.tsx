import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-block font-serif text-xl font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
            >
              {siteConfig.name}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              Specialist UK supplier of legally compliant British prop banknotes and camera-ready
              stage currency for cinema, television, theatre, and photography.
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-slate-400">
              Compliance notice: All props carry mandatory non-tender markings in line with the
              Forgery and Counterfeiting Act 1981 and Bank of England reproduction guidelines. Not
              legal tender.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-white">
              Guides &amp; Collections
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerHubLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-emerald-400 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-white">
              London Dispatch Desk
            </h2>
            <address className="not-italic space-y-2 text-sm text-slate-300">
              <p>{siteConfig.contact.dispatchLocation}</p>
              <p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-emerald-400 transition-colors hover:text-emerald-300 hover:underline underline-offset-4"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p className="font-mono text-xs tabular-nums text-slate-300">
                {siteConfig.contact.phone}
              </p>
              <p className="text-xs text-slate-400">{siteConfig.contact.hours}</p>
              <p className="pt-1">
                <Link
                  href="/inbox"
                  className="text-xs font-medium text-slate-300 underline-offset-4 hover:text-emerald-400 hover:underline"
                >
                  Staff Live Order Inbox
                </Link>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Serving {siteConfig.contact.studioAreas}</p>
        </div>
      </div>
    </footer>
  );
}
