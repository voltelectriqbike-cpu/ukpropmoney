'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';

export function HeaderNavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
      {siteConfig.mainNav.map((item) => {
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`text-sm font-medium underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400 ${
              isActive
                ? 'text-yellow-400 underline'
                : 'text-zinc-200 hover:text-yellow-400 hover:underline'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
