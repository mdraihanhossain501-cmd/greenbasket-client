import ProtectedRoute from '@/components/auth/ProtectedRoute';
import ProductDetails from '@/components/shop/ProductDetails';

export const metadata = { title: 'Product details' };

export default function ProductPage() {
  return (
    <ProtectedRoute>
      <ProductDetails />
    </ProtectedRoute>
  );
}
