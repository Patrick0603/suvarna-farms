import { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function StatCard({
  label, value, change, icon, accent,
}: {
  label: string;
  value: string;
  change?: { value: string; positive: boolean };
  icon: ReactNode;
  accent?: 'turmeric' | 'forest' | 'earth';
}) {
  const accentMap = {
    turmeric: 'bg-turmeric-50 text-turmeric-700',
    forest: 'bg-forest-50 text-forest-700',
    earth: 'bg-cream-100 text-earth-700',
  };
  return (
    <div className="bg-white border border-earth-100 rounded-2xl p-7 hover-lift hover:shadow-lg hover:shadow-earth-900/5">
      <div className="flex items-start justify-between">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', accentMap[accent || 'earth'])}>
          {icon}
        </div>
        {change && (
          <span className={cn(
            'text-[11px] tracking-wide font-medium px-2 py-1 rounded-full',
            change.positive ? 'bg-forest-50 text-forest-700' : 'bg-red-50 text-red-700'
          )}>
            {change.positive ? '↑' : '↓'} {change.value}
          </span>
        )}
      </div>
      <div className="mt-6 text-[11px] tracking-widest2 uppercase text-earth-400">{label}</div>
      <div className="mt-1 display-heading text-3xl text-earth-700">{value}</div>
    </div>
  );
}
