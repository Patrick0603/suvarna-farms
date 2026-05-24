'use client';

import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from './ProductCard';

export function Products() {
  return (
    <section id="products" className="relative py-28 lg:py-40 bg-cream-100">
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
              The Harvest
            </span>
          </div>
          <h2 className="display-heading text-4xl lg:text-6xl text-earth-700">
            Three expressions of one root.
          </h2>
          <p className="mt-6 text-earth-600 leading-relaxed text-[15px] max-w-xl">
            Whether you cook with it daily, brew it as medicine, or seek out the rarest variety on earth —
            there is a Suvarna for your kitchen.
          </p>
        </motion.div>

        <div className="mt-16 lg:mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
