'use client';

import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import { buildWhatsAppUrl, generalEnquiry, PHONE_DISPLAY, BRAND_EMAIL } from '@/lib/whatsapp';

export function Contact() {
  const channels = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      desc: 'Fastest. The farmer himself replies — usually within an hour.',
      href: buildWhatsAppUrl(generalEnquiry()),
      cta: 'Open WhatsApp',
      featured: true,
    },
    {
      icon: Phone,
      label: 'Phone',
      desc: 'Prefer voice? Call us between 9 AM and 7 PM, every day.',
      href: `tel:${PHONE_DISPLAY.replace(/\s/g, '')}`,
      cta: PHONE_DISPLAY,
    },
    {
      icon: Mail,
      label: 'Email',
      desc: 'For wholesale enquiries, lab reports, and partnership requests.',
      href: `mailto:${BRAND_EMAIL}`,
      cta: BRAND_EMAIL,
    },
  ];

  return (
    <section id="contact" className="py-28 lg:py-40 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-turmeric-500" />
              <span className="text-turmeric-600 text-[11px] tracking-widest2 uppercase">
                Get in touch
              </span>
            </div>
            <h2 className="display-heading text-4xl lg:text-6xl text-earth-700">
              We answer<br />
              <span className="italic text-turmeric-600">every message.</span>
            </h2>
            <p className="mt-6 text-earth-600 leading-relaxed text-[15px] max-w-md">
              No call centres, no chatbots — just our family on the other end. Most orders are confirmed and
              dispatched the same day.
            </p>
            <div className="mt-10 flex items-start gap-4 text-earth-600 text-[14px]">
              <MapPin className="w-5 h-5 text-turmeric-600 mt-0.5 shrink-0" />
              <div>
                <div className="font-serif text-earth-700">Suvarna Farms</div>
                <div className="text-earth-500 mt-1 leading-relaxed">
                  Kavindapadi Road, Erode 638001<br />
                  Tamil Nadu, India
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-4">
            {channels.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.label !== 'Phone' ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className={`group flex items-center gap-8 p-8 lg:p-10 hover-lift transition-all duration-500 ${
                  c.featured
                    ? 'bg-forest-700 text-cream-50 hover:bg-forest-800'
                    : 'bg-cream-50 text-earth-700 hover:bg-cream-100 border border-earth-100'
                }`}
              >
                <c.icon
                  className={`w-8 h-8 shrink-0 ${c.featured ? 'text-turmeric-300' : 'text-turmeric-600'}`}
                  strokeWidth={1.25}
                />
                <div className="flex-1">
                  <div className={`text-[10px] tracking-widest2 uppercase mb-2 ${
                    c.featured ? 'text-turmeric-200' : 'text-earth-400'
                  }`}>
                    {c.label}
                  </div>
                  <div className="display-heading text-2xl lg:text-3xl mb-2">
                    {c.cta}
                  </div>
                  <p className={`text-[14px] leading-relaxed ${
                    c.featured ? 'text-cream-100/80' : 'text-earth-500'
                  }`}>
                    {c.desc}
                  </p>
                </div>
                <span className="text-2xl transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
