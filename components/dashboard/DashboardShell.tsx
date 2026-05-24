'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Boxes,
  Users,
  NotebookPen,
  ArrowLeft,
  LogOut,
  Shield,
  Sprout,
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { cn } from '@/lib/cn';
import { ROLE_LABELS } from '@/lib/auth';
import type { Session, UserRole } from '@/lib/session';

const nav: { href: string; label: string; icon: typeof LayoutDashboard; roles?: UserRole[] }[] = [
  { href: '/dashboard',           label: 'Overview',     icon: LayoutDashboard },
  { href: '/dashboard/orders',    label: 'Orders',       icon: Package },
  { href: '/dashboard/inventory', label: 'Inventory',    icon: Boxes },
  { href: '/dashboard/customers', label: 'Customers',    icon: Users },
  { href: '/dashboard/offline',   label: 'Offline Sale', icon: NotebookPen, roles: ['farmer', 'admin'] },
];

export function DashboardShell({
  session,
  children,
}: {
  session: Session;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = session.role === 'admin';
  const RoleIcon = isAdmin ? Shield : Sprout;

  const visibleNav = nav.filter(
    (item) => !item.roles || item.roles.includes(session.role)
  );

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-cream-50 flex">
      <aside className="hidden lg:flex w-72 flex-col bg-earth-700 text-cream-100 sticky top-0 h-screen">
        <div className="p-8 border-b border-cream-200/10">
          <Link href="/" className="block">
            <Logo mono />
          </Link>
          <div className="mt-6 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] tracking-widest2 uppercase text-turmeric-200 bg-turmeric-500/10 border border-turmeric-300/20 px-2.5 py-1 rounded-full">
              <RoleIcon className="w-3 h-3" />
              {ROLE_LABELS[session.role]} Dashboard
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {visibleNav.map((item) => {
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

        <div className="p-4 border-t border-cream-200/10 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-cream-200/60 hover:text-cream-100 text-[13px] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-cream-200/60 hover:text-cream-100 text-[13px] transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
          <div className="mt-4 px-4 text-[10px] tracking-widest2 uppercase text-cream-200/40">
            Signed in as<br />
            <span className="text-cream-100 normal-case tracking-normal text-[13px] font-serif">
              {session.name}
            </span>
            <span className="block normal-case tracking-normal text-cream-200/50 text-[11px] mt-0.5">
              {ROLE_LABELS[session.role]} account
            </span>
          </div>
        </div>
      </aside>

      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-earth-700 text-cream-100 px-5 py-4 flex items-center justify-between border-b border-cream-200/10">
        <Link href="/"><Logo mono /></Link>
        <div className="flex items-center gap-3">
          <select
            value={pathname}
            onChange={(e) => { window.location.href = e.target.value; }}
            className="bg-earth-600 text-cream-100 text-sm px-3 py-2 rounded-md border border-cream-200/10 max-w-[140px]"
          >
            {visibleNav.map((n) => (
              <option key={n.href} value={n.href}>{n.label}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Sign out"
            className="p-2 rounded-md hover:bg-cream-200/10"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      <main className="flex-1 min-w-0 pt-20 lg:pt-0">
        {children}
      </main>
    </div>
  );
}
