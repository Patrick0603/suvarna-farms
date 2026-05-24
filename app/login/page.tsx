'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { cn } from '@/lib/cn';
import type { UserRole } from '@/lib/session';

const roles: { id: UserRole; label: string; hint: string }[] = [
  { id: 'farmer', label: 'Farmer', hint: 'Orders, inventory, and customer care' },
  { id: 'admin', label: 'Admin', hint: 'Full operations and oversight' },
];

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/dashboard';

  const [role, setRole] = useState<UserRole>('farmer');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed. Please try again.');
        return;
      }

      router.push(redirect);
      router.refresh();
    } catch {
      setError('Unable to connect. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <Link href="/" className="inline-block text-earth-700">
              <Logo />
            </Link>
            <p className="mt-6 text-[11px] tracking-widest2 uppercase text-turmeric-600">
              Operations portal
            </p>
            <h1 className="display-heading text-3xl text-earth-700 mt-3">
              Sign in to dashboard
            </h1>
            <p className="mt-3 text-earth-500 text-[15px] leading-relaxed">
              Choose your role and enter your credentials to access orders, inventory, and customers.
            </p>
          </div>

          <div className="bg-white border border-earth-100/80 rounded-2xl shadow-sm p-8">
            <div className="grid grid-cols-2 gap-2 p-1 bg-cream-100 rounded-xl mb-8">
              {roles.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => { setRole(r.id); setError(''); }}
                  className={cn(
                    'rounded-lg px-4 py-3 text-left transition-all duration-300',
                    role === r.id
                      ? 'bg-earth-700 text-cream-50 shadow-sm'
                      : 'text-earth-600 hover:bg-cream-50'
                  )}
                >
                  <span className="block text-[14px] font-medium">{r.label}</span>
                  <span className={cn(
                    'block text-[11px] mt-0.5 leading-snug',
                    role === r.id ? 'text-cream-200/80' : 'text-earth-400'
                  )}>
                    {r.hint}
                  </span>
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <label htmlFor="username" className="block text-[12px] tracking-wide uppercase text-earth-500 mb-2">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-earth-100 bg-cream-50 text-earth-700 text-[15px] focus:outline-none focus:ring-2 focus:ring-turmeric-400/40 focus:border-turmeric-400"
                  placeholder={role === 'farmer' ? 'murugan' : 'admin'}
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-[12px] tracking-wide uppercase text-earth-500 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-earth-100 bg-cream-50 text-earth-700 text-[15px] focus:outline-none focus:ring-2 focus:ring-turmeric-400/40 focus:border-turmeric-400"
                  required
                />
              </div>

              {error && (
                <p className="text-[13px] text-red-700 bg-red-50 border border-red-100 rounded-lg px-4 py-3" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-lg bg-forest-700 text-cream-50 text-[14px] tracking-wide hover:bg-forest-800 transition-colors disabled:opacity-60"
              >
                {loading ? 'Signing in…' : `Sign in as ${role === 'farmer' ? 'Farmer' : 'Admin'}`}
              </button>
            </form>
          </div>

          <p className="mt-8 text-center text-[13px] text-earth-400">
            <Link href="/" className="link-underline text-earth-600 hover:text-turmeric-600">
              Back to website
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
