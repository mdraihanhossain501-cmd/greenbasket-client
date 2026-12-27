import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function SectionHeading({ eyebrow, title, description, href, linkLabel = 'View all', center = false }) {
  return (
    <div className={`mb-8 flex flex-wrap gap-4 ${center ? 'flex-col items-center text-center' : 'items-end justify-between'}`}>
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>}
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 text-muted-foreground">{description}</p>}
      </div>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          {linkLabel} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
