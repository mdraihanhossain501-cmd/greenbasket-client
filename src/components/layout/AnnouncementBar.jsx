import Link from 'next/link';
import { Truck } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-sm">
        <Truck className="h-4 w-4 shrink-0" />
        <span>Free delivery on store orders over 1000 taka.</span>
        <Link href="/shop?onSale=true" className="underline underline-offset-4 hover:no-underline">See offers</Link>
      </div>
    </div>
  );
}
