'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function Story() {
  return (
    <section id="story" className="relative py-28 lg:py-40 bg-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/images/farmer-hands.jpg"
                alt="A farmer's hands holding fresh turmeric rhizomes"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative quote card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="absolute -bottom-10 -right-4 lg:-right-12 max-w-xs bg-earth-700 text-cream-100 p-8 shadow-2xl shadow-earth-900/20"
            >
              <div className="text-turmeric-300 text-3xl font-serif leading-none">"</div>
              <p className="mt-3 text-[14px] leading-relaxed">
                My father taught me: the soil remembers everyone who has tended it. Treat it well and it returns the favor — in color, in aroma, in healing.
              </p>
              <div className="mt-5 text-[10px] tracking-widest2 uppercase text-turmeric-200">
                Murugan R. · Third-generation farmer
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-turmeric-500" />
              <span className="text-turmeric-600 text-[11px] tracking-widest2 uppercase">
                Our Story
              </span>
            </div>

            <h2 className="display-heading text-4xl lg:text-6xl text-earth-700 max-w-xl">
              A single family.<br />
              <span className="italic text-turmeric-600">A single soil.</span><br />
              A single promise.
            </h2>

            <div className="mt-10 space-y-6 max-w-xl text-earth-600 leading-relaxed text-[15px]">
              <p>
                Suvarna means <em className="text-turmeric-700">"gold"</em> in Sanskrit — and gold is what we grow.
                Our farm sits in the red-loam belt of Erode, where the soil has carried turmeric for over a century.
              </p>
              <p>
                We do things the slow way. We harvest by hand in late winter, cure the rhizomes for two
                weeks under the sun, and grind them on the same stone wheels my grandfather used.
                Nothing is rushed. Nothing is added. Nothing is hidden.
              </p>
              <p>
                Every order is packed by someone in our family. Every customer becomes part of our extended one.
              </p>
            </div>

            {/* Metrics */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-earth-100 pt-10">
              {[
                { v: '3', l: 'Generations' },
                { v: '12 acres', l: 'Family farm' },
                { v: '14 days', l: 'Sun-curing' },
              ].map((m, i) => (
                <div key={i}>
                  <div className="display-heading text-3xl text-turmeric-600">{m.v}</div>
                  <div className="text-[11px] tracking-widest2 uppercase text-earth-400 mt-2">{m.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
