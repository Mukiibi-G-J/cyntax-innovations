'use client';

import { useEffect, useState } from 'react';
import Icon from './ui/Icon';
import { site } from '@/lib/site';

/** Small "back to top" button that appears after scrolling down a screen or so. */
export default function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      className={`fixed right-4 z-40 inline-flex size-11 items-center justify-center rounded-xl bg-navy text-white shadow-[0_8px_24px_-6px_rgb(15_43_91/0.5)] ring-2 ring-white transition-[opacity,transform,background-color] duration-200 hover:bg-navy-700 sm:right-6 ${
        site.whatsapp ? 'bottom-22 sm:bottom-24' : 'bottom-4 sm:bottom-6'
      } ${shown ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}
    >
      <Icon name="arrowRight" className="size-5 -rotate-90" strokeWidth={2} />
    </button>
  );
}
