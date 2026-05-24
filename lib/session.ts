export type UserRole = 'admin' | 'farmer';

export type Session = {
  role: UserRole;
  name: string;
  exp: number;
};

export const SESSION_COOKIE = 'sf_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function toBase64Url(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  bytes.forEach((b) => { binary += String.fromCharCode(b); });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(value: string): string {
  const padded = value + '='.repeat((4 - (value.length % 4)) % 4);
  const binary = atob(padded.replace(/-/g, '+').replace(/_/g, '/'));
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

async function hmacSign(data: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function createSessionToken(
  user: Pick<Session, 'role' | 'name'>,
  secret: string
): Promise<string> {
  const payload: Session = {
    ...user,
    exp: Date.now() + SESSION_MAX_AGE * 1000,
  };
  const payloadB64 = toBase64Url(JSON.stringify(payload));
  const sig = await hmacSign(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

export async function verifySessionToken(
  token: string | undefined,
  secret: string
): Promise<Session | null> {
  if (!token) return null;

  const dot = token.lastIndexOf('.');
  if (dot <= 0) return null;

  const payloadB64 = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = await hmacSign(payloadB64, secret);
  if (sig !== expected) return null;

  try {
    const session = JSON.parse(fromBase64Url(payloadB64)) as Session;
    if (!session.exp || session.exp < Date.now()) return null;
    if (session.role !== 'admin' && session.role !== 'farmer') return null;
    return session;
  } catch {
    return null;
  }
}

export function getSessionSecret(): string {
  return process.env.DASHBOARD_SESSION_SECRET || 'dev-only-change-in-production';
}
