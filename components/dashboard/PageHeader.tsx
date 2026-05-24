import { ReactNode } from 'react';

export function PageHeader({
  title, subtitle, action,
}: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
      <div>
        <div className="text-[11px] tracking-widest2 uppercase text-turmeric-600 mb-3">
          Suvarna · Operations
        </div>
        <h1 className="display-heading text-3xl lg:text-5xl text-earth-700">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-earth-500 max-w-2xl text-[15px] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
