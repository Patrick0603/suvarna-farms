import type { Session, UserRole } from '@/lib/session';

export function verifyCredentials(
  role: UserRole,
  username: string,
  password: string
): Pick<Session, 'role' | 'name'> | null {
  const normalizedUser = username.trim().toLowerCase();

  if (role === 'farmer') {
    const expectedUser = (process.env.DASHBOARD_FARMER_USER || 'murugan').toLowerCase();
    const expectedPass = process.env.DASHBOARD_FARMER_PASSWORD || 'Suvarna@Farmer1';
    if (normalizedUser === expectedUser && password === expectedPass) {
      return { role: 'farmer', name: 'Murugan R.' };
    }
    return null;
  }

  const expectedUser = (process.env.DASHBOARD_ADMIN_USER || 'admin').toLowerCase();
  const expectedPass = process.env.DASHBOARD_ADMIN_PASSWORD || 'Suvarna@Admin1';
  if (normalizedUser === expectedUser && password === expectedPass) {
    return { role: 'admin', name: 'Suvarna Admin' };
  }
  return null;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  farmer: 'Farmer',
  admin: 'Admin',
};
