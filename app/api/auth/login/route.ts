import { NextResponse } from 'next/server';
import { verifyCredentials } from '@/lib/auth';
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  getSessionSecret,
  type UserRole,
} from '@/lib/session';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const role = body.role as UserRole;
    const username = String(body.username ?? '');
    const password = String(body.password ?? '');

    if (role !== 'admin' && role !== 'farmer') {
      return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
    }

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password are required' }, { status: 400 });
    }

    const user = verifyCredentials(role, username, password);
    if (!user) {
      return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
    }

    const token = await createSessionToken(user, getSessionSecret());
    const response = NextResponse.json({ ok: true, role: user.role, name: user.name });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_MAX_AGE,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
