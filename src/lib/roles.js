export const ROLES = { CUSTOMER: 'customer', MANAGER: 'manager', ADMIN: 'admin' };

export function getDashboardPath(role) {
  if (role === ROLES.ADMIN) return '/dashboard/admin';
  if (role === ROLES.MANAGER) return '/dashboard/manager';
  return '/dashboard/customer';
}
