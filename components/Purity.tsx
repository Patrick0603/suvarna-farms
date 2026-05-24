'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sun, Sprout, Award, Leaf } from 'lucide-react';

const pillars = [
  {
    icon: Sprout,
    title: 'Grown by hand',
    body: 'Harvested manually in late winter to preserve the integrity of every rhizome — no machinery damage, no bruising.',
  },
  {
    icon: Sun,
    title: 'Sun-cured 14 days',
    body: 'Slowly dehydrated under the Tamil Nadu sun. We never use forced-air curing, which strips volatile oils.',
  },
  {
    icon: Leaf,
    title: 'Stone ground',
    body: 'Milled on traditional granite stone wheels. Lower temperature means more curcumin, more aroma.',
  },
  {
    icon: Award,
    title: 'Lab tested every batch',
    body: 'Independent curcumin testing and heavy-metal screening. We share the report with every wholesale enquiry.',
  },
];

export function Purity() {
  return (
    <section id="purity" className="relative py-28 lg:py-40 bg-earth-700 text-cream-100 overflow-hidden">
      <Image
        src="/images/farm-landscape.jpg"
        alt=""
        fill
        className="object-cover opacity-25"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-earth-700/85 via-earth-700/90 to-earth-700" />
      <div className="absolute inset-0 grain" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-turmeric-300" />
            <span className="text-turmeric-200 text-[11px] tracking-widest2 uppercase">
              Purity Promise
            </span>
          </div>
          <h2 className="display-heading text-4xl lg:text-6xl text-cream-50">
            Four standards.<br />
            <span className="italic text-turmeric-200">Never compromised.</span>
          </h2>
          <p className="mt-6 text-cream-200/80 leading-relaxed text-[15px] max-w-xl">
            India\'s turmeric market is rife with adulteration — lead chromate, rice flour, even chalk.
            We pledge our name against every gram we ship.
          </p>
        </motion.div>

        <div className="mt-16 lg:mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-cream-200/10">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-earth-700 p-10 hover:bg-earth-600/40 transition-colors duration-700"
            >
              <p.icon className="w-7 h-7 text-turmeric-300" strokeWidth={1.25} />
              <h3 className="display-heading text-2xl text-cream-50 mt-6">
                {p.title}
              </h3>
              <p className="mt-3 text-cream-200/70 text-[14px] leading-relaxed">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom assurance bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-cream-100/60 text-[11px] tracking-widest2 uppercase"
        >
          <span>FSSAI Licensed</span>
          <span className="text-turmeric-300">·</span>
          <span>Pesticide-free since 1987</span>
          <span className="text-turmeric-300">·</span>
          <span>Single-origin · Erode TN</span>
          <span className="text-turmeric-300">·</span>
          <span>Direct from the farmer</span>
        </motion.div>
      </div>
    </section>
  );
}
