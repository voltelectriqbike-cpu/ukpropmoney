import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { MobileNav } from './MobileNav';
import { CartBagButton } from '@/components/shop/CartDrawer';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        <Link
          href="/"
          className="font-serif text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
        >
          {siteConfig.name}
        </Link>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {siteConfig.mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 underline-offset-4 transition-colors hover:text-emerald-800 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <CartBagButton />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
