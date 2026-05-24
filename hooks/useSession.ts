'use client';

import { useEffect, useState } from 'react';
import type { UserRole } from '@/lib/session';

type SessionInfo = {
  name: string;
  role: UserRole;
};

export function useSession() {
  const [session, setSession] = useState<SessionInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/session')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.authenticated) {
          setSession({ name: data.name, role: data.role });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return { session, loading };
}
