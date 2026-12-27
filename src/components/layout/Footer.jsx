import Link from 'next/link';
import { Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from 'react-icons/fa6';

const SOCIALS = [
  { label: 'X', href: 'https://x.com', Icon: FaXTwitter },
  { label: 'Facebook', href: 'https://facebook.com', Icon: FaFacebookF },
  { label: 'Instagram', href: 'https://instagram.com', Icon: FaInstagram },
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: FaLinkedinIn },
  { label: 'YouTube', href: 'https://youtube.com', Icon: FaYoutube },
];

const QUICK = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/stores', label: 'Stores' },
  { href: '/login', label: 'Login' },
  { href: '/register', label: 'Register' },
];

const CATEGORIES = [
  { slug: 'fruits', label: 'Fruits' },
  { slug: 'vegetables', label: 'Vegetables' },
  { slug: 'dairy-and-eggs', label: 'Dairy and Eggs' },
  { slug: 'meat-and-fish', label: 'Meat and Fish' },
  { slug: 'bakery', label: 'Bakery' },
  { slug: 'rice-and-grains', label: 'Rice and Grains' },
];

const heading = 'mb-3 font-heading text-base font-semibold';
const link = 'text-sm text-muted-foreground transition hover:text-primary';

export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-gradient-to-b from-card to-secondary/40">
      <div className="container mx-auto grid gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Leaf className="h-5 w-5" /></span>
            <span className="font-heading text-xl font-bold">Green<span className="text-primary">Basket</span></span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Fresh groceries from trusted local stores, delivered to your door. One cart, many stores.
          </p>
          <div className="mt-4 flex gap-2">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border text-foreground/70 transition hover:border-primary hover:bg-primary hover:text-primary-foreground">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className={heading}>Quick links</h2>
          <ul className="space-y-2">{QUICK.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
        </nav>

        <nav aria-label="Categories">
          <h2 className={heading}>Shop by category</h2>
          <ul className="space-y-2">{CATEGORIES.map((c) => <li key={c.slug}><Link href={`/shop?category=${c.slug}`} className={link}>{c.label}</Link></li>)}</ul>
        </nav>

        <div>
          <h2 className={heading}>Contact us</h2>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> House 27, Road 4, Dhanmondi, Dhaka</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-primary" /> +880 1700 000000</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-primary" /> hello@greenbasket.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} GreenBasket. All rights reserved.</p>
          <p>Pay online with SSLCommerz or choose cash on delivery.</p>
        </div>
      </div>
    </footer>
  );
}
