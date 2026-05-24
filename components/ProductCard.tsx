'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Product } from '@/data/products';
import { buildWhatsAppUrl, orderMessage } from '@/lib/whatsapp';

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const orderUrl = buildWhatsAppUrl(orderMessage(product.name, product.weight, product.price));

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-cream-100 hover-lift hover:shadow-2xl hover:shadow-earth-900/10 overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden bg-earth-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
          {product.badges.slice(0, 2).map((b) => (
            <span
              key={b}
              className="bg-cream-50/90 backdrop-blur-sm text-earth-700 text-[10px] tracking-widest2 uppercase px-2.5 py-1 rounded-full"
            >
              {b}
            </span>
          ))}
        </div>
        <div className="absolute top-4 right-4 bg-earth-700/90 backdrop-blur-sm text-turmeric-200 text-[10px] tracking-widest2 uppercase px-3 py-1.5 rounded-full">
          {product.curcumin}
        </div>
      </div>

      <div className="p-8">
        <div className="text-[10px] tracking-widest2 uppercase text-turmeric-700 mb-3">
          {product.origin}
        </div>
        <h3 className="display-heading text-2xl lg:text-3xl text-earth-700 leading-tight">
          {product.name}
        </h3>
        <p className="mt-2 italic text-earth-400 text-[14px]">
          {product.tagline}
        </p>
        <p className="mt-5 text-earth-600 text-[14px] leading-relaxed">
          {product.description}
        </p>

        <div className="mt-7 flex items-end justify-between border-t border-earth-200/60 pt-6">
          <div>
            <div className="text-[10px] tracking-widest2 uppercase text-earth-400">{product.weight} pack</div>
            <div className="display-heading text-3xl text-earth-700 mt-1">₹{product.price}</div>
          </div>
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta inline-flex items-center gap-2 bg-forest-700 hover:bg-forest-800 text-cream-50 px-5 py-3 rounded-full text-[12px] tracking-wide transition-all duration-500"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
              <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5 0 1.5 1.1 2.9 1.2 3.1.1.2 2.1 3.3 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4 0-.1-.2-.2-.5-.3M12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.6 1.4 5.1L2 22l5-1.3c1.5.8 3.2 1.3 5 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2" />
            </svg>
            Order
            <span className="transition-transform duration-500 group-hover/cta:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
