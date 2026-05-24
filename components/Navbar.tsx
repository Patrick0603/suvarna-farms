'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { buildWhatsAppUrl, generalEnquiry } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';

const nav = [
  { label: 'Our Story',  href: '/#story' },
  { label: 'Products',   href: '/#products' },
  { label: 'Purity',     href: '/#purity' },
  { label: 'Journal',    href: '/#testimonials' },
  { label: 'Dashboard',  href: '/dashboard' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-cream-50/85 backdrop-blur-md border-b border-earth-100/60'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link href="/" className={cn(scrolled ? 'text-earth-700' : 'text-cream-50')}>
          <Logo mono={!scrolled} />
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                'text-[13px] tracking-wide link-underline transition-colors',
                scrolled ? 'text-earth-600 hover:text-turmeric-600' : 'text-cream-100 hover:text-turmeric-200'
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={buildWhatsAppUrl(generalEnquiry())}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] tracking-wide transition-all duration-500',
              scrolled
                ? 'bg-forest-700 text-cream-50 hover:bg-forest-800'
                : 'bg-cream-50 text-forest-700 hover:bg-turmeric-100'
            )}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
              <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5 0 1.5 1.1 2.9 1.2 3.1.1.2 2.1 3.3 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4 0-.1-.2-.2-.5-.3M12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.6 1.4 5.1L2 22l5-1.3c1.5.8 3.2 1.3 5 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2" />
            </svg>
            Order on WhatsApp
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={cn('lg:hidden p-2', scrolled ? 'text-earth-700' : 'text-cream-50')}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-cream-50 border-t border-earth-100/60">
          <div className="px-6 py-6 space-y-4">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block text-earth-700 text-base py-2"
              >
                {n.label}
              </Link>
            ))}
            <a
              href={buildWhatsAppUrl(generalEnquiry())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-forest-700 text-cream-50 text-sm w-full justify-center"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
