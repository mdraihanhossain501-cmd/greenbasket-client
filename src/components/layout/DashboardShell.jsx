'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft, Leaf, LogOut, Menu } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DASHBOARD_NAV } from '@/lib/nav';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

function SidebarBody({ role, onNavigate }) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const items = DASHBOARD_NAV[role] || [];
  const isActive = (href) => (href === `/dashboard/${role}` ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));

  const handleLogout = async () => {
    onNavigate?.();
    await logout();
    router.push('/');
  };

  const item = (active) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? 'bg-gradient-to-r from-primary to-emerald-700 text-primary-foreground shadow-sm' : 'text-foreground/80 hover:bg-primary/10 hover:text-primary'}`;

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-4 pt-5">
        <Link href="/" onClick={onNavigate} className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-700 text-primary-foreground shadow-sm"><Leaf className="h-5 w-5" /></span>
          <span className="font-heading text-xl font-bold">Green<span className="text-primary">Basket</span></span>
        </Link>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{role} dashboard</p>
      </div>

      <nav className="flex-1 space-y-1 px-3" aria-label="Dashboard">
        {items.map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href} onClick={onNavigate} className={item(isActive(href))} aria-current={isActive(href) ? 'page' : undefined}>
            <Icon className="h-4 w-4" /> {label}
          </Link>
        ))}
      </nav>

      <div className="space-y-1 border-t p-3">
        <Link href="/" onClick={onNavigate} className={item(false)}><ArrowLeft className="h-4 w-4" /> Back to site</Link>
        <button onClick={handleLogout} className={`${item(false)} w-full text-destructive`}><LogOut className="h-4 w-4" /> Log out</button>
      </div>
    </div>
  );
}

export default function DashboardShell({ role, children }) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const initials = (user?.name || '?').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r bg-gradient-to-b from-card to-emerald-50/60 print:hidden lg:block">
        <SidebarBody role={role} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-background/90 px-4 backdrop-blur print:hidden sm:px-8">
          <div className="flex items-center gap-2">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0">
                <SheetHeader className="sr-only"><SheetTitle>Dashboard menu</SheetTitle></SheetHeader>
                <SidebarBody role={role} onNavigate={() => setOpen(false)} />
              </SheetContent>
            </Sheet>
            <h2 className="font-heading text-lg font-semibold capitalize">{role} Dashboard</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right leading-tight sm:block">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs capitalize text-muted-foreground">{user?.role}</p>
            </div>
            <Avatar className="h-10 w-10">
              <AvatarImage src={user?.photoURL || undefined} alt={user?.name} />
              <AvatarFallback className="bg-primary/10 font-semibold text-primary">{initials}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="flex-1 bg-muted/30 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
