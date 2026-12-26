'use client';
import { getErrorMessage } from '@/lib/api';
import EmptyState from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

// render-prop wrapper: handles loading skeleton + error state, then calls children(data)
export default function StatsView({ query, children }) {
  if (query.isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}</div>
        <div className="grid gap-6 lg:grid-cols-2"><Skeleton className="h-80 rounded-2xl" /><Skeleton className="h-80 rounded-2xl" /></div>
      </div>
    );
  }
  if (query.isError) {
    return <EmptyState title="Could not load the statistics" description={getErrorMessage(query.error)} action={<Button onClick={() => query.refetch()}>Try again</Button>} />;
  }
  return children(query.data);
}
