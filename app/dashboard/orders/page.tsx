'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MessageCircle, Phone, Filter } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { StatusBadge, ChannelBadge } from '@/components/dashboard/StatusBadge';
import { orders, OrderStatus } from '@/data/dashboard';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';

const filters: { key: 'all' | OrderStatus; label: string }[] = [
  { key: 'all',              label: 'All' },
  { key: 'new',              label: 'New' },
  { key: 'packed',           label: 'Packed' },
  { key: 'out-for-delivery', label: 'Dispatched' },
  { key: 'delivered',        label: 'Delivered' },
];

export default function OrdersPage() {
  const [filter, setFilter] = useState<'all' | OrderStatus>('all');
  const [q, setQ] = useState('');

  const filtered = orders.filter((o) => {
    const matchesFilter = filter === 'all' || o.status === filter;
    const matchesQ = !q || `${o.customer} ${o.id} ${o.product}`.toLowerCase().includes(q.toLowerCase());
    return matchesFilter && matchesQ;
  });

  return (
    <div className="p-6 lg:p-12 max-w-7xl">
      <PageHeader
        title="Orders"
        subtitle="Every order, in one calm list. Tap a customer to message them on WhatsApp."
      />

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter className="w-4 h-4 text-earth-400 shrink-0" />
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                'px-4 py-2 rounded-full text-[12px] tracking-wide whitespace-nowrap transition-all',
                filter === f.key
                  ? 'bg-earth-700 text-cream-50'
                  : 'bg-cream-100 text-earth-500 hover:bg-earth-100'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-earth-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, ID, product..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full border border-earth-200 bg-white text-[14px] text-earth-700 placeholder:text-earth-400 focus:outline-none focus:border-turmeric-500 focus:ring-1 focus:ring-turmeric-500"
          />
        </div>
      </div>

      {/* Orders table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white border border-earth-100 rounded-2xl overflow-hidden"
      >
        <div className="hidden md:grid grid-cols-12 px-6 py-4 bg-cream-100 text-[10px] tracking-widest2 uppercase text-earth-500 border-b border-earth-100">
          <div className="col-span-1">Order</div>
          <div className="col-span-3">Customer</div>
          <div className="col-span-3">Product</div>
          <div className="col-span-1">Channel</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-1 text-right">Amount</div>
          <div className="col-span-1 text-right">Action</div>
        </div>
        <div className="divide-y divide-earth-100">
          {filtered.length === 0 && (
            <div className="p-12 text-center text-earth-400 text-[14px]">
              No orders match this filter.
            </div>
          )}
          {filtered.map((o) => (
            <div key={o.id} className="grid grid-cols-2 md:grid-cols-12 gap-3 px-6 py-5 items-center hover:bg-cream-50 transition-colors">
              <div className="md:col-span-1 text-[11px] tracking-widest2 uppercase text-earth-400">
                {o.id}
              </div>
              <div className="md:col-span-3 col-span-2">
                <div className="font-serif text-earth-700 text-[15px]">{o.customer}</div>
                <div className="text-[12px] text-earth-400 mt-0.5">{o.phone} · {o.location}</div>
              </div>
              <div className="md:col-span-3 text-[13px] text-earth-600">
                {o.product}
                <div className="text-[11px] text-earth-400 mt-0.5">Qty: {o.qty} · {o.date}</div>
              </div>
              <div className="md:col-span-1">
                <ChannelBadge channel={o.channel} />
              </div>
              <div className="md:col-span-2">
                <StatusBadge status={o.status} />
                {!o.paid && o.status !== 'cancelled' && (
                  <div className="text-[10px] text-amber-700 mt-1 tracking-widest2 uppercase">Unpaid</div>
                )}
              </div>
              <div className="md:col-span-1 md:text-right font-serif text-earth-700">
                ₹{o.amount.toLocaleString('en-IN')}
              </div>
              <div className="md:col-span-1 flex md:justify-end gap-2">
                <a
                  href={buildWhatsAppUrl(`Hi ${o.customer.split(' ')[0]}, this is Murugan from Suvarna Farms regarding order ${o.id}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 flex items-center justify-center transition-colors"
                  title="WhatsApp customer"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${o.phone.replace(/\s/g, '')}`}
                  className="w-9 h-9 rounded-full bg-cream-100 text-earth-600 hover:bg-earth-100 flex items-center justify-center transition-colors"
                  title="Call customer"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
