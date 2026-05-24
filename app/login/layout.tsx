import { Suspense } from 'react';

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <p className="text-earth-500 text-[15px]">Loading…</p>
      </div>
    }>
      {children}
    </Suspense>
  );
}
