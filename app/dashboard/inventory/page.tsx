'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Plus, Minus, Boxes } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { inventory as initial } from '@/data/dashboard';
import { cn } from '@/lib/cn';

export default function InventoryPage() {
  const [items, setItems] = useState(initial);

  const adjust = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, units: Math.max(0, it.units + delta), lastUpdated: '2026-05-21' } : it
      )
    );
  };

  const totalUnits = items.reduce((s, i) => s + i.units, 0);
  const lowStockItems = items.filter((i) => i.units <= i.reorderAt).length;

  return (
    <div className="p-6 lg:p-12 max-w-7xl">
      <PageHeader
        title="Inventory"
        subtitle="A simple, honest view of what is left in the godown. Tap + or − to adjust on the go."
        action={
          <button className="inline-flex items-center gap-2 bg-forest-700 hover:bg-forest-800 text-cream-50 px-5 py-3 rounded-full text-[13px] tracking-wide transition-colors">
            <Plus className="w-4 h-4" />
            Add new SKU
          </button>
        }
      />

      {/* Top stats */}
      <div className="grid sm:grid-cols-3 gap-5 mb-10">
        <div className="bg-white border border-earth-100 rounded-2xl p-6">
          <div className="text-[10px] tracking-widest2 uppercase text-earth-400">Total units</div>
          <div className="display-heading text-3xl text-earth-700 mt-2">{totalUnits}</div>
        </div>
        <div className="bg-white border border-earth-100 rounded-2xl p-6">
          <div className="text-[10px] tracking-widest2 uppercase text-earth-400">Active SKUs</div>
          <div className="display-heading text-3xl text-earth-700 mt-2">{items.length}</div>
        </div>
        <div className={cn(
          'rounded-2xl p-6 border',
          lowStockItems > 0 ? 'bg-amber-50 border-amber-200' : 'bg-white border-earth-100'
        )}>
          <div className="text-[10px] tracking-widest2 uppercase text-amber-700">Low stock</div>
          <div className="display-heading text-3xl text-amber-800 mt-2">{lowStockItems}</div>
        </div>
      </div>

      {/* Inventory list */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white border border-earth-100 rounded-2xl overflow-hidden"
      >
        <div className="divide-y divide-earth-100">
          {items.map((it) => {
            const low = it.units <= it.reorderAt;
            const pct = Math.min(100, (it.units / (it.reorderAt * 4)) * 100);
            return (
              <div key={it.id} className="p-6 lg:p-7 flex flex-col lg:flex-row lg:items-center gap-6">
                <div className="w-12 h-12 rounded-xl bg-cream-100 flex items-center justify-center shrink-0">
                  <Boxes className="w-5 h-5 text-turmeric-700" strokeWidth={1.5} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-serif text-earth-700 text-lg">{it.product}</h3>
                    {low && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] tracking-widest2 uppercase">
                        <AlertTriangle className="w-3 h-3" /> Reorder
                      </span>
                    )}
                  </div>
                  <div className="text-[12px] text-earth-400 mt-1">
                    {it.sku} · {it.weight} · Last updated {it.lastUpdated}
                  </div>
                  {/* Stock bar */}
                  <div className="mt-4 h-1.5 w-full max-w-md bg-earth-100 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all duration-500',
                        low ? 'bg-amber-500' : 'bg-forest-600'
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-[11px] tracking-wide text-earth-400 mt-2">
                    Reorder threshold: {it.reorderAt} units
                  </div>
                </div>

                <div className="flex items-center gap-4 justify-between lg:justify-end shrink-0">
                  <div className="text-right">
                    <div className="display-heading text-3xl text-earth-700">{it.units}</div>
                    <div className="text-[10px] tracking-widest2 uppercase text-earth-400">units</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => adjust(it.id, -1)}
                      className="w-10 h-10 rounded-full bg-cream-100 hover:bg-earth-200 text-earth-700 flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => adjust(it.id, 1)}
                      className="w-10 h-10 rounded-full bg-turmeric-500 hover:bg-turmeric-600 text-cream-50 flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      <p className="mt-6 text-[12px] tracking-wide text-earth-400 max-w-2xl">
        Tip: stock changes are saved locally in this prototype. In production, every adjustment is logged
        with timestamp and user — perfect for audit and family handover.
      </p>
    </div>
  );
}
