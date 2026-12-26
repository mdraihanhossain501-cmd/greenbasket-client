import { Manrope, Fraunces } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });

export const metadata = {
  title: { default: 'GreenBasket – Fresh Groceries Delivered to Your Door', template: '%s | GreenBasket' },
  description: 'Order fresh groceries from trusted local stores with fast home delivery, great prices and secure payment.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
