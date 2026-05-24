import { cn } from '@/lib/cn';
import { OrderStatus, Channel } from '@/data/dashboard';

const statusMap: Record<OrderStatus, { label: string; cls: string }> = {
  'new':              { label: 'New',              cls: 'bg-turmeric-100 text-turmeric-700 border-turmeric-200' },
  'packed':           { label: 'Packed',           cls: 'bg-blue-50 text-blue-700 border-blue-100' },
  'out-for-delivery': { label: 'Out for delivery', cls: 'bg-amber-50 text-amber-700 border-amber-100' },
  'delivered':        { label: 'Delivered',        cls: 'bg-forest-50 text-forest-700 border-forest-100' },
  'cancelled':        { label: 'Cancelled',        cls: 'bg-stone-100 text-stone-600 border-stone-200' },
};

const channelMap: Record<Channel, { label: string; cls: string }> = {
  whatsapp: { label: 'WhatsApp', cls: 'bg-emerald-50 text-emerald-700' },
  phone:    { label: 'Phone',    cls: 'bg-sky-50 text-sky-700' },
  offline:  { label: 'Offline',  cls: 'bg-earth-100 text-earth-700' },
  website:  { label: 'Website',  cls: 'bg-turmeric-50 text-turmeric-700' },
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const s = statusMap[status];
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-1 rounded-full border text-[11px] tracking-wide font-medium whitespace-nowrap',
      s.cls
    )}>
      {s.label}
    </span>
  );
}

export function ChannelBadge({ channel }: { channel: Channel }) {
  const c = channelMap[channel];
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded text-[10px] tracking-widest2 uppercase font-medium',
      c.cls
    )}>
      {c.label}
    </span>
  );
}
