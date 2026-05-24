'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, Boxes, Users, NotebookPen, ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { cn } from '@/lib/cn';

const nav = [
  { href: '/dashboard',           label: 'Overview',     icon: LayoutDashboard },
  { href: '/dashboard/orders',    label: 'Orders',       icon: Package },
  { href: '/dashboard/inventory', label: 'Inventory',    icon: Boxes },
  { href: '/dashboard/customers', label: 'Customers',    icon: Users },
  { href: '/dashboard/offline',   label: 'Offline Sale', icon: NotebookPen },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-cream-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col bg-earth-700 text-cream-100 sticky top-0 h-screen">
        <div className="p-8 border-b border-cream-200/10">
          <Link href="/" className="block">
            <Logo mono />
          </Link>
          <div className="mt-6 text-[10px] tracking-widest2 uppercase text-turmeric-200">
            Farmer Dashboard
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {nav.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg text-[14px] transition-all duration-300',
                  active
                    ? 'bg-turmeric-500/15 text-turmeric-200 border border-turmeric-300/20'
                    : 'text-cream-200/70 hover:text-cream-100 hover:bg-cream-200/5 border border-transparent'
                )}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-cream-200/10">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-cream-200/60 hover:text-cream-100 text-[13px] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </Link>
          <div className="mt-4 px-4 text-[10px] tracking-widest2 uppercase text-cream-200/40">
            Logged in as<br />
            <span className="text-cream-100 normal-case tracking-normal text-[13px] font-serif">
              Murugan R.
            </span>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-earth-700 text-cream-100 px-5 py-4 flex items-center justify-between border-b border-cream-200/10">
        <Link href="/"><Logo mono /></Link>
        <select
          value={pathname}
          onChange={(e) => (window.location.href = e.target.value)}
          className="bg-earth-600 text-cream-100 text-sm px-3 py-2 rounded-md border border-cream-200/10"
        >
          {nav.map((n) => (
            <option key={n.href} value={n.href}>{n.label}</option>
          ))}
        </select>
      </div>

      {/* Main */}
      <main className="flex-1 min-w-0 pt-20 lg:pt-0">
        {children}
      </main>
    </div>
  );
}
