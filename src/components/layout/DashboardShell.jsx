'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft, Leaf, LogOut, Menu } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DASHBOARD_NAV } from '@/lib/nav';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const TITLES = { customer: 'Customer Dashboard', manager: 'Store Manager', admin: 'Admin Panel' };
const ROOTS = ['/dashboard/customer', '/dashboard/manager', '/dashboard/admin'];

function NavList({ items, pathname, onNavigate }) {
  return (
    <nav className="space-y-1" aria-label="Dashboard">
      {items.map(({ label, href, icon: Icon }) => {
        const active = ROOTS.includes(href) ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <Icon className="h-4 w-4" /> {label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarContent({ role, pathname, onNavigate, onLogout }) {
  return (
    <div className="flex h-full flex-col">
      <Link href="/" className="mb-1 flex items-center gap-2 px-2" onClick={onNavigate}>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Leaf className="h-5 w-5" /></span>
        <span className="font-heading text-xl font-bold">Green<span className="text-primary">Basket</span></span>
      </Link>
      <p className="mb-6 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">{TITLES[role]}</p>
      <NavList items={DASHBOARD_NAV[role]} pathname={pathname} onNavigate={onNavigate} />
      <div className="mt-auto space-y-1 border-t pt-4">
        <Link href="/" onClick={onNavigate} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to site
        </Link>
        <button onClick={onLogout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10">
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
    </div>
  );
}

export default function DashboardShell({ role, children }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card p-4 lg:block print:hidden">
        <SidebarContent role={role} pathname={pathname} onLogout={handleLogout} />
      </aside>

      <div className="lg:pl-64 print:pl-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/90 px-4 backdrop-blur print:hidden">
          <div className="flex items-center gap-2">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-4">
                <SheetTitle className="sr-only">Dashboard menu</SheetTitle>
                <SidebarContent role={role} pathname={pathname} onNavigate={() => setOpen(false)} onLogout={handleLogout} />
              </SheetContent>
            </Sheet>
            <span className="font-heading text-lg font-semibold">{TITLES[role]}</span>
          </div>
          {user && (
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold leading-tight">{user.name}</p>
                <p className="text-xs capitalize text-muted-foreground">{user.role}</p>
              </div>
              <Avatar className="h-9 w-9">
                <AvatarImage src={user.photoURL} alt={user.name} />
                <AvatarFallback className="bg-primary/10 font-semibold text-primary">{user.name[0]?.toUpperCase()}</AvatarFallback>
              </Avatar>
            </div>
          )}
        </header>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
