'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { buildWhatsAppUrl, generalEnquiry } from '@/lib/whatsapp';

export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-earth-700">
      {/* Background image */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero.jpg"
          alt="Fresh turmeric roots and golden powder"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-earth-700/70 via-earth-700/40 to-earth-700/90" />
        <div className="absolute inset-0 grain" />
      </motion.div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col justify-end pb-24 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-turmeric-300" />
          <span className="text-turmeric-200 text-[11px] tracking-widest2 uppercase">
            Erode · Tamil Nadu · Harvest 2026
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="display-heading text-cream-50 text-5xl sm:text-6xl lg:text-8xl max-w-5xl"
        >
          Pure turmeric,<br />
          <span className="italic text-turmeric-200">from our soil</span><br />
          to your kitchen.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-cream-100/85 text-base lg:text-lg leading-relaxed"
        >
          Three generations of one family, one small farm, one rhizome at a time.
          Stone-ground, sun-cured, never adulterated — delivered with the warmth of
          a hand-written note.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={buildWhatsAppUrl(generalEnquiry())}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-turmeric-400 hover:bg-turmeric-300 text-earth-700 px-7 py-4 rounded-full text-[14px] font-medium tracking-wide transition-all duration-500"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
              <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5 0 1.5 1.1 2.9 1.2 3.1.1.2 2.1 3.3 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4 0-.1-.2-.2-.5-.3M12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.6 1.4 5.1L2 22l5-1.3c1.5.8 3.2 1.3 5 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2" />
            </svg>
            Order on WhatsApp
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </a>
          <Link
            href="#products"
            className="inline-flex items-center gap-2 text-cream-50 hover:text-turmeric-200 px-5 py-4 rounded-full text-[14px] tracking-wide border border-cream-50/30 hover:border-turmeric-200/60 transition-all duration-500"
          >
            Explore our harvest
          </Link>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="hidden md:flex absolute bottom-10 right-6 lg:right-10 items-center gap-10 text-cream-100/90"
        >
          {[
            { v: '37', l: 'years on this soil' },
            { v: '7%', l: 'curcumin (Lakadong)' },
            { v: '0', l: 'additives, ever' },
          ].map((s, i) => (
            <div key={i} className="text-right">
              <div className="display-heading text-3xl text-turmeric-200">{s.v}</div>
              <div className="text-[10px] tracking-widest2 uppercase mt-1 opacity-70">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream-100/60 text-[10px] tracking-widest2 uppercase flex flex-col items-center gap-2"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="h-8 w-px bg-cream-100/40"
        />
      </motion.div>
    </section>
  );
}
