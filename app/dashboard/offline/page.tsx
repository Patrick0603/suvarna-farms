'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, NotebookPen } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { products } from '@/data/products';
import { cn } from '@/lib/cn';

export default function OfflineSalePage() {
  const [productId, setProductId] = useState(products[0].id);
  const [qty, setQty] = useState(1);
  const [customer, setCustomer] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [paid, setPaid] = useState(true);
  const [payMethod, setPayMethod] = useState<'cash' | 'upi' | 'unpaid'>('cash');
  const [saved, setSaved] = useState<{ id: string; total: number } | null>(null);

  const product = products.find((p) => p.id === productId)!;
  const total = product.price * qty;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `SF-${1043 + Math.floor(Math.random() * 100)}`;
    setSaved({ id, total });
    setTimeout(() => setSaved(null), 4500);
    setCustomer(''); setPhone(''); setLocation(''); setQty(1);
  };

  return (
    <div className="p-6 lg:p-12 max-w-5xl">
      <PageHeader
        title="Record an offline sale"
        subtitle="A counter-style form for cash and walk-in customers. Saves to the same order book as WhatsApp and website orders."
      />

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Form */}
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3 bg-white border border-earth-100 rounded-2xl p-8 space-y-6"
        >
          {/* Product */}
          <div>
            <label className="block text-[11px] tracking-widest2 uppercase text-earth-500 mb-3">
              Product
            </label>
            <div className="grid sm:grid-cols-3 gap-3">
              {products.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setProductId(p.id)}
                  className={cn(
                    'p-4 rounded-xl border text-left transition-all',
                    productId === p.id
                      ? 'border-turmeric-500 bg-turmeric-50'
                      : 'border-earth-100 bg-cream-50 hover:border-earth-300'
                  )}
                >
                  <div className="font-serif text-earth-700 text-[14px] leading-tight">{p.name}</div>
                  <div className="text-[11px] text-earth-400 mt-1">{p.weight} · ₹{p.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-[11px] tracking-widest2 uppercase text-earth-500 mb-3">
              Quantity
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-12 h-12 rounded-full bg-cream-100 text-earth-700 hover:bg-earth-200 transition-colors text-xl"
              >−</button>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="w-24 text-center bg-cream-50 border border-earth-200 rounded-full py-3 font-serif text-2xl text-earth-700 focus:outline-none focus:border-turmeric-500"
              />
              <button
                type="button"
                onClick={() => setQty(qty + 1)}
                className="w-12 h-12 rounded-full bg-turmeric-500 text-cream-50 hover:bg-turmeric-600 transition-colors text-xl"
              >+</button>
            </div>
          </div>

          {/* Customer */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Customer name" value={customer} onChange={setCustomer} placeholder="e.g. Ramesh Iyer" />
            <Field label="Phone" value={phone} onChange={setPhone} placeholder="+91 ..." type="tel" />
            <Field label="Location / Address" value={location} onChange={setLocation} placeholder="Town, pin code" className="sm:col-span-2" />
          </div>

          {/* Payment */}
          <div>
            <label className="block text-[11px] tracking-widest2 uppercase text-earth-500 mb-3">
              Payment
            </label>
            <div className="flex flex-wrap gap-2">
              {([
                { key: 'cash',   label: '💵 Cash' },
                { key: 'upi',    label: '📱 UPI' },
                { key: 'unpaid', label: '⏳ Pay later' },
              ] as const).map((m) => (
                <button
                  type="button"
                  key={m.key}
                  onClick={() => { setPayMethod(m.key); setPaid(m.key !== 'unpaid'); }}
                  className={cn(
                    'px-5 py-2.5 rounded-full text-[13px] tracking-wide transition-all',
                    payMethod === m.key
                      ? 'bg-earth-700 text-cream-50'
                      : 'bg-cream-100 text-earth-600 hover:bg-earth-200'
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!customer || !phone}
            className="w-full inline-flex items-center justify-center gap-2 bg-forest-700 hover:bg-forest-800 disabled:opacity-40 disabled:cursor-not-allowed text-cream-50 px-6 py-4 rounded-full text-[14px] tracking-wide transition-colors"
          >
            <NotebookPen className="w-4 h-4" />
            Save order · ₹{total.toLocaleString('en-IN')}
          </button>
        </motion.form>

        {/* Summary side */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2 space-y-5"
        >
          {/* Receipt preview */}
          <div className="bg-earth-700 text-cream-100 rounded-2xl p-7 sticky top-6">
            <div className="text-[10px] tracking-widest2 uppercase text-turmeric-300 mb-4">
              Receipt preview
            </div>
            <div className="display-heading text-2xl text-cream-50 leading-tight">
              {product.name}
            </div>
            <div className="text-[12px] text-cream-200/70 mt-1">
              {product.weight} · ₹{product.price} each
            </div>

            <div className="mt-6 space-y-2 text-[13px]">
              <Row label="Qty" value={String(qty)} />
              <Row label="Subtotal" value={`₹${total.toLocaleString('en-IN')}`} />
              <Row label="Customer" value={customer || '—'} />
              <Row label="Phone" value={phone || '—'} />
              <Row label="Payment" value={payMethod.toUpperCase()} />
            </div>

            <div className="mt-6 pt-5 border-t border-cream-200/10 flex items-baseline justify-between">
              <div className="text-[11px] tracking-widest2 uppercase text-cream-200/70">Total</div>
              <div className="display-heading text-3xl text-turmeric-200">₹{total.toLocaleString('en-IN')}</div>
            </div>

            <div className="mt-5 text-[10px] tracking-widest2 uppercase text-cream-200/40 text-center">
              Suvarna Farms · Erode · Thank you 🙏
            </div>
          </div>
        </motion.div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-forest-700 text-cream-50 px-6 py-4 rounded-full shadow-2xl shadow-forest-900/30 flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-cream-50 text-forest-700 flex items-center justify-center">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[14px] font-serif">Order saved · {saved.id}</div>
              <div className="text-[11px] tracking-wide text-cream-200/80">₹{saved.total.toLocaleString('en-IN')} recorded</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label, value, onChange, placeholder, type = 'text', className,
}: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-[11px] tracking-widest2 uppercase text-earth-500 mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl border border-earth-200 bg-cream-50 text-[14px] text-earth-700 placeholder:text-earth-400 focus:outline-none focus:border-turmeric-500 focus:ring-1 focus:ring-turmeric-500"
      />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-cream-200/70">{label}</span>
      <span className="text-cream-50 truncate max-w-[60%]">{value}</span>
    </div>
  );
}
