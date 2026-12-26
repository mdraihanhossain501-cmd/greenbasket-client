import ProtectedRoute from '@/components/auth/ProtectedRoute';
import CustomerOnly from '@/components/auth/CustomerOnly';
import CartView from '@/components/cart/CartView';

export const metadata = { title: 'Your cart' };

export default function CartPage() {
  return (
    <ProtectedRoute>
      <CustomerOnly>
        <CartView />
      </CustomerOnly>
    </ProtectedRoute>
  );
}
