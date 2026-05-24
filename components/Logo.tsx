import { cn } from '@/lib/cn';

export function Logo({ className, mono = false }: { className?: string; mono?: boolean }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden>
        <circle cx="20" cy="20" r="19" fill="none" stroke={mono ? 'currentColor' : '#B8881A'} strokeWidth="1" />
        <path
          d="M20 8c-3 4-3 7 0 12 3-5 3-8 0-12zm0 12c-5-2-9 0-10 4 6 1 9-1 10-4zm0 0c5-2 9 0 10 4-6 1-9-1-10-4zm0 0c0 5 2 9 6 10-1-6-3-9-6-10zm0 0c0 5-2 9-6 10 1-6 3-9 6-10z"
          fill={mono ? 'currentColor' : '#B8881A'}
        />
      </svg>
      <div className="leading-none">
        <div className={cn('font-serif text-lg tracking-tight', mono ? 'text-current' : 'text-earth-700')}>
          Suvarna
        </div>
        <div className={cn('text-[10px] tracking-widest2 uppercase mt-0.5', mono ? 'text-current opacity-70' : 'text-earth-400')}>
          Farms · Est. 1987
        </div>
      </div>
    </div>
  );
}
