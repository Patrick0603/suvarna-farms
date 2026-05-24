'use client';

import { motion } from 'framer-motion';
import { testimonials } from '@/data/testimonials';
import { Star } from 'lucide-react';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 lg:py-40 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-turmeric-500" />
            <span className="text-turmeric-600 text-[11px] tracking-widest2 uppercase">
              From Our Kitchens
            </span>
          </div>
          <h2 className="display-heading text-4xl lg:text-6xl text-earth-700">
            Words from the<br />
            <span className="italic text-turmeric-600">people we feed.</span>
          </h2>
        </motion.div>

        <div className="mt-16 lg:mt-20 grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="bg-cream-100 p-10 hover-lift hover:shadow-xl hover:shadow-earth-900/5"
            >
              <div className="flex gap-1 text-turmeric-500 mb-6">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-earth-600 leading-relaxed text-[15px] italic">
                "{t.quote}"
              </p>
              <div className="mt-8 pt-6 border-t border-earth-200/60">
                <div className="font-serif text-earth-700">{t.name}</div>
                <div className="text-[10px] tracking-widest2 uppercase text-earth-400 mt-1">
                  {t.location}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
