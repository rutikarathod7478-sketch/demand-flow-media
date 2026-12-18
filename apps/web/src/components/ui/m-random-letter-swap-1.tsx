'use client';

import Link from 'next/link';
import { NAV_ITEMS } from '@/components/navigation/navItems';
import { RandomLetterSwap } from '@/components/ui/random-letter-swap';

export default function RandomLetterSwapNav() {
  return (
    <nav
      aria-label="DemandFlow Animated Navigation"
      style={{ display: 'flex', gap: '2rem' }}
    >
      {NAV_ITEMS.map((item) => (
        <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
          <RandomLetterSwap
            label={item.label}
            staggerDuration={0.025}
            transition={{ duration: 0.6, type: 'spring' }}
          />
        </Link>
      ))}
    </nav>
  );
}
