'use client';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import EmptyState from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/button';

export default function CustomerOnly({ children }) {
  const { user } = useAuth();
  if (user && user.role !== 'customer') {
    return (
      <div className="container mx-auto px-4 py-16">
        <EmptyState
          icon={ShoppingCart}
          title="Shopping is for customer accounts"
          description="Log in with a customer account to use the cart and place orders."
          action={<Button asChild><Link href={`/dashboard/${user.role}`}>Go to my dashboard</Link></Button>}
        />
      </div>
    );
  }
  return children;
}
