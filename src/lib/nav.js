import { ClipboardList, Heart, Landmark, LayoutDashboard, PackagePlus, ShoppingCart, Store, User, Users } from 'lucide-react';

export const DASHBOARD_NAV = {
  customer: [
    { label: 'Overview', href: '/dashboard/customer', icon: LayoutDashboard },
    { label: 'My Cart', href: '/cart', icon: ShoppingCart },
    { label: 'My Orders', href: '/dashboard/customer/orders', icon: ClipboardList },
    { label: 'Wishlist', href: '/dashboard/customer/wishlist', icon: Heart },
    { label: 'Profile', href: '/dashboard/customer/profile', icon: User },
  ],
  manager: [
    { label: 'Overview', href: '/dashboard/manager', icon: LayoutDashboard },
    { label: 'My Store', href: '/dashboard/manager/my-store', icon: Store },
    { label: 'Add Product', href: '/dashboard/manager/add-product', icon: PackagePlus },
    { label: 'Orders', href: '/dashboard/manager/orders', icon: ClipboardList },
    { label: 'Profile', href: '/dashboard/manager/profile', icon: User },
  ],
  admin: [
    { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
    { label: 'Users', href: '/dashboard/admin/users', icon: Users },
    { label: 'Stores', href: '/dashboard/admin/stores', icon: Store },
    { label: 'Orders', href: '/dashboard/admin/orders', icon: ClipboardList },
    { label: 'Transactions', href: '/dashboard/admin/transactions', icon: Landmark },
    { label: 'Profile', href: '/dashboard/admin/profile', icon: User },
  ],
};
