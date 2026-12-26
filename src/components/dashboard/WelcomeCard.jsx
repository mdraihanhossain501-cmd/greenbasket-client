'use client';
import { useAuth } from '@/context/AuthContext';

const TEXT = {
  customer: 'Your orders, cart and profile will appear here.',
  manager: 'Your store, products and incoming orders will appear here.',
  admin: 'Platform-wide numbers, managers and transactions will appear here.',
};

export default function WelcomeCard() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Welcome, {user.name.split(' ')[0]}!</h2>
      <p className="mt-1 text-sm text-muted-foreground">{TEXT[user.role]}</p>
    </div>
  );
}
