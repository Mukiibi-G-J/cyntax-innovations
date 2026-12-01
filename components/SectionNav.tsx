'use client';

import { useEffect, useState } from 'react';

export type SectionNavItem = { id: string; label: string };

/**
 * Sticky in-page tabs under the site header for long detail pages.
 * Highlights the section currently in view. Each target section needs `scroll-mt-36`
 * so a jump lands below both the header and this bar.
 */
export default function SectionNav({ items, label = 'On this page' }: { items: SectionNavItem[]; label?: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // A section counts as current once it reaches the band just below the sticky bars.
      { rootMargin: '-140px 0px -55% 0px' },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="sticky top-18 z-40 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ul className="-mx-1 flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const current = item.id === active;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={current ? 'true' : undefined}
                  className={`relative inline-flex h-12 items-center px-3 text-small font-semibold transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors ${
                    current ? 'text-navy after:bg-signal' : 'text-steel after:bg-transparent hover:text-navy'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
