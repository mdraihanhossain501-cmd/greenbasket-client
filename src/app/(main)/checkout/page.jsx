import ProtectedRoute from '@/components/auth/ProtectedRoute';
import CustomerOnly from '@/components/auth/CustomerOnly';
import CheckoutView from '@/components/checkout/CheckoutView';

export const metadata = { title: 'Checkout' };

export default function CheckoutPage() {
  return (
    <ProtectedRoute>
      <CustomerOnly>
        <CheckoutView />
      </CustomerOnly>
    </ProtectedRoute>
  );
}
