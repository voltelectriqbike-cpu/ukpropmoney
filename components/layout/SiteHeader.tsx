import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { HeaderNavLinks } from './HeaderNavLinks';
import { MobileNav } from './MobileNav';
import { CartBagButton } from '@/components/shop/CartDrawer';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-900/95 backdrop-blur-sm">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3">
        <Link
          href="/"
          className="inline-flex items-center gap-3 font-serif text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
        >
          <Image
            src={siteConfig.logo}
            alt="UK Prop Money logo"
            width={40}
            height={40}
            priority
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-md border border-zinc-700 object-cover shrink-0"
          />
          <span>{siteConfig.name}</span>
        </Link>

        <HeaderNavLinks />

        <div className="flex items-center gap-3 shrink-0">
          <CartBagButton />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
