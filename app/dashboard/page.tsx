'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Package, Wallet, Users, AlertCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { StatCard } from '@/components/dashboard/StatCard';
import { StatusBadge, ChannelBadge } from '@/components/dashboard/StatusBadge';
import { orders, inventory, salesByDay } from '@/data/dashboard';
import { buildWhatsAppUrl, orderFollowUp } from '@/lib/whatsapp';
import { useSession } from '@/hooks/useSession';

export default function DashboardOverview() {
  const { session } = useSession();
  const firstName = session?.name.split(' ')[0] ?? 'there';
  const newOrders = orders.filter(o => o.status === 'new').length;
  const totalRevenue = orders.filter(o => o.status !== 'cancelled').reduce((sum, o) => sum + o.amount, 0);
  const lowStock = inventory.filter(i => i.units <= i.reorderAt).length;
  const maxSales = Math.max(...salesByDay.map(s => s.amount));
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="p-6 lg:p-12 max-w-7xl">
      <PageHeader
        title={session ? `Welcome back, ${firstName}.` : 'Overview'}
        subtitle="Here is a quiet view of how today is moving — orders, stock, and the people you are feeding."
      />

      {/* Stat row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        <StatCard
          label="New orders today"
          value={String(newOrders)}
          change={{ value: '12%', positive: true }}
          icon={<Package className="w-5 h-5" strokeWidth={1.5} />}
          accent="turmeric"
        />
        <StatCard
          label="Revenue this week"
          value={`₹${totalRevenue.toLocaleString('en-IN')}`}
          change={{ value: '8%', positive: true }}
          icon={<Wallet className="w-5 h-5" strokeWidth={1.5} />}
          accent="forest"
        />
        <StatCard
          label="Customers"
          value="186"
          change={{ value: '23 new', positive: true }}
          icon={<Users className="w-5 h-5" strokeWidth={1.5} />}
          accent="earth"
        />
        <StatCard
          label="Low stock alerts"
          value={String(lowStock)}
          change={{ value: 'Check inventory', positive: false }}
          icon={<AlertCircle className="w-5 h-5" strokeWidth={1.5} />}
          accent="turmeric"
        />
      </motion.div>

      <div className="mt-10 grid lg:grid-cols-3 gap-6">
        {/* Sales chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-2 bg-white border border-earth-100 rounded-2xl p-7"
        >
          <div className="flex items-baseline justify-between mb-2">
            <div>
              <h3 className="display-heading text-2xl text-earth-700">Sales this week</h3>
              <p className="text-[12px] tracking-wide text-earth-400 mt-1">Daily revenue, last 7 days</p>
            </div>
            <div className="text-right">
              <div className="display-heading text-3xl text-turmeric-600">₹{salesByDay.reduce((a, b) => a + b.amount, 0).toLocaleString('en-IN')}</div>
              <div className="text-[11px] tracking-widest2 uppercase text-forest-600 mt-1">+18% vs last week</div>
            </div>
          </div>
          <div className="mt-8 flex items-end gap-3 h-56">
            {salesByDay.map((d, i) => {
              const h = (d.amount / maxSales) * 100;
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-3 group">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.9, delay: 0.3 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full bg-gradient-to-t from-turmeric-500 to-turmeric-300 rounded-t-md group-hover:from-turmeric-600 group-hover:to-turmeric-400 transition-colors relative"
                  >
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 left-1/2 -translate-x-1/2 text-[11px] text-earth-700 font-medium whitespace-nowrap">
                      ₹{d.amount.toLocaleString('en-IN')}
                    </div>
                  </motion.div>
                  <div className="text-[11px] tracking-widest2 uppercase text-earth-400">{d.day}</div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Quick actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-earth-700 text-cream-100 rounded-2xl p-7 flex flex-col"
        >
          <h3 className="display-heading text-2xl text-cream-50">Quick actions</h3>
          <p className="text-[12px] tracking-wide text-cream-200/70 mt-1">One tap, one job done.</p>

          <div className="mt-6 space-y-3 flex-1">
            <Link href="/dashboard/offline" className="flex items-center justify-between p-4 rounded-xl bg-cream-200/5 hover:bg-cream-200/10 transition-colors">
              <span className="text-[14px]">📝 Add offline order</span>
              <ArrowRight className="w-4 h-4 text-turmeric-300" />
            </Link>
            <Link href="/dashboard/inventory" className="flex items-center justify-between p-4 rounded-xl bg-cream-200/5 hover:bg-cream-200/10 transition-colors">
              <span className="text-[14px]">📦 Update inventory</span>
              <ArrowRight className="w-4 h-4 text-turmeric-300" />
            </Link>
            <Link href="/dashboard/orders" className="flex items-center justify-between p-4 rounded-xl bg-cream-200/5 hover:bg-cream-200/10 transition-colors">
              <span className="text-[14px]">🚚 Mark orders dispatched</span>
              <ArrowRight className="w-4 h-4 text-turmeric-300" />
            </Link>
            <Link href="/dashboard/customers" className="flex items-center justify-between p-4 rounded-xl bg-cream-200/5 hover:bg-cream-200/10 transition-colors">
              <span className="text-[14px]">📞 Follow up with customers</span>
              <ArrowRight className="w-4 h-4 text-turmeric-300" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Recent orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-10 bg-white border border-earth-100 rounded-2xl overflow-hidden"
      >
        <div className="p-7 flex items-center justify-between border-b border-earth-100">
          <div>
            <h3 className="display-heading text-2xl text-earth-700">Recent orders</h3>
            <p className="text-[12px] tracking-wide text-earth-400 mt-1">Latest 5 across all channels</p>
          </div>
          <Link href="/dashboard/orders" className="text-[12px] tracking-widest2 uppercase text-turmeric-600 hover:text-turmeric-700">
            View all →
          </Link>
        </div>
        <div className="divide-y divide-earth-100">
          {recentOrders.map((o) => (
            <div key={o.id} className="p-5 lg:px-7 flex items-center gap-4 hover:bg-cream-50 transition-colors">
              <div className="hidden sm:block w-16 text-[11px] tracking-widest2 uppercase text-earth-400">{o.id}</div>
              <div className="flex-1 min-w-0">
                <div className="font-serif text-earth-700 text-[15px] truncate">{o.customer}</div>
                <div className="text-[12px] text-earth-500 truncate mt-0.5">{o.product}</div>
              </div>
              <div className="hidden md:block">
                <ChannelBadge channel={o.channel} />
              </div>
              <div className="text-right shrink-0">
                <div className="font-serif text-earth-700">₹{o.amount.toLocaleString('en-IN')}</div>
                <div className="mt-1"><StatusBadge status={o.status} /></div>
              </div>
              {o.channel === 'whatsapp' && (
                <a
                  href={buildWhatsAppUrl(orderFollowUp(o.customer.split(' ')[0], o.id))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:flex items-center justify-center w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                  title="Message on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
