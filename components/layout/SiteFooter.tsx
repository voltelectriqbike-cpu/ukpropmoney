import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function SiteFooter() {
  return (
    <footer className="relative z-20 border-t border-zinc-200 bg-zinc-900 text-zinc-300">
      <div className="mx-auto max-w-6xl px-6 py-7">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-serif text-lg font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
            >
              <Image
                src={siteConfig.logo}
                alt="UK Prop Money logo"
                width={40}
                height={40}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-md border border-zinc-700 object-cover shrink-0"
              />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="text-xs text-zinc-400">{siteConfig.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-1.5 text-xs sm:grid-cols-3">
            {siteConfig.footerHubLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-zinc-300 transition-colors hover:text-yellow-400 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <address className="not-italic space-y-1 text-xs text-zinc-300 md:text-right">
            <p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-yellow-400 transition-colors hover:text-yellow-300 hover:underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>
            </p>
            <p>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 transition-colors hover:text-yellow-300 hover:underline underline-offset-4"
              >
                WhatsApp: {siteConfig.contact.whatsapp}
              </a>
            </p>
            <p>
              <Link
                href="/inbox"
                className="text-zinc-400 underline-offset-4 hover:text-yellow-400 hover:underline"
              >
                Staff Live Order Inbox
              </Link>
            </p>
          </address>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-zinc-800 pt-4 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
