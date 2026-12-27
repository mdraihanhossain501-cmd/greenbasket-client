'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Leaf, LogOut, Menu, Package } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import CartButton from '@/components/layout/CartButton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/stores', label: 'Stores' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isCustomer = user?.role === 'customer';
  const dashboard = user ? `/dashboard/${user.role}` : '/login';
  const initials = (user?.name || '?').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    router.push('/');
  };

  const linkClass = (href) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${isActive(href) ? 'bg-primary/10 text-primary' : 'text-foreground/80 hover:bg-muted'}`;

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur transition-shadow ${scrolled ? 'bg-background/95 shadow-md' : 'bg-background/80'}`}>
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-heading text-xl font-bold">Green<span className="text-primary">Basket</span></span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          {isCustomer && <CartButton />}

          {loading ? (
            <Skeleton className="h-9 w-9 rounded-full" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary" aria-label="Account menu">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user.photoURL || undefined} alt={user.name} />
                    <AvatarFallback className="bg-primary/10 font-semibold text-primary">{initials}</AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <p className="truncate font-semibold">{user.name}</p>
                  <p className="truncate text-xs font-normal capitalize text-muted-foreground">{user.role}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={dashboard}><LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard</Link>
                </DropdownMenuItem>
                {isCustomer && (
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/customer/orders"><Package className="mr-2 h-4 w-4" /> My orders</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="ghost" asChild><Link href="/login">Login</Link></Button>
              <Button asChild className="rounded-full"><Link href="/register">Register</Link></Button>
            </div>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-5">
              <SheetHeader className="p-0"><SheetTitle className="font-heading text-lg">Menu</SheetTitle></SheetHeader>
              <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile">
                {LINKS.map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={linkClass(l.href)}>{l.label}</Link>
                ))}
                {user ? (
                  <>
                    <Link href={dashboard} onClick={() => setOpen(false)} className={linkClass('/dashboard')}>Dashboard</Link>
                    <button onClick={handleLogout} className="rounded-full px-4 py-2 text-left text-sm font-medium text-destructive hover:bg-muted">Log out</button>
                  </>
                ) : (
                  <div className="mt-3 flex flex-col gap-2">
                    <Button variant="outline" asChild><Link href="/login" onClick={() => setOpen(false)}>Login</Link></Button>
                    <Button asChild><Link href="/register" onClick={() => setOpen(false)}>Register</Link></Button>
                  </div>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
