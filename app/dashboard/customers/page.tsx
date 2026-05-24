'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MessageCircle, Phone, Crown } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { ChannelBadge } from '@/components/dashboard/StatusBadge';
import { customers } from '@/data/dashboard';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export default function CustomersPage() {
  const [q, setQ] = useState('');
  const filtered = customers
    .filter((c) => !q || `${c.name} ${c.phone} ${c.location}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => b.lifetime - a.lifetime);

  return (
    <div className="p-6 lg:p-12 max-w-7xl">
      <PageHeader
        title="Customers"
        subtitle="The people who keep our farm running. Sorted by lifetime spend, so you remember your champions."
      />

      <div className="relative w-full lg:w-96 mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-earth-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name, phone, city..."
          className="w-full pl-11 pr-4 py-2.5 rounded-full border border-earth-200 bg-white text-[14px] text-earth-700 placeholder:text-earth-400 focus:outline-none focus:border-turmeric-500 focus:ring-1 focus:ring-turmeric-500"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-5"
      >
        {filtered.map((c, i) => {
          const isVip = c.lifetime >= 7000;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="bg-white border border-earth-100 rounded-2xl p-7 hover-lift hover:shadow-lg hover:shadow-earth-900/5"
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="display-heading text-2xl text-earth-700">{c.name}</h3>
                    {isVip && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-turmeric-100 text-turmeric-700 text-[10px] tracking-widest2 uppercase">
                        <Crown className="w-3 h-3" /> VIP
                      </span>
                    )}
                  </div>
                  <div className="text-[12px] text-earth-400 mt-1">{c.location} · {c.phone}</div>
                </div>
                <ChannelBadge channel={c.channel} />
              </div>

              <div className="grid grid-cols-3 gap-3 py-5 border-y border-earth-100">
                <div>
                  <div className="text-[10px] tracking-widest2 uppercase text-earth-400">Orders</div>
                  <div className="font-serif text-earth-700 text-xl mt-1">{c.orders}</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-widest2 uppercase text-earth-400">Lifetime</div>
                  <div className="font-serif text-turmeric-600 text-xl mt-1">₹{c.lifetime.toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-widest2 uppercase text-earth-400">Last order</div>
                  <div className="font-serif text-earth-700 text-xs mt-1.5">{c.lastOrder}</div>
                </div>
              </div>

              <div className="mt-5 flex gap-2">
                <a
                  href={buildWhatsAppUrl(`Namaste ${c.name.split(' ')[0]} 🙏, this is Murugan from Suvarna Farms. Wanted to check in on you.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-full text-[12px] tracking-wide transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${c.phone.replace(/\s/g, '')}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-cream-100 hover:bg-earth-100 text-earth-700 px-4 py-2.5 rounded-full text-[12px] tracking-wide transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call
                </a>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
