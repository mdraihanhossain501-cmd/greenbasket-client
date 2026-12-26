import { ClipboardList, CreditCard, LayoutDashboard, PackagePlus, ShoppingCart, Store, UserRound, Users } from 'lucide-react';

export const DASHBOARD_NAV = {
  customer: [
    { label: 'Overview', href: '/dashboard/customer', icon: LayoutDashboard },
    { label: 'My Cart', href: '/dashboard/customer/cart', icon: ShoppingCart },
    { label: 'My Orders', href: '/dashboard/customer/orders', icon: ClipboardList },
    { label: 'Profile', href: '/dashboard/customer/profile', icon: UserRound },
  ],
  manager: [
    { label: 'Overview', href: '/dashboard/manager', icon: LayoutDashboard },
    { label: 'My Store', href: '/dashboard/manager/my-store', icon: Store },
    { label: 'Add Product', href: '/dashboard/manager/add-product', icon: PackagePlus },
    { label: 'Orders', href: '/dashboard/manager/orders', icon: ClipboardList },
    { label: 'Profile', href: '/dashboard/manager/profile', icon: UserRound },
  ],
  admin: [
    { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
    { label: 'Managers', href: '/dashboard/admin/managers', icon: Users },
    { label: 'Transactions', href: '/dashboard/admin/transactions', icon: CreditCard },
    { label: 'Profile', href: '/dashboard/admin/profile', icon: UserRound },
  ],
};
