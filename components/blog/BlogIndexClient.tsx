'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { HubPageData } from '@/lib/prop-data';

type BlogFilter = 'all' | 'collections' | 'production' | 'legal-pricing';

interface BlogPostItem {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  readTime: string;
  updatedAt: string;
  heroImage: HubPageData['heroImage'];
  heroAlt: string;
  filterKey: Exclude<BlogFilter, 'all'>;
}

const FILTER_TABS: { id: BlogFilter; label: string }[] = [
  { id: 'all', label: 'All Guides' },
  { id: 'collections', label: 'Banknotes & Bespoke' },
  { id: 'production', label: 'Film & Optics' },
  { id: 'legal-pricing', label: 'Legal & Pricing' },
];

export function BlogIndexClient({ posts }: { posts: BlogPostItem[] }) {
  const [activeFilter, setActiveFilter] = useState<BlogFilter>('all');

  const visiblePosts =
    activeFilter === 'all' ? posts : posts.filter((post) => post.filterKey === activeFilter);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter production blog guides"
        className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-1"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = tab.id === activeFilter;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(tab.id)}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-white text-zinc-900 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visiblePosts.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <Link href={`/${post.slug}`} className="block overflow-hidden bg-zinc-100">
              <Image
                src={post.heroImage}
                alt={post.heroAlt}
                width={640}
                height={420}
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs text-zinc-500">
                  <span>{post.kicker.split('·')[0].trim()}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{post.readTime}</span>
                  <span aria-hidden="true"> · </span>
                  <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                </p>

                <h2 className="mt-2 font-serif text-xl font-bold leading-snug text-zinc-900">
                  <Link href={`/${post.slug}`} className="hover:text-yellow-800">
                    {post.metaTitle}
                  </Link>
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  {post.metaDescription}
                </p>
              </div>

              <div className="mt-5 border-t border-zinc-100 pt-4">
                <Link
                  href={`/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-800 hover:underline underline-offset-4"
                >
                  <span>Read Production Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
